import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch
from urllib.error import URLError

from arxiv_research import merge_articles, screen
from collect import (
    MAX_DESCRIPTION,
    MAX_PER_SOURCE,
    ROOT,
    collect_source_checks,
    filter_articles,
    ingest_batches,
    main,
    matches_ai_keywords,
    parse_feed,
)


SOURCE = {"id": "fixture-source", "language": "en"}
RSS_DATE = "Sun, 29 Nov 2026 10:00:00 GMT"


class FeedSummaryParsingTests(unittest.TestCase):
    def test_rss_description_with_html_cdata(self):
        feed = f"""<?xml version="1.0"?>
        <rss version="2.0"><channel><item>
          <title>Example <b>title</b></title>
          <link>https://example.com/article-1</link>
          <pubDate>{RSS_DATE}</pubDate>
          <description><![CDATA[<p>Intro <strong>bold</strong> &amp; useful.</p>]]></description>
        </item></channel></rss>"""
        article = parse_feed(feed, SOURCE)[0]
        self.assertEqual(article["summary"], "Intro bold & useful.")
        self.assertEqual(article["title"], "Example title")

    def test_rss_content_encoded_fallback_when_description_empty(self):
        feed = f"""<?xml version="1.0"?>
        <rss version="2.0"
             xmlns:content="http://purl.org/rss/1.0/modules/content/">
          <channel><item>
            <title>Encoded content</title>
            <link>https://example.com/article-2</link>
            <pubDate>{RSS_DATE}</pubDate>
            <description>   </description>
            <content:encoded><![CDATA[<div><p>Full <em>content</em>.</p><p>Second paragraph.</p></div>]]></content:encoded>
          </item></channel>
        </rss>"""
        article = parse_feed(feed, SOURCE)[0]
        self.assertEqual(article["summary"], "Full content. Second paragraph.")

    def test_atom_html_escaped_summary(self):
        feed = """<?xml version="1.0"?>
        <feed xmlns="http://www.w3.org/2005/Atom">
          <entry>
            <title>Atom HTML</title>
            <link rel="alternate" href="https://example.com/article-3" />
            <published>2026-11-29T10:00:00Z</published>
            <summary type="html">&lt;p&gt;Atom &lt;b&gt;summary&lt;/b&gt;.&lt;/p&gt;</summary>
          </entry>
        </feed>"""
        article = parse_feed(feed, SOURCE)[0]
        self.assertEqual(article["summary"], "Atom summary.")

    def test_atom_xhtml_nested_elements(self):
        feed = """<?xml version="1.0"?>
        <feed xmlns="http://www.w3.org/2005/Atom">
          <entry>
            <title>Atom XHTML</title>
            <link rel="alternate" href="https://example.com/article-4" />
            <updated>2026-11-29T10:00:00Z</updated>
            <summary type="xhtml">
              <div xmlns="http://www.w3.org/1999/xhtml">
                <p>First <strong>paragraph</strong>.</p>
                <p>Second paragraph.</p>
              </div>
            </summary>
          </entry>
        </feed>"""
        article = parse_feed(feed, SOURCE)[0]
        self.assertEqual(article["summary"], "First paragraph. Second paragraph.")

    def test_atom_content_is_fallback_when_summary_empty(self):
        feed = """<?xml version="1.0"?>
        <feed xmlns="http://www.w3.org/2005/Atom">
          <entry>
            <title>Atom fallback</title>
            <link rel="alternate" href="https://example.com/article-5" />
            <updated>2026-11-29T10:00:00Z</updated>
            <summary></summary>
            <content type="xhtml">
              <div xmlns="http://www.w3.org/1999/xhtml"><p>Content fallback.</p></div>
            </content>
          </entry>
        </feed>"""
        article = parse_feed(feed, SOURCE)[0]
        self.assertEqual(article["summary"], "Content fallback.")

    def test_summary_length_limit_is_preserved(self):
        long_text = "x" * (MAX_DESCRIPTION + 100)
        feed = f"""<rss version="2.0"><channel><item>
          <title>Long summary</title>
          <link>https://example.com/article-6</link>
          <pubDate>{RSS_DATE}</pubDate>
          <description>{long_text}</description>
        </item></channel></rss>"""
        article = parse_feed(feed, SOURCE)[0]
        self.assertEqual(len(article["summary"]), MAX_DESCRIPTION)


class AiFilterTests(unittest.TestCase):
    def test_matches_explicit_ai_terms_only(self):
        for text in (
            "AI to C 不赚钱",
            "OpenAI 发布 GPT-6.3",
            "中国个人机器人，走向世界",
            "大模型价格战",
            "Anthropic 发布新模型",
            "LLM 推理成本",
        ):
            with self.subTest(text=text):
                self.assertTrue(matches_ai_keywords(text))
        for text in (
            "email and training",
            "外贸第三城，易主了 硬科技时代已来",
            "咖啡最新爆款来了",
            "黄仁勋的去留 英伟达内控",
        ):
            with self.subTest(text=text):
                self.assertFalse(matches_ai_keywords(text))

    def test_36kr_filter_uses_short_summary_not_full_body(self):
        feed = f"""<?xml version="1.0"?>
        <rss version="2.0"><channel>
          <item>
            <title>咖啡最新爆款</title>
            <link>https://36kr.com/p/coffee</link>
            <pubDate>{RSS_DATE}</pubDate>
            <summary>咖啡新品走红</summary>
            <description><![CDATA[<p>这是一篇咖啡文章，正文顺带提到 AI 数据中心。</p>]]></description>
          </item>
          <item>
            <title>OpenAI 发布新模型</title>
            <link>https://36kr.com/p/ai</link>
            <pubDate>{RSS_DATE}</pubDate>
            <summary>大模型更新</summary>
            <description><![CDATA[<p>正文。</p>]]></description>
          </item>
        </channel></rss>"""
        source = {"id": "36kr", "language": "zh", "ai_only": True}
        articles = parse_feed(feed, source)
        self.assertEqual(len(articles), 2)
        kept = filter_articles(articles, source)
        self.assertEqual([article["title"] for article in kept], ["OpenAI 发布新模型"])
        self.assertNotIn("_filter_text", kept[0])

    def test_filter_runs_before_the_per_source_cap(self):
        source = {
            "id": "36kr", "name": "36氪", "feed_url": "https://example.com/36kr",
            "language": "zh", "enabled": True, "ai_only": True,
        }
        items = [{
            "source_id": "36kr", "title": "咖啡最新爆款", "summary": "咖啡",
            "url": "https://36kr.com/p/coffee", "language": "zh",
            "published_at": "2026-12-14T00:00:00Z", "_filter_text": "咖啡最新爆款 咖啡",
        }]
        items += [{
            "source_id": "36kr", "title": f"AI 文章 {index}", "summary": "AI",
            "url": f"https://36kr.com/p/{index}", "language": "zh",
            "published_at": "2026-12-14T00:00:00Z", "_filter_text": f"AI 文章 {index} AI",
        } for index in range(20)]
        with patch("collect.fetch", return_value=items), patch("builtins.print"):
            collected, checks = collect_source_checks([source])
        self.assertEqual(len(collected), MAX_PER_SOURCE)
        self.assertTrue(all("AI" in article["title"] for article in collected))
        self.assertEqual(checks[0]["status"], "success")
        self.assertEqual(checks[0]["article_count"], MAX_PER_SOURCE)

    def test_filtered_empty_feed_is_a_success(self):
        source = {
            "id": "36kr", "name": "36氪", "feed_url": "https://example.com/36kr",
            "language": "zh", "enabled": True, "ai_only": True,
        }
        items = [{
            "source_id": "36kr", "title": "咖啡最新爆款", "summary": "咖啡",
            "url": "https://36kr.com/p/coffee", "language": "zh",
            "published_at": "2026-12-14T00:00:00Z", "_filter_text": "咖啡最新爆款 咖啡",
        }]
        with patch("collect.fetch", return_value=items), patch("builtins.print"):
            collected, checks = collect_source_checks([source])
        self.assertEqual(collected, [])
        self.assertEqual(checks[0]["status"], "success")
        self.assertIsNone(checks[0]["error_code"])
        self.assertEqual(checks[0]["article_count"], 0)

    def test_36kr_source_declares_ai_only(self):
        sources = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
        source = next(row for row in sources if row["id"] == "36kr")
        self.assertTrue(source.get("ai_only"))
        self.assertGreaterEqual(source.get("max_articles", 0), 20)

    def test_source_max_articles_overrides_default(self):
        source = {
            "id": "36kr", "name": "36氪", "feed_url": "https://example.com/36kr",
            "language": "zh", "enabled": True, "ai_only": True, "max_articles": 3,
        }
        items = [{
            "source_id": "36kr", "title": f"AI 文章 {index}", "summary": "AI",
            "url": f"https://36kr.com/p/{index}", "language": "zh",
            "published_at": "2026-12-14T00:00:00Z", "_filter_text": f"AI 文章 {index} AI",
        } for index in range(5)]
        with patch("collect.fetch", return_value=items), patch("builtins.print"):
            collected, checks = collect_source_checks([source])
        self.assertEqual(len(collected), 3)
        self.assertEqual(checks[0]["article_count"], 3)


class ArxivCollectionTests(unittest.TestCase):
    def setUp(self):
        self.sources = {
            source["arxiv_category"]: source
            for source in json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
            if source.get("enabled") and "arxiv_category" in source
        }

    def paper(self, category, link, version, categories, abstract):
        tags = "".join(f"<category>{value}</category>" for value in categories)
        feed = f"""<rss version="2.0" xmlns:arxiv="http://arxiv.org/schemas/atom">
          <channel><item>
            <title>A new paper</title>
            <link>{link}</link>
            <pubDate>{RSS_DATE}</pubDate>
            <description>arXiv:2611.01234v{version} Announce Type: replace-cross Abstract: {abstract}</description>
            <guid isPermaLink="false">oai:arXiv.org:2611.01234v{version}</guid>
            <arxiv:announce_type>replace-cross</arxiv:announce_type>
            {tags}
          </item></channel></rss>"""
        return parse_feed(feed, self.sources[category])

    def test_five_enabled_categories_use_official_rss(self):
        self.assertEqual(list(self.sources), ["cs.CV", "cs.RO", "cs.LG", "cs.AI", "cs.CL"])
        for category, source in self.sources.items():
            self.assertEqual(source["feed_url"], f"https://rss.arxiv.org/rss/{category}")

    def test_cross_list_and_versions_merge_without_losing_provenance(self):
        old_url = "http://export.arxiv.org/abs/2611.01234v1?source=rss#fragment"
        canonical = "https://arxiv.org/abs/2611.01234"
        old = self.paper("cs.CV", old_url, 1, ["cs.CV", "eess.IV"], "An earlier abstract.")
        abstract = "3D reconstruction and robot navigation. " + "研" * 1300
        new = self.paper("cs.RO", canonical, 2, ["cs.RO", "cs.CV"], abstract)
        articles, papers = merge_articles(old + new)
        self.assertEqual(len(articles), 1)
        self.assertEqual(articles[0]["url"], canonical)
        self.assertEqual(articles[0]["source_id"], "arxiv-cs-ro")
        self.assertEqual(articles[0]["summary"], abstract[:MAX_DESCRIPTION])
        self.assertEqual(set(articles[0]), {"source_id", "url", "title", "summary", "language", "published_at"})
        self.assertEqual(len(papers), 1)
        paper = papers[0]
        self.assertEqual(paper["arxiv_id"], "2611.01234")
        self.assertEqual(paper["version"], 2)
        self.assertEqual(paper["abstract"], abstract)
        self.assertEqual(paper["categories"], ["cs.CV", "eess.IV", "cs.RO"])
        self.assertEqual([item["feed_category"] for item in paper["sources"]], ["cs.CV", "cs.RO"])
        self.assertEqual(paper["sources"][0]["original_url"], old_url)
        self.assertEqual(paper["sources"][1]["announce_type"], "replace-cross")
        self.assertEqual(paper["relevance"]["matches"], [
            {"topic": "空间智能", "matched_terms": ["3d reconstruction", "robot navigation"]},
        ])

    def test_non_arxiv_url_is_not_accepted_as_paper(self):
        self.assertEqual(self.paper("cs.AI", "https://arxiv.org.example/abs/2611.01234", 1, [], ""), [])

    def test_legacy_id_and_missing_categories(self):
        row = self.paper("cs.AI", "https://arxiv.org/abs/cs/0601001v2", 1, [], "Abstract text.")
        articles, papers = merge_articles(row)
        self.assertEqual(articles[0]["url"], "https://arxiv.org/abs/cs/0601001")
        self.assertEqual(papers[0]["version"], 2)
        self.assertEqual(papers[0]["categories"], [])
        self.assertEqual(papers[0]["sources"][0]["feed_category"], "cs.AI")

    def test_no_rule_match_is_still_ingestible(self):
        row = self.paper("cs.LG", "https://arxiv.org/abs/2611.01234", 1, [], "A retail analytical method.")
        articles, papers = merge_articles(row)
        self.assertEqual(len(articles), 1)
        self.assertEqual(papers[0]["relevance"]["matches"], [])
        self.assertEqual(screen("Retail analytics", "")["matches"][0]["topic"], "智慧零售")

    def test_dry_run_writes_joinable_artifacts_despite_partial_failure(self):
        canonical = "https://arxiv.org/abs/2611.01234"
        items = self.paper("cs.CV", canonical, 1, ["cs.CV"], "3D reconstruction.")

        def fetch_fixture(source):
            if source.get("arxiv_category") == "cs.CV":
                return items
            if source.get("arxiv_category") == "cs.RO":
                raise URLError("fixture feed failure")
            return []

        with TemporaryDirectory() as directory:
            output = Path(directory) / "sample.json"
            with (
                patch("sys.argv", ["collect.py", "--output", str(output)]),
                patch("collect.fetch", side_effect=fetch_fixture),
                patch("collect.urllib.request.urlopen") as network,
                patch("builtins.print"),
            ):
                main()
                network.assert_not_called()
            payload = json.loads(output.read_text(encoding="utf-8"))
            research = json.loads(output.with_name("sample.research.json").read_text(encoding="utf-8"))
        self.assertEqual(set(payload), {"sources", "articles"})
        self.assertEqual(set(payload["sources"][0]), {"id", "name", "feed_url", "language"})
        self.assertEqual(research["schema_version"], 1)
        self.assertEqual(payload["articles"][0]["url"], research["papers"][0]["url"])


    def test_all_failures_are_reported_without_an_empty_ingest(self):
        with TemporaryDirectory() as directory:
            output = Path(directory) / "sample.json"
            with (
                patch("sys.argv", ["collect.py", "--send", "--output", str(output)]),
                patch.dict("os.environ", {"AI_RADAR_API_URL": "https://example.com", "AI_RADAR_INGEST_TOKEN": "fixture"}),
                patch("collect.fetch", side_effect=URLError("offline")) as fetch,
                patch("collect.post_json", return_value='{"ok":true}') as post,
                patch("builtins.print"),
            ):
                with self.assertRaisesRegex(SystemExit, "No valid articles"):
                    main()
            post.assert_called_once()
            self.assertEqual(post.call_args.args[2], "/api/v1/internal/source-checks")
            report = json.loads(post.call_args.args[3])
            self.assertEqual(len(report["checks"]), fetch.call_count)
            self.assertTrue(all(check["error_code"] == "fetch_failed" for check in report["checks"]))
            self.assertTrue(all(check["article_count"] == 0 for check in report["checks"]))
            self.assertNotIn("ebrun-b2b", {check["source_id"] for check in report["checks"]})
            self.assertEqual(report, json.loads(output.with_name("sample.sources.json").read_text(encoding="utf-8")))

class IngestBatchTests(unittest.TestCase):
    def test_expanded_feeds_fit_count_and_byte_limits(self):
        source = {"id": "fixture-source", "name": "Fixture", "language": "en", "feed_url": "https://example.com/rss"}
        for summary, first_count in (("short", 100), ("研" * 1200, None)):
            with self.subTest(first_count=first_count):
                articles = [{
                    "source_id": source["id"], "title": "Paper", "summary": summary,
                    "url": f"https://example.com/{index}", "language": "en",
                    "published_at": "2026-11-29T10:00:00Z",
                } for index in range(120)]
                bodies = list(ingest_batches([source], articles))
                self.assertTrue(all(len(body) <= 250000 for body in bodies))
                batches = [json.loads(body) for body in bodies]
                self.assertTrue(all(batch["sources"] == [source] for batch in batches))
                self.assertTrue(all(0 < len(batch["articles"]) <= 100 for batch in batches))
                self.assertEqual([article for batch in batches for article in batch["articles"]], articles)
                if first_count:
                    self.assertEqual(len(batches[0]["articles"]), first_count)
                else:
                    self.assertLess(len(batches[0]["articles"]), 100)


if __name__ == "__main__":
    unittest.main()
