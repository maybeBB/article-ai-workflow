#!/usr/bin/env python3
"""Fill school 开题报告 template with content from 开题报告.md (preserve styles)."""
from __future__ import annotations

import copy
import re
import shutil
from pathlib import Path

from docx import Document
from docx.oxml.ns import qn
from docx.text.paragraph import Paragraph

ROOT = Path(__file__).resolve().parent
TEMPLATE = ROOT / "_template_converted.docx"
OUT = ROOT / "开题报告-套模板.docx"
MD = ROOT / "开题报告.md"

TITLE = "面向生成式大模型的文本水印系统设计与实现"


def set_run_text_keep_fmt(para: Paragraph, text: str) -> None:
    """Replace paragraph text while keeping first-run formatting."""
    if not para.runs:
        para.add_run(text)
        return
    para.runs[0].text = text
    for r in para.runs[1:]:
        r.text = ""


def clone_para_after(ref: Paragraph, text: str) -> Paragraph:
    """Insert a cloned paragraph after ref, with new text."""
    new_p = copy.deepcopy(ref._p)
    ref._p.addnext(new_p)
    new_para = Paragraph(new_p, ref._parent)
    set_run_text_keep_fmt(new_para, text)
    return new_para


def clear_para(para: Paragraph) -> None:
    set_run_text_keep_fmt(para, "")


def fill_body_paras(paras: list[Paragraph], body_indices: list[int], texts: list[str]) -> None:
    """
    Replace placeholder body paragraphs at body_indices with texts.
    Extra texts are inserted after the first body para (cloned style).
    Unused body paras are cleared.
    """
    if not body_indices:
        return
    first = body_indices[0]
    style_ref = paras[first]

    if not texts:
        for i in body_indices:
            clear_para(paras[i])
        return

    set_run_text_keep_fmt(paras[first], texts[0])

    # clear remaining original body slots
    for i in body_indices[1:]:
        clear_para(paras[i])

    # insert extras after first, in reverse so order is preserved
    insert_after = paras[first]
    for t in texts[1:]:
        insert_after = clone_para_after(insert_after, t)


def split_paragraphs(block: str) -> list[str]:
    """Split markdown section into body paragraphs; drop headings/quotes/meta."""
    lines = block.strip().splitlines()
    out: list[str] = []
    buf: list[str] = []

    def flush():
        nonlocal buf
        if not buf:
            return
        text = "".join(buf).strip()
        buf = []
        if text:
            out.append(text)

    for line in lines:
        s = line.strip()
        if not s:
            flush()
            continue
        if s.startswith("#"):
            flush()
            continue
        if s.startswith(">"):
            flush()
            continue
        if s.startswith("---"):
            flush()
            continue
        if s.startswith("```"):
            flush()
            continue
        # keep list items / numbered as separate paras
        if re.match(r"^(\d+\.|[-*•]|（\d+）|\(\d+\))", s) or s.startswith("|"):
            flush()
            # skip pure markdown table separators
            if re.match(r"^\|?\s*:-+", s.replace(" ", "")):
                continue
            if s.startswith("|"):
                # flatten table row
                cells = [c.strip() for c in s.strip("|").split("|")]
                if cells and set(cells) <= {"---", ":---", "---:", ":---:"}:
                    continue
                if cells and all(re.fullmatch(r":?-+:?", c) for c in cells):
                    continue
                s = "　".join(cells)
            out.append(s)
            continue
        # bold-only short headings like **理论与方法层面。** → keep as paragraph start
        buf.append(s)

    flush()
    return out


def extract_md_sections(md: str) -> dict[str, str]:
    """Split markdown by ## headings."""
    parts = re.split(r"^##\s+", md, flags=re.M)
    sections: dict[str, str] = {}
    for part in parts[1:]:
        lines = part.splitlines()
        title = lines[0].strip()
        body = "\n".join(lines[1:])
        sections[title] = body
    return sections


def subsection(body: str, name_patterns: list[str], next_patterns: list[str] | None = None) -> str:
    """Extract text under a ### subsection until next ### or end."""
    # find start
    start = None
    for pat in name_patterns:
        m = re.search(pat, body, flags=re.M)
        if m:
            start = m.end()
            break
    if start is None:
        return ""
    rest = body[start:]
    if next_patterns:
        end = len(rest)
        for pat in next_patterns:
            m = re.search(pat, rest, flags=re.M)
            if m:
                end = min(end, m.start())
        rest = rest[:end]
    else:
        m = re.search(r"^###\s+", rest, flags=re.M)
        if m:
            rest = rest[: m.start()]
    return rest.strip()


def main() -> None:
    if not TEMPLATE.exists():
        raise SystemExit(f"missing template: {TEMPLATE}")
    md_text = MD.read_text(encoding="utf-8")
    secs = extract_md_sections(md_text)

    s1 = secs.get("一、选题的依据及意义", "")
    s2 = secs.get("二、国内外研究现状及发展趋势（文献综述）", "")
    s3 = secs.get("三、课题拟研究内容与拟解决的主要问题", "")
    s4 = secs.get("四、课题研究方案", "")
    s5 = secs.get("五、课题拟获得成果、主要特色及进度安排", "")
    s6 = secs.get("六、参考文献", "")
    s7 = secs.get("七、指导教师审核意见", "")

    # --- content blocks ---
    juyi = split_paragraphs(subsection(s1, [r"^###\s*1\.\s*选题依据"], [r"^###\s*2\."]))
    yiyi = split_paragraphs(subsection(s1, [r"^###\s*2\.\s*选题意义"]))

    guonei = split_paragraphs(subsection(s2, [r"^###\s*1\.?\s*国内研究现状"], [r"^###\s*2"]))
    guowai = split_paragraphs(subsection(s2, [r"^###\s*2\.\s*国外研究现状"], [r"^###\s*3"]))
    fazhan = split_paragraphs(subsection(s2, [r"^###\s*3\.\s*发展趋势"]))

    # 三：研究内容 / 拟解决问题 — from ### or plain headings
    yanjiu = split_paragraphs(
        subsection(s3, [r"^###\s*主要研究内容", r"^主要研究内容"], [r"^###\s*拟解决", r"^拟解决的主要问题"])
    )
    if not yanjiu:
        # fallback: whole section after 主要研究内容 label
        m = re.search(r"主要研究内容\s*\n(.*?)(?:拟解决的主要问题|$)", s3, flags=re.S)
        yanjiu = split_paragraphs(m.group(1) if m else s3)
    wenti = split_paragraphs(subsection(s3, [r"^###\s*拟解决的主要问题", r"^拟解决的主要问题"]))
    if not wenti:
        m = re.search(r"拟解决的主要问题\s*\n(.*)$", s3, flags=re.S)
        wenti = split_paragraphs(m.group(1) if m else "")

    fangan = split_paragraphs(subsection(s4, [r"^###\s*1\.\s*研究方案"], [r"^###\s*2"]))
    luxian = split_paragraphs(subsection(s4, [r"^###\s*2\.\s*技术路线图"]))
    # flatten ascii diagram into fewer lines
    luxian_clean = []
    for t in luxian:
        if t.startswith("需求") or "──" in t or t.startswith("文献") or t.startswith("算法") or t.startswith("工程") or t.startswith("保护") or t.startswith("测试") or t.startswith("论文") or t.startswith("研究方法") or "│" in t or t.startswith("▼") or t == "│":
            luxian_clean.append(t.replace("│", "").replace("▼", "→").strip())
        elif t.strip():
            luxian_clean.append(t)
    if not luxian_clean:
        luxian_clean = [
            "需求（溯源/审计/私有化）→ 文献对照（KGW / MarkLLM / SynthID）→ 主张边界 → InfoSample 短帧 + HMAC → vLLM logits processor → FastAPI 验证台 → Web + KB + 审计 → 保护规则写回 → 单元测试（已有）+ 端到端定量（拟开展/[待实测]）→ 论文撰写 · 验引 · 人终审。",
            "研究方法：文献归纳（锁表内）+ 系统设计与实现（工程核对）+ 实验验证（拟开展）。",
        ]

    chengguo = split_paragraphs(subsection(s5, [r"^###\s*1\.\s*拟获得成果"], [r"^###\s*2"]))
    tese = split_paragraphs(subsection(s5, [r"^###\s*2\.\s*研究特色"], [r"^###\s*3"]))
    jindu = split_paragraphs(subsection(s5, [r"^###\s*3\.\s*进度安排"]))

    # refs: keep [n] lines
    refs = []
    for line in s6.splitlines():
        s = line.strip()
        if re.match(r"^\[\d+\]", s) or s.startswith("（空位"):
            refs.append(s)
    note = "【说明】模板要求 10 篇及以上且含外文；本仓仅列锁表已核/标注条目，不编造 DOI。空位待人扩锁表后填入。"

    shutil.copy2(TEMPLATE, OUT)
    doc = Document(str(OUT))

    # --- cover ---
    for para in doc.paragraphs:
        t = para.text
        if "题" in t and "目" in t and "：" in t:
            # keep label runs, put title in last run
            if len(para.runs) >= 2:
                # collapse label, put title in last run
                for r in para.runs[:-1]:
                    if "：" in r.text or ":" in r.text:
                        # keep up to and including colon runs as-is; clear spacer after
                        pass
                # simpler: rewrite whole paragraph preserving first formatting
                set_run_text_keep_fmt(para, f"题    目：{TITLE}")
            else:
                set_run_text_keep_fmt(para, f"题    目：{TITLE}")
        elif t.startswith("专") and "业" in t:
            set_run_text_keep_fmt(para, "专    业：（待填）")
        elif t.startswith("学") and "号" in t:
            set_run_text_keep_fmt(para, "学    号：（待填）")
        elif t.startswith("学生姓名"):
            set_run_text_keep_fmt(para, "学生姓名：（待填）")
        elif "指导教师" in t and "职称" in t:
            set_run_text_keep_fmt(para, "指导教师：（待填）　　职称：（待填）")
        elif t.startswith("所在单位"):
            set_run_text_keep_fmt(para, "所在单位：（外聘教师填写此行）（待填）")
        elif t.strip() == "年    月    日" or (t.startswith("年") and "月" in t and "日" in t and "指导" not in t):
            set_run_text_keep_fmt(para, "（待填）年（待填）月（待填）日")

    table = doc.tables[0]

    # CELL 0: 选题
    c0 = table.rows[0].cells[0].paragraphs
    # p0 title keep; p1 instruction clear; p2 header; p3-p4 body; p5 empty; p6 header; p7 body
    clear_para(c0[1])
    fill_body_paras(c0, [3, 4], juyi)
    fill_body_paras(c0, [7], yiyi)

    # CELL 1: 现状
    c1 = table.rows[1].cells[0].paragraphs
    clear_para(c1[1])  # instruction
    fill_body_paras(c1, [4], guonei)
    fill_body_paras(c1, [7, 8], guowai)
    fill_body_paras(c1, [11], fazhan)

    # CELL 2: 研究内容
    c2 = table.rows[2].cells[0].paragraphs
    fill_body_paras(c2, [3], yanjiu)
    fill_body_paras(c2, [6], wenti)

    # CELL 3: 方案
    c3 = list(table.rows[3].cells[0].paragraphs)
    fill_body_paras(c3, [3, 4], fangan)
    # refresh paragraphs after inserts
    c3 = list(table.rows[3].cells[0].paragraphs)
    # find 技术路线 header index
    route_body = []
    for i, p in enumerate(c3):
        if "技术路线" in p.text:
            # subsequent non-empty placeholders until end blanks
            for j in range(i + 1, len(c3)):
                if c3[j].text.strip() == "" and j > i + 1:
                    break
                if "或者是具体" in c3[j].text or "首行缩进" in c3[j].text or c3[j].text.strip() == "":
                    route_body.append(j)
            break
    if route_body:
        fill_body_paras(c3, route_body, luxian_clean)
    else:
        # fallback append under last content
        fill_body_paras(c3, [7], luxian_clean)

    # CELL 4: 成果/特色/进度
    c4 = list(table.rows[4].cells[0].paragraphs)
    fill_body_paras(c4, [3], chengguo)
    c4 = list(table.rows[4].cells[0].paragraphs)
    # find 研究特色 / 进度安排 body indices by header
    def bodies_after(header_sub: str, stop_subs: list[str]) -> list[int]:
        paras = list(table.rows[4].cells[0].paragraphs)
        start = None
        for i, p in enumerate(paras):
            if header_sub in p.text and not p.text.strip().startswith("五、"):
                start = i
                break
        if start is None:
            return []
        idxs = []
        for j in range(start + 1, len(paras)):
            t = paras[j].text.strip()
            if any(s in t for s in stop_subs) and len(t) < 40:
                break
            if t.startswith("五、"):
                break
            idxs.append(j)
        # only take consecutive body/placeholder/empty until next short header-like
        return idxs[: max(1, len(idxs))]

    c4 = list(table.rows[4].cells[0].paragraphs)
    # 2. 研究特色 is around original p5/p6
    tese_idx = []
    jindu_idx = []
    mode = None
    for i, p in enumerate(c4):
        t = p.text.strip()
        if t.startswith("2.") and "特色" in t:
            mode = "tese"
            continue
        if t.startswith("3.") and "进度" in t:
            mode = "jindu"
            continue
        if t.startswith("1.") and "成果" in t:
            mode = None
            continue
        if t.startswith("五、"):
            mode = None
            continue
        if mode == "tese":
            tese_idx.append(i)
        elif mode == "jindu":
            jindu_idx.append(i)
    if tese_idx:
        fill_body_paras(c4, tese_idx, tese)
    c4 = list(table.rows[4].cells[0].paragraphs)
    # recompute jindu after tese insert
    jindu_idx = []
    mode = None
    for i, p in enumerate(c4):
        t = p.text.strip()
        if t.startswith("3.") and "进度" in t:
            mode = "jindu"
            continue
        if mode == "jindu":
            jindu_idx.append(i)
    if jindu_idx:
        fill_body_paras(c4, jindu_idx, jindu)

    # CELL 5: 参考文献 — keep title+requirement, replace sample refs
    c5 = list(table.rows[5].cells[0].paragraphs)
    # p0 title, p1 requirement keep; p2+ are samples
    ref_indices = list(range(2, len(c5)))
    ref_texts = [note] + refs
    fill_body_paras(c5, ref_indices, ref_texts)

    # CELL 6: 指导教师意见 — keep structure; put （待填） in guidance body
    c6 = list(table.rows[6].cells[0].paragraphs)
    # keep p0 title; replace long guidance + placeholder with 待填 note; keep checkboxes & signature
    for i, p in enumerate(c6):
        t = p.text.strip()
        if "可从对任务书" in t or "首行缩进" in t:
            if "可从对任务书" in t:
                set_run_text_keep_fmt(p, "（待填。可从对任务书理解、文献查阅与综述质量、工作饱满度、方案可行性、进度合理性等方面撰写；须指出不足。）")
            else:
                clear_para(p)

    # CELL 7: leave checkboxes/signature; ensure blank body stays （待填） hint if empty middle
    c7 = list(table.rows[7].cells[0].paragraphs)
    # insert 待填 after title if p1/p2 empty
    if len(c7) >= 3 and not c7[1].text.strip() and not c7[2].text.strip():
        set_run_text_keep_fmt(c7[1], "（待填）")

    doc.save(str(OUT))
    print(f"OK -> {OUT}")
    print(
        "counts:",
        len(juyi),
        len(yiyi),
        len(guonei),
        len(guowai),
        len(fazhan),
        len(yanjiu),
        len(wenti),
        len(fangan),
        len(luxian_clean),
        len(chengguo),
        len(tese),
        len(jindu),
        len(refs),
    )


if __name__ == "__main__":
    main()
