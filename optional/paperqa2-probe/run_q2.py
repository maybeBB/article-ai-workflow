#!/usr/bin/env python3
"""跑测试包 Q2：需设置 OPENAI_API_KEY（或 litellm 支持的其它 key）。

会自动加载工作区根目录或本目录下的 `.env`（若存在）；切勿把真实 Key 写入仓库。
"""
from __future__ import annotations

import asyncio
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WORKSPACE = ROOT.parent
PAPERS = ROOT / "papers"

Q2 = (
    "KGW 与 InfoSample（信息化多比特水印）在「载荷 / 检测输出 / 业务闭环」上的 "
    "3 点差异是什么？请只根据已提供的文档回答，并指出依据来自哪份材料。"
)


def _load_dotenv() -> None:
    try:
        from dotenv import load_dotenv
    except ImportError:
        return
    for path in (WORKSPACE / ".env", ROOT / ".env"):
        if path.is_file():
            load_dotenv(path, override=False)


async def main() -> int:
    _load_dotenv()
    if not os.environ.get("OPENAI_API_KEY") and not os.environ.get("ANTHROPIC_API_KEY"):
        print(
            "缺少 API Key：请在工作区 `.env` 填写 OPENAI_API_KEY 或 ANTHROPIC_API_KEY "
            "（参考 `.env.example`），或先 export 后再运行。",
            file=sys.stderr,
        )
        return 2

    from paperqa import ask

    print("Indexing + asking Q2 …")
    response = await ask(
        Q2,
        settings={
            "paper_directory": str(PAPERS),
        },
    )
    print(response)
    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
