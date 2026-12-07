#!/usr/bin/env python3
"""PaperQA2 无 Key 冒烟：import + CLI + 读 papers/ 内 PDF（不调用 LLM）。"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

PROBE = Path(__file__).resolve().parents[1] / "optional" / "paperqa2-probe"
VENV_PY = PROBE / ".venv" / "bin" / "python"
PQA = PROBE / ".venv" / "bin" / "pqa"


def main() -> int:
    if not VENV_PY.is_file():
        print("缺少 venv:", VENV_PY, file=sys.stderr)
        return 1

    code = (
        "import paperqa\n"
        "from pathlib import Path\n"
        "from pypdf import PdfReader\n"
        "pdfs = list(Path('papers').glob('*.pdf'))\n"
        "assert pdfs, 'papers/ 下无 PDF'\n"
        "r = PdfReader(str(pdfs[0]))\n"
        "text = (r.pages[0].extract_text() or '')[:200]\n"
        "print('paperqa', getattr(paperqa, '__version__', '?'))\n"
        "print('pdf', pdfs[0].name, 'pages', len(r.pages), 'snippet_ok', bool(text.strip()))\n"
    )
    r = subprocess.run([str(VENV_PY), "-c", code], cwd=str(PROBE), check=False)
    if r.returncode != 0:
        return r.returncode

    if PQA.is_file():
        r2 = subprocess.run([str(PQA), "--help"], capture_output=True, text=True, check=False)
        print("pqa CLI:", "OK" if r2.returncode == 0 else "FAIL")
        if r2.returncode != 0:
            return r2.returncode
    print("smoke_paperqa_nokey: PASS（完整 ask 仍需 API Key）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
