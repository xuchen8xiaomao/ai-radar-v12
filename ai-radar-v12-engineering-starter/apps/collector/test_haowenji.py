import unittest

from haowenji import parse_author_index


class AuthorIndexTests(unittest.TestCase):
    def test_filters_links_and_keeps_only_dated_author_entries(self):
        entry = '<a href="/articles/x-123">第一篇<b>文章</b></a><a href="/authors/khazix0918">作者</a>·2026年12月2日'
        page = '<a href="/articles/foreign">他人</a>2026年12月1日' + entry * 2
        page += '<a href="/articles/undated">无日期</a><a href="/authors/khazix0918">作者</a>'
        rows = parse_author_index(page.encode(), {"id": "sample", "language": "zh"}, 15)
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["title"], "第一篇文章")
        self.assertEqual(rows[0]["url"], "https://haowenji.com/articles/x-123")
        self.assertEqual(rows[0]["published_at"], "2026-12-02T00:00:00+08:00")
