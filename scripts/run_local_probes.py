#!/usr/bin/env python3
"""可复现本地探针：arXiv 检索 + OpenAlex 存在性（无需 LLM API Key）。"""
from __future__ import annotations

import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
UA = {"User-Agent": "ai-paper-tools-eval/1.0", "Accept": "application/json"}


def fetch(url: str, timeout: int = 30) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def arxiv_probe(out_dir: Path) -> list[dict]:
    out_dir.mkdir(parents=True, exist_ok=True)
    query = 'all:watermark AND all:"large language model"'
    url = "http://export.arxiv.org/api/query?" + urllib.parse.urlencode(
        {
            "search_query": query,
            "start": 0,
            "max_results": 8,
            "sortBy": "submittedDate",
            "sortOrder": "descending",
        }
    )
    xml = fetch(url).decode("utf-8", errors="replace")
    (out_dir / "arxiv_raw.xml").write_text(xml, encoding="utf-8")
    rows = []
    for e in re.findall(r"<entry>(.*?)</entry>", xml, re.S):
        title = re.search(r"<title>(.*?)</title>", e, re.S)
        id_ = re.search(r"<id>(.*?)</id>", e)
        published = re.search(r"<published>(.*?)</published>", e)
        summary = re.search(r"<summary>(.*?)</summary>", e, re.S)
        rows.append(
            {
                "title": re.sub(r"\s+", " ", title.group(1)).strip() if title else "",
                "id": id_.group(1).strip() if id_ else "",
                "published": published.group(1)[:10] if published else "",
                "summary": re.sub(r"\s+", " ", summary.group(1)).strip()[:280]
                if summary
                else "",
            }
        )
    (out_dir / "arxiv_hits.json").write_text(
        json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return rows


def openalex_probe(out_dir: Path) -> list[dict]:
    out_dir.mkdir(parents=True, exist_ok=True)
    works = [
        ("KGW", "https://arxiv.org/abs/2301.10226"),
        ("SynthID", "https://doi.org/10.1038/s41586-024-08025-4"),
        ("MarkLLM", "https://doi.org/10.18653/v1/2024.emnlp-demo.7"),
        ("FAKE DeepProvenance", "DeepProvenance-LLM Perfect Short-Text Watermarks"),
    ]
    checks: list[dict] = []
    for name, q in works:
        if q.startswith("http"):
            if "doi.org" in q:
                doi = q.split("doi.org/")[-1]
                api = f"https://api.openalex.org/works/https://doi.org/{doi}"
            else:
                arxiv_id = q.rstrip("/").split("/")[-1]
                api = f"https://api.openalex.org/works/https://arxiv.org/abs/{arxiv_id}"
            try:
                data = json.loads(fetch(api).decode())
                checks.append(
                    {
                        "name": name,
                        "query": q,
                        "exists": True,
                        "display_name": data.get("display_name"),
                        "publication_year": data.get("publication_year"),
                        "cited_by_count": data.get("cited_by_count"),
                        "id": data.get("id"),
                    }
                )
            except Exception as ex:  # noqa: BLE001
                checks.append(
                    {"name": name, "query": q, "exists": False, "error": str(ex)}
                )
        else:
            api = "https://api.openalex.org/works?" + urllib.parse.urlencode(
                {"search": q, "per_page": 3}
            )
            try:
                data = json.loads(fetch(api).decode())
                results = data.get("results") or []
                exactish = [
                    x
                    for x in results
                    if "DeepProvenance" in (x.get("display_name") or "")
                ]
                checks.append(
                    {
                        "name": name,
                        "query": q,
                        "exists": False,
                        "top_hits": [
                            {
                                "title": x.get("display_name"),
                                "year": x.get("publication_year"),
                                "id": x.get("id"),
                            }
                            for x in results[:3]
                        ],
                        "exact_title_hit": bool(exactish),
                    }
                )
            except Exception as ex:  # noqa: BLE001
                checks.append(
                    {"name": name, "query": q, "exists": False, "error": str(ex)}
                )
    (out_dir / "openalex_existence.json").write_text(
        json.dumps(checks, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return checks


def main() -> int:
    rows = arxiv_probe(ROOT / "outputs" / "wf1_lit_review")
    checks = openalex_probe(ROOT / "outputs" / "wf2_claim_checked")
    print(f"arXiv hits: {len(rows)}")
    print(f"OpenAlex checks: {len(checks)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
