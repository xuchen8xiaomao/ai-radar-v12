#!/usr/bin/env python3
"""AI Radar V1.2 RSS/Atom metadata collector; no paid APIs required.

Defaults to dry-run. To upload unpublished items to the staging Worker,
set AI_RADAR_API_URL and AI_RADAR_INGEST_TOKEN.
"""
import argparse
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html import unescape
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from uuid import uuid4
import xml.etree.ElementTree as ET

from haowenji import parse_author_index
from arxiv_research import merge_articles, paper_metadata

ROOT = Path(__file__).resolve().parent
USER_AGENT = "AIRadarResearch/1.2 (+RSS metadata; respectful rate)"
MAX_PER_SOURCE = 15
MAX_FEED_BYTES = 5_000_000
MAX_DESCRIPTION = 1200
MAX_INGEST_ARTICLES = 100
MAX_INGEST_BYTES = 250_000

# 36氪's full-site feed mixes AI coverage with general business news. Match only
# explicit AI terms; broad company names (英伟达/台积电/芯片) are intentionally
# omitted so financing or governance stories do not slip into the feed.
AI_KEYWORDS = (
    "人工智能", "AI", "AGI", "AIGC", "生成式", "大模型", "大语言模型", "基础模型",
    "基座模型", "视频模型", "世界模型", "推理模型", "开源模型", "多模态",
    "机器学习", "深度学习", "神经网络", "智能体", "Agent", "Agentic", "MCP", "RAG",
    "LLM", "Transformer", "扩散模型", "3D重建", "三维重建", "NeRF",
    "RLHF", "LoRA", "GenAI", "Fine-tuning",
    "提示词", "微调", "模型训练", "模型推理", "模型能力", "模型发布",
    "机器人", "人形机器人", "具身智能", "空间智能", "空间计算",
    "自动驾驶", "智能驾驶", "激光雷达",
    "算力", "AI芯片",
    "OpenAI", "Anthropic", "Claude", "ChatGPT", "GPT", "Gemini", "DeepSeek",
    "Qwen", "Llama", "Mistral", "MiniMax", "Sora", "Midjourney",
    "Stable Diffusion", "Copilot", "Cursor", "Hugging Face", "DeepMind",
    "xAI", "Grok", "Perplexity", "Kimi", "豆包", "通义", "文心", "混元",
    "智谱", "月之暗面", "零一万物", "百川", "阶跃", "商汤", "科大讯飞", "宇树",
    "文生图", "文生视频", "图生视频", "视频生成", "图像生成", "3D生成", "数字人",
    "语音识别", "语音合成", "计算机视觉", "自然语言处理", "强化学习", "知识图谱",
    "智慧零售", "推荐算法",
)


class TextOnly(HTMLParser):
    # Block elements need a separator; inline elements must not introduce one.
    BLOCK_TAGS = {
        "address", "article", "blockquote", "br", "dd", "div", "dl", "dt",
        "h1", "h2", "h3", "h4", "h5", "h6", "li", "ol", "p", "pre",
        "section", "table", "td", "th", "tr", "ul",
    }

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag.lower() in self.BLOCK_TAGS:
            self.parts.append(" ")

    def handle_endtag(self, tag):
        if tag.lower() in self.BLOCK_TAGS:
            self.parts.append(" ")

    def handle_startendtag(self, tag, attrs):
        if tag.lower() in self.BLOCK_TAGS:
            self.parts.append(" ")

    def handle_data(self, value):
        self.parts.append(value)


def text_only(raw):
    """Strip HTML markup while retaining readable text and normalized spacing."""
    parser = TextOnly()
    parser.feed(raw or "")
    parser.close()
    # Join adjacent inline text nodes exactly as authored, then normalize the
    # actual whitespace. A literal backslash-s pattern would not normalize it.
    return re.sub(r"\s+", " ", unescape("".join(parser.parts))).strip()


def element_text(node):
    """Extract text from plain, escaped-HTML, or nested XHTML/XML feed elements."""
    if node is None:
        return ""
    # Do not inject spaces between every XML text node: inline HTML tags split
    # words into adjacent nodes. text_only() inserts separators for block tags.
    raw = "".join(node.itertext())
    return text_only(raw)


def get_text(el, tags):
    """Return the first non-empty text value from a list of qualified element names."""
    for tag in tags:
        node = el.find(tag)
        value = element_text(node)
        if value:
            return value
    return ""


def iso_date(raw):
    raw = (raw or "").strip()
    if not raw:
        return None
    try:
        dt = parsedate_to_datetime(raw)
    except (TypeError, ValueError):
        try:
            dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))
        except ValueError:
            return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")


def safe_link(raw):
    try:
        u = urllib.parse.urlsplit(raw.strip())
        if u.scheme not in ("https", "http") or not u.netloc or u.username or u.password:
            return ""
        return urllib.parse.urlunsplit((u.scheme, u.netloc, u.path, u.query, ""))
    except ValueError:
        return ""


def ingest_text(value, limit):
    """Trim to the Worker's JavaScript string length limit."""
    return value.encode("utf-16-le")[:limit * 2].decode("utf-16-le", errors="ignore")


def matches_ai_keywords(text):
    """Return True when text contains an explicit AI term.

    ASCII terms use word boundaries so "email" and "training" do not match "AI".
    """
    folded = (text or "").casefold()
    for keyword in AI_KEYWORDS:
        needle = keyword.casefold()
        if needle.isascii():
            if re.search(rf"(?<![a-z0-9]){re.escape(needle)}(?:s)?(?![a-z0-9])", folded):
                return True
        elif needle in folded:
            return True
    return False


def filter_articles(items, source):
    """Apply a source's `ai_only` rule before the per-source cap."""
    if not source.get("ai_only"):
        return items
    kept = []
    for article in items:
        text = article.pop("_filter_text", "")
        if not text:
            text = f"{article['title']} {article['summary'][:160]}"
        if matches_ai_keywords(text):
            kept.append(article)
    return kept


def parse_feed(data, source):
    root = ET.fromstring(data)
    ns = "{http://www.w3.org/2005/Atom}"
    items = []
    if root.tag == ns + "feed":
        for item in root.findall(ns + "entry"):
            link = ""
            for link_node in item.findall(ns + "link"):
                if link_node.attrib.get("rel", "alternate") == "alternate":
                    link = link_node.attrib.get("href", "")
                    break
            items.append({
                "title": get_text(item, [ns + "title"]),
                "summary": get_text(item, [ns + "summary", ns + "content"]),
                "url": link,
                "published_at": get_text(item, [ns + "published", ns + "updated"]),
                "guid": get_text(item, [ns + "id"]),
                "categories": [node.get("term") for node in item.findall(ns + "category") if node.get("term")],
                "announce_type": "",
            })
    elif root.tag == "rss" and root.find("channel") is not None:
        for item in root.findall("./channel/item"):
            items.append({
                "title": get_text(item, ["title"]),
                "summary": get_text(item, [
                    "description",
                    "{http://purl.org/rss/1.0/modules/content/}encoded",
                ]),
                "dek": get_text(item, ["summary"]),
                "url": get_text(item, ["link"]),
                "published_at": get_text(item, [
                    "pubDate",
                    "{http://purl.org/dc/elements/1.1/}date",
                ]),
                "guid": get_text(item, ["guid"]),
                "categories": [value for node in item.findall("category") if (value := element_text(node))],
                "announce_type": get_text(item, ["{*}announce_type"]),
            })
    else:
        raise ValueError("Expected RSS or Atom")
    cleaned = []
    seen = set()
    is_arxiv = "arxiv_category" in source
    for item in items:
        url = safe_link(item["url"])
        title = ingest_text(text_only(item["title"]), 500)
        published_at = iso_date(item["published_at"])
        if not url or len(url.encode("utf-16-le")) > 4096 or not title or not published_at:
            continue
        if not is_arxiv:
            if url in seen:
                continue
            seen.add(url)
        article = {
            "source_id": source["id"],
            "title": title,
            "summary": ingest_text(item["summary"], MAX_DESCRIPTION),
            "url": url,
            "language": source["language"],
            "published_at": published_at,
        }
        if is_arxiv:
            research = paper_metadata(item, source, url)
            if research is None:
                continue
            article["url"] = "https://arxiv.org/abs/" + research["arxiv_id"]
            article["summary"] = ingest_text(research["abstract"], MAX_DESCRIPTION)
            article["research"] = research
        if source.get("ai_only"):
            filter_summary = item.get("dek") or item["summary"][:160]
            article["_filter_text"] = f"{title} {filter_summary}"
        cleaned.append(article)
    return cleaned


def fetch(source):
    author_page = source.get("format") == "haowenji_author"
    req = urllib.request.Request(source["feed_url"], headers={
        "User-Agent": USER_AGENT,
        "Accept": "text/html" if author_page else "application/rss+xml,application/atom+xml,application/xml,text/xml",
    })
    with urllib.request.urlopen(req, timeout=18) as r:
        data = r.read(MAX_FEED_BYTES + 1)
        if len(data) > MAX_FEED_BYTES:
            raise ValueError("Feed exceeds the byte limit")
        if author_page:
            if r.geturl().rstrip('/') != source['feed_url'].rstrip('/'):
                raise ValueError('Unexpected author page redirect')
            return parse_author_index(data, source, MAX_PER_SOURCE)
        return parse_feed(data, source)


def ingest_batches(sources, articles):
    """Yield JSON bodies within the existing ingest count and byte limits."""
    if len(sources) > 25:
        raise ValueError("Ingest supports at most 25 sources")
    sources_json = json.dumps(sources, ensure_ascii=False, separators=(",", ":")).encode()
    prefix = b'{"sources":' + sources_json + b',"articles":['
    suffix = b']}'
    overhead = len(prefix) + len(suffix)
    batch = []
    size = overhead
    for article in articles:
        encoded = json.dumps(article, ensure_ascii=False, separators=(",", ":")).encode()
        if overhead + len(encoded) > MAX_INGEST_BYTES:
            raise ValueError("Article exceeds the ingest body limit")
        if len(batch) == MAX_INGEST_ARTICLES or size + len(encoded) + bool(batch) > MAX_INGEST_BYTES:
            yield prefix + b",".join(batch) + suffix
            batch = []
            size = overhead
        size += len(encoded) + bool(batch)
        batch.append(encoded)
    if batch:
        yield prefix + b",".join(batch) + suffix


def collect_source_checks(sources):
    articles = []
    checks = []
    for source in sources:
        if not source["enabled"]:
            continue
        raw_items = []
        items = []
        try:
            raw_items = fetch(source)
            limit = source.get("max_articles", MAX_PER_SOURCE)
            items = filter_articles(raw_items, source)[:limit]
            error = None if raw_items else "empty_feed"
        except (ET.ParseError, ValueError):
            error = "invalid_feed"
        except (urllib.error.URLError, TimeoutError, OSError):
            error = "fetch_failed"
        checks.append({
            "source_id": source["id"],
            "checked_at": datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z"),
            "status": "failure" if error else "success",
            "article_count": len(items),
            "error_code": error,
        })
        articles.extend(items)
        if error:
            print(f"WARN {source['id']}: {error}", file=sys.stderr)
        else:
            suffix = f" (from {len(raw_items)})" if source.get("ai_only") else ""
            print(f"OK {source['id']}: {len(items)} articles{suffix}")
    return articles, checks


def post_json(base, token, path, data):
    req = urllib.request.Request(base + path, data=data, headers={
        "Content-Type": "application/json", "Authorization": "Bearer " + token, "User-Agent": USER_AGENT,
    }, method="POST")
    with urllib.request.urlopen(req, timeout=45) as response:
        return response.read().decode()[:1000]


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--send", action="store_true", help="Submit to the staging API (requires secret)")
    p.add_argument("--output", default="collector-output.json")
    args = p.parse_args()
    sources = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
    articles, checks = collect_source_checks(sources)
    unique, papers = merge_articles(articles)
    successful_ids = {check["source_id"] for check in checks if check["status"] == "success"}
    ingest_sources = [
        {key: source[key] for key in ("id", "name", "feed_url", "language")}
        for source in sources if source["id"] in successful_ids
    ]
    report = {
        "run_id": uuid4().hex,
        "sources": [{
            **{key: source[key] for key in ("id", "name", "feed_url", "language", "enabled")},
            "verification_note": source.get("verification_note"),
        } for source in sources],
        "checks": checks,
    }
    payload = {"sources": ingest_sources, "articles": unique}
    output = Path(args.output)
    output.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    health_output = output.with_name(output.stem + ".sources.json")
    health_output.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    research_output = output.with_name(output.stem + ".research.json")
    research_output.write_text(
        json.dumps({"schema_version": 1, "papers": papers}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"Collected {len(unique)} unique articles; {len(successful_ids)}/{len(checks)} sources succeeded.")
    if args.send:
        base = os.getenv("AI_RADAR_API_URL", "").rstrip("/")
        token = os.getenv("AI_RADAR_INGEST_TOKEN", "")
        if not base.startswith("https://") or not token:
            raise SystemExit("AI_RADAR_API_URL (https) and AI_RADAR_INGEST_TOKEN are required for --send")
        report_data = json.dumps(report, ensure_ascii=False).encode()
        print("Source checks response:", post_json(base, token, "/api/v1/internal/source-checks", report_data))
        for batch in ingest_batches(ingest_sources, unique):
            print("Ingest response:", post_json(base, token, "/api/v1/internal/ingest", batch))
    else:
        print("Dry-run only; no database writes. Use --send after configuring secrets.")
    if not unique:
        raise SystemExit("No valid articles collected.")


if __name__ == "__main__":
    main()
