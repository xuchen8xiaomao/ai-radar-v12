import unittest

from collect import MAX_DESCRIPTION, parse_feed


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


if __name__ == "__main__":
    unittest.main()
