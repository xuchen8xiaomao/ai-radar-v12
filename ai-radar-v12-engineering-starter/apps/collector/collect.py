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
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
USER_AGENT = "AIRadarResearch/1.2 (+RSS metadata; respectful rate)"
MAX_PER_SOURCE = 15
MAX_DESCRIPTION = 1200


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
    return re.sub(r"\\s+", " ", unescape("".join(parser.parts))).strip()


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
            })
    else:
        for item in root.findall("./channel/item"):
            items.append({
                "title": get_text(item, ["title"]),
                "summary": get_text(item, [
                    "description",
                    "{http://purl.org/rss/1.0/modules/content/}encoded",
                ]),
                "url": get_text(item, ["link"]),
                "published_at": get_text(item, [
                    "pubDate",
                    "{http://purl.org/dc/elements/1.1/}date",
                ]),
            })
    cleaned = []
    seen = set()
    for item in items:
        url = safe_link(item["url"])
        title = text_only(item["title"])[:500]
        published_at = iso_date(item["published_at"])
        if not url or not title or not published_at or url in seen:
            continue
        seen.add(url)
        cleaned.append({
            "source_id": source["id"],
            "title": title,
            "summary": item["summary"][:MAX_DESCRIPTION],
            "url": url,
            "language": source["language"],
            "published_at": published_at,
        })
        if len(cleaned) >= MAX_PER_SOURCE:
            break
    return cleaned


def fetch(source):
    req = urllib.request.Request(source["feed_url"], headers={
        "User-Agent": USER_AGENT,
        "Accept": "application/rss+xml,application/atom+xml,application/xml,text/xml",
    })
    with urllib.request.urlopen(req, timeout=18) as r:
        return parse_feed(r.read(3_000_000), source)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--send", action="store_true", help="Submit to the staging API (requires secret)")
    p.add_argument("--output", default="collector-output.json")
    args = p.parse_args()
    sources = [s for s in json.loads((ROOT / "sources.json").read_text(encoding="utf-8")) if s.get("enabled")]
    articles = []
    successful = []
    for source in sources:
        try:
            items = fetch(source)
            if not items:
                print(f"WARN {source['id']}: 0 valid articles")
                continue
            successful.append(source)
            articles.extend(items)
            print(f"OK {source['id']}: {len(items)} articles")
        except (urllib.error.URLError, ET.ParseError, ValueError, TimeoutError, OSError) as exc:
            print(f"WARN {source['id']}: {type(exc).__name__}: {exc}", file=sys.stderr)
    unique = {a["url"]: a for a in articles}
    payload = {"sources": successful, "articles": list(unique.values())}
    Path(args.output).write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Collected {len(payload['articles'])} unique articles; {len(successful)}/{len(sources)} sources succeeded.")
    if not payload["articles"]:
        raise SystemExit("No valid articles collected; refusing empty upload.")
    if args.send:
        base = os.getenv("AI_RADAR_API_URL", "").rstrip("/")
        token = os.getenv("AI_RADAR_INGEST_TOKEN", "")
        if not base.startswith("https://") or not token:
            raise SystemExit("AI_RADAR_API_URL (https) and AI_RADAR_INGEST_TOKEN are required for --send")
        req = urllib.request.Request(base + "/api/v1/internal/ingest", data=json.dumps(payload).encode(), headers={
            "Content-Type": "application/json", "Authorization": "Bearer " + token, "User-Agent": USER_AGENT,
        }, method="POST")
        with urllib.request.urlopen(req, timeout=45) as response:
            print("Ingest response:", response.read().decode()[:1000])
    else:
        print("Dry-run only; no database writes. Use --send after configuring secrets.")


if __name__ == "__main__":
    main()
