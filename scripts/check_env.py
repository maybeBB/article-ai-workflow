#!/usr/bin/env python3
"""检查评测/工作流环境：不打印密钥内容，只报告是否已配置。"""
from __future__ import annotations

import os
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROBE = ROOT / "optional" / "paperqa2-probe"
VENV_PY = PROBE / ".venv" / "bin" / "python"


def _load_dotenv() -> None:
    try:
        from dotenv import load_dotenv
    except ImportError:
        # 无根依赖时用极简解析，避免引入系统包
        env_path = ROOT / ".env"
        if not env_path.is_file():
            return
        for line in env_path.read_text(encoding="utf-8").splitlines():
            s = line.strip()
            if not s or s.startswith("#") or "=" not in s:
                continue
            k, _, v = s.partition("=")
            k, v = k.strip(), v.strip().strip("'").strip('"')
            if k and k not in os.environ:
                os.environ[k] = v
        return
    load_dotenv(ROOT / ".env", override=False)


def _status(ok: bool) -> str:
    return "OK" if ok else "缺"


def main() -> int:
    _load_dotenv()
    rows: list[tuple[str, str, str]] = []

    rows.append(("工作区 .env", _status((ROOT / ".env").is_file()), str(ROOT / ".env")))
    rows.append(
        (
            ".env.example",
            _status((ROOT / ".env.example").is_file()),
            str(ROOT / ".env.example"),
        )
    )
    rows.append((".gitignore 含 .env", _status((ROOT / ".gitignore").is_file()), "见仓库根"))

    py_ok = VENV_PY.is_file()
    rows.append(("PaperQA venv Python3.12", _status(py_ok), str(VENV_PY)))

    paperqa_ok = False
    pdf_ok = False
    if py_ok:
        import subprocess

        r = subprocess.run(
            [
                str(VENV_PY),
                "-c",
                "import paperqa; from pypdf import PdfReader; "
                "from pathlib import Path; "
                "p=next(Path('papers').glob('*.pdf')); "
                "r=PdfReader(str(p)); "
                "print(getattr(paperqa,'__version__','?'), len(r.pages))",
            ],
            cwd=str(PROBE),
            capture_output=True,
            text=True,
            check=False,
        )
        paperqa_ok = r.returncode == 0
        pdf_ok = paperqa_ok and r.stdout.strip().split()[-1:].pop().isdigit()
        detail = r.stdout.strip() or (r.stderr.strip()[:120] if r.stderr else "")
        rows.append(("import paperqa + 读 PDF", _status(paperqa_ok), detail))

    for key in ("OPENAI_API_KEY", "ANTHROPIC_API_KEY", "SEMANTIC_SCHOLAR_API_KEY"):
        val = os.environ.get(key, "").strip()
        rows.append((key, "已填" if val else "空", "不回显内容"))

    mailto = os.environ.get("OPENALEX_MAILTO", "").strip()
    rows.append(("OPENALEX_MAILTO", "已填" if mailto else "空(可选)", mailto or "—"))

    for cmd in ("pandoc", "xelatex", "latexmk", "uv", "python3"):
        path = shutil.which(cmd)
        rows.append((f"命令 {cmd}", _status(bool(path)), path or "未在 PATH"))

    print(f"工作区: {ROOT}")
    w = max(len(a) for a, _, _ in rows)
    for name, st, detail in rows:
        print(f"  {name:<{w}}  [{st}]  {detail}")

    # 基线：无 Key 也应能做文献探针 + PaperQA 导入
    baseline_ok = (ROOT / "scripts" / "run_local_probes.py").is_file() and paperqa_ok
    print()
    print("无 Key 基线（本地探针 + PaperQA 导入/PDF）:", "可用" if baseline_ok else "不可用")
    print("完整 PaperQA ask:", "需 OPENAI_API_KEY 或 ANTHROPIC_API_KEY")
    return 0 if baseline_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
