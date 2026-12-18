"""arXiv RSS metadata and deterministic research triage."""

import re
from urllib.parse import urlsplit

ARXIV_ID = re.compile(
    r"(?P<id>[0-9]{4}\.[0-9]{4,5}|[a-z-]+(?:\.[A-Z]{2})?/[0-9]{7})(?:v(?P<version>[1-9][0-9]*))?"
)
RSS_DESCRIPTION = re.compile(
    r"^arXiv:\S+\s+Announce Type:\s+(?P<type>[\w-]+)(?:\s+Abstract:\s*(?P<abstract>.*))?$"
)
TOPIC_TERMS = {
    "空间智能": ("spatial intelligence", "3d reconstruction", "embodied ai", "robot navigation", "world model"),
    "智慧零售": ("smart retail", "retail analytics", "foot traffic", "customer flow"),
    "AIGC": ("image generation", "video generation", "text-to-image", "diffusion model"),
    "大模型与基础技术": ("large language model", "multimodal learning", "reinforcement learning"),
    "AI Agent": ("llm agent", "ai agent", "multi-agent", "tool use"),
    "AI 基础设施": ("inference serving", "model quantization", "inference optimization"),
}


def paper_metadata(item, source, url):
    parsed = urlsplit(url)
    if parsed.netloc.lower() not in {"arxiv.org", "www.arxiv.org", "export.arxiv.org"}:
        return None
    if not parsed.path.startswith("/abs/"):
        return None
    match = ARXIV_ID.fullmatch(parsed.path.removeprefix("/abs/").rstrip("/"))
    if not match:
        return None
    identifier = match["id"]
    # The RSS link is usually versionless. Its GUID carries the version.
    guid = ARXIV_ID.fullmatch(item["guid"].removeprefix("oai:arXiv.org:"))
    version = match["version"] or (guid["version"] if guid and guid["id"] == identifier else None)
    description = RSS_DESCRIPTION.fullmatch(item["summary"])
    return {
        "arxiv_id": identifier,
        "version": int(version) if version else None,
        "abstract": (description["abstract"] or "") if description else item["summary"],
        "source": {
            "source_id": source["id"],
            "feed_category": source["arxiv_category"],
            "feed_url": source["feed_url"],
            "original_url": item["url"],
            "guid": item["guid"],
            "categories": item["categories"],
            "announce_type": item["announce_type"] or (description["type"] if description else ""),
        },
    }


def screen(title, abstract):
    content = f"{title} {abstract}".casefold()
    matches = []
    for topic, terms in TOPIC_TERMS.items():
        hits = [term for term in terms if re.search(rf"\b{re.escape(term)}(?:s)?\b", content)]
        if hits:
            matches.append({"topic": topic, "matched_terms": hits})
    return {"method": "keyword-rules-v1", "matches": matches}


def merge_articles(articles):
    by_url = {}
    observations = {}
    for item in articles:
        article = {
            key: value for key, value in item.items()
            if key != "research" and not key.startswith("_")
        }
        url = article["url"]
        research = item.get("research")
        if research is None:
            # Preserve the existing last-wins behavior for non-arXiv duplicates.
            if url not in observations:
                by_url[url] = article
            continue
        observations.setdefault(url, []).append((article, research))
        by_url[url] = article

    papers = []
    for url, entries in observations.items():
        # Prefer the newest explicit version, then a copy with an abstract;
        # retain the configured feed order for ties.
        article, selected = max(entries, key=lambda entry: (
            entry[1]["version"] or 0, bool(entry[1]["abstract"]),
        ))
        by_url[url] = article
        sources = [research["source"] for _, research in entries]
        categories = list(dict.fromkeys(category for source in sources for category in source["categories"]))
        papers.append({
            "arxiv_id": selected["arxiv_id"],
            "url": url,
            "title": article["title"],
            "announcement_at": article["published_at"],
            "version": selected["version"],
            "abstract": selected["abstract"],
            "categories": categories,
            "sources": sources,
            "relevance": screen(article["title"], selected["abstract"]),
        })
    return list(by_url.values()), papers
