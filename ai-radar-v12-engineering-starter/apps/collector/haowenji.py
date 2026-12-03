"""Read article metadata from the public Haowenji Khazix author index."""
from datetime import date
from html.parser import HTMLParser
import re
from urllib.parse import urljoin, urlsplit


class AuthorIndex(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows = []
        self.row = None
        self.in_title = False
        self.hidden = False

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.hidden = True
        if tag != "a":
            return
        href = dict(attrs).get("href") or ""
        url = urlsplit(urljoin("https://haowenji.com/", href))
        if url.netloc == "haowenji.com" and re.fullmatch(r"/articles/[\w-]+", url.path):
            self.row = {"path": url.path, "title": [], "meta": [], "author": False}
            self.rows.append(self.row)
            self.in_title = True
        elif self.row and url.netloc == "haowenji.com" and url.path.rstrip("/") == "/authors/khazix0918":
            self.row["author"] = True

    def handle_endtag(self, tag):
        if tag == "a":
            self.in_title = False
        if tag in ("script", "style"):
            self.hidden = False

    def handle_data(self, value):
        if self.row and not self.hidden:
            self.row["title" if self.in_title else "meta"].append(value)


def parse_author_index(data, source, limit):
    parser = AuthorIndex()
    parser.feed(data.decode("utf-8"))
    parser.close()
    result = []
    seen = set()
    for row in parser.rows:
        title = " ".join("".join(row["title"]).split())
        match = re.search(r"(\d{4})年\s*(\d{1,2})月\s*(\d{1,2})日", "".join(row["meta"]))
        if not (row["author"] and title and match) or row["path"] in seen:
            continue
        try:
            day = date(*map(int, match.groups()))
        except ValueError:
            continue
        if len(title.encode("utf-16-le")) > 1000:
            continue
        seen.add(row["path"])
        result.append({
            "source_id": source["id"], "language": source["language"],
            "url": "https://haowenji.com" + row["path"], "title": title,
            "published_at": day.isoformat() + "T00:00:00+08:00", "summary": "",
        })
        if len(result) >= limit:
            break
    return result
