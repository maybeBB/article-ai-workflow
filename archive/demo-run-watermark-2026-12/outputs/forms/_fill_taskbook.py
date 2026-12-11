#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Fill 毕业设计（论文）任务书 from paper_project facts (tianbiao-preserving)."""
from __future__ import annotations

import copy
import shutil
import sys
from pathlib import Path

from docx import Document
from docx.oxml.ns import qn
from docx.table import _Cell

ROOT = Path(__file__).resolve().parent
TEMPLATE = ROOT / "_template_converted.docx"
OUT = ROOT / "毕业设计（论文）任务书-已填写.docx"

# Reuse tianbiao helpers
SKILL_SCRIPTS = Path("/home/maybe/.cursor/skills/tianbiao/scripts")
sys.path.insert(0, str(SKILL_SCRIPTS))
from fill_docx_template import set_cell_value, vcells  # noqa: E402

TITLE = "面向生成式大模型的文本水印系统设计与实现"

# ---------- cover helpers ----------
def set_cover_field(para, label_prefix: str, value: str) -> None:
    """Keep label runs; put value into the first blank-ish run after label."""
    runs = para.runs
    if not runs:
        para.add_run(label_prefix + value)
        return
    # Find first run that is mostly spaces (value slot)
    for r in runs:
        if r.text.strip() == "" and len(r.text) >= 2:
            r.text = value
            # clear other blank value runs so we don't leave huge gaps of spaces only
            return
    # Fallback: append
    runs[-1].text = (runs[-1].text or "") + value


def set_title_line(para, value: str) -> None:
    """P7: 题 目： + spaces run → put title in last space run."""
    runs = para.runs
    # Prefer the trailing spaces run (index 6 in template)
    for r in reversed(runs):
        if r.text.strip() == "":
            r.text = value
            return
    para.add_run(value)


def set_para_keep_fmt(para, text: str) -> None:
    if not para.runs:
        para.add_run(text)
        return
    para.runs[0].text = text
    for r in para.runs[1:]:
        r.text = ""


def clone_para_after(ref_para, text: str):
    new_p = copy.deepcopy(ref_para._p)
    ref_para._p.addnext(new_p)
    from docx.text.paragraph import Paragraph

    new_para = Paragraph(new_p, ref_para._parent)
    set_para_keep_fmt(new_para, text)
    return new_para


def clear_para(para) -> None:
    set_para_keep_fmt(para, "")


def replace_body_slots(cell, heading_indices: list[int], body_groups: dict[int, list[str]], clear_indices: list[int]) -> None:
    """
    heading_indices: paragraph indices that are section headings (keep as-is).
    body_groups: map heading_index -> list of body texts to place after that heading.
    clear_indices: placeholder/note paragraphs to clear.
    Strategy: for each heading, replace following placeholder paras until next heading/clear.
    """
    paras = list(cell.paragraphs)
    for ci in clear_indices:
        if 0 <= ci < len(paras):
            clear_para(paras[ci])

    # Work from last heading to first so insertions don't shift earlier indices badly
    # Simpler approach: rebuild body by clearing all non-heading/non-title, then insert after headings.
    title_keep = {0}  # section title always p0
    keep = set(title_keep) | set(heading_indices)

    # Identify which paras are currently "body" under each heading
    # We'll clear all body slots and format notes, then insert texts after headings.
    for i, p in enumerate(paras):
        if i in keep:
            continue
        clear_para(p)

    # Insert body texts after each heading (reverse within group so order preserved with addnext)
    paras = list(cell.paragraphs)
    for hi in sorted(body_groups.keys()):
        texts = body_groups[hi]
        if not texts:
            continue
        # Find current paragraph object at hi
        paras = list(cell.paragraphs)
        head = paras[hi]
        # Use first cleared paragraph after heading if it exists and is empty; else clone
        insert_at = None
        for j in range(hi + 1, len(paras)):
            if j in heading_indices or j == 0:
                break
            insert_at = paras[j]
            break
        if insert_at is not None:
            set_para_keep_fmt(insert_at, texts[0])
            cursor = insert_at
            for t in texts[1:]:
                cursor = clone_para_after(cursor, t)
        else:
            cursor = head
            for t in texts:
                cursor = clone_para_after(cursor, t)


def fill_section_one(cell) -> None:
    """一、要求和内容 — keep headings 1/2/3, replace body."""
    # Structure after fill:
    # p0 title, clear format note, p2 "1.依据", bodies, "2.内容", bodies, "3.工作要求", bodies
    basis = [
        "随着大语言模型在政务、金融与企业内部等私有化场景部署，生成文本的来源追溯、责任认定与合规审计需求日益明确。"
        "事后分类器与全文检索在改写与跨域条件下可靠性下降；以 KGW 为代表的生成式统计水印可在采样阶段嵌入可检测偏置，"
        "且检测端可不依赖模型权重，但经典方案更侧重“是否检出”，对“对应哪一次业务种印 / 哪一个短标识”的信息化溯源支持有限。",
        "本课题依据工程仓库 AI-invisible-watermarking 的既有实现与文档，面向私有化 vLLM 推理环境，"
        "将可认证短帧（InfoSample）与知识库、FastAPI 验证台结合，形成可查询的业务溯源闭环，"
        "并提供保护规则写回以缓解改写式种印的字面损伤。定量检出率、通顺度及与对照算法的同条件对比列为拟开展实验，任务书阶段不预设具体数值。",
    ]
    content = [
        "（1）需求分析与总体架构：明确私有化场景下种印、溯源、信息化关联、审计、保真辅助与独立部署等需求；"
        "给出“vLLM 推理层 + FastAPI 服务层 + Web 表现层”分层设计与数据流。",
        "（2）信息化采样水印（InfoSample）：阐明 36 bit 帧结构（版本 + 16 bit 业务短 ID + 16 bit HMAC）、"
        "上下文哈希驱动的非连续词表二分写入、重复帧多数票解码及置信度定义；对接 MarkLLM 侧 logits processor 与验证台算法注册。",
        "（3）验证台系统设计与实现：登录会话、种印/溯源 API、算法注册表、SQLite 审计、JSON 知识库、"
        "txt/md/docx 编解码、保护规则（数字/成对符号/公式/英文专名/自定义专名）写回，以及 ./wm 或 systemd 部署路径。",
        "（4）测试与实验方案：整理单元测试已覆盖的帧往返、错误密钥失败、多数票与置信度等性质；"
        "规划端到端原件再溯源、轻度编辑鲁棒性、保护规则对比等实验，正式数字以实测日志为准。",
    ]
    work = [
        "查阅并核对文献锁表内已确认条目（如 KGW、MarkLLM、SynthID-Text 等），按学院格式整理主要参考资料；原文蕴含结论须人工勾选后方可作为强引用。",
        "在现有工程上完成/核对系统实现与文档，使关键主张可在 server/、MarkLLM/、docs/、tests/ 路径核验；不得编造未实现机制。",
        "按进度完成开题、正文撰写、图表与结果整理、排版与验引；实验未测项一律标注待实测，禁止用示范或模拟数据冒充实测。",
        "按学院要求提交任务书、开题报告、毕业论文（设计）正文及规定的过程材料；遵守学术诚信与保密要求。",
    ]

    paras = list(cell.paragraphs)
    # Clear format notes p1, p12
    clear_para(paras[1])
    clear_para(paras[12])

    # p2 heading 1 kept; replace p3,p4
    set_para_keep_fmt(paras[3], basis[0])
    set_para_keep_fmt(paras[4], basis[1])

    # p5 heading 2; p6,p7 -> first two content; insert rest after p7
    set_para_keep_fmt(paras[6], content[0])
    set_para_keep_fmt(paras[7], content[1])
    cursor = paras[7]
    for t in content[2:]:
        cursor = clone_para_after(cursor, t)

    # After insertions, re-fetch paragraphs to locate heading 3 and work bodies
    paras = list(cell.paragraphs)
    # Find "3.工作要求"
    h3 = None
    for i, p in enumerate(paras):
        if p.text.strip().startswith("3.") and "工作要求" in p.text:
            h3 = i
            break
    if h3 is None:
        raise RuntimeError("cannot find 3.工作要求")
    # Body slots after h3 until format-cleared empty or end: clear then fill
    # Template had p9,p10,p11 as body — after our inserts indices shifted.
    # Collect consecutive non-empty-looking slots after h3 that were original placeholders (now may still exist)
    body_idxs = []
    for j in range(h3 + 1, len(paras)):
        t = paras[j].text.strip()
        if t.startswith("【") or t.startswith("二、") or t.startswith("一、"):
            break
        # skip if somehow another numbered heading
        if t.startswith("1.") or t.startswith("2."):
            break
        body_idxs.append(j)

    if not body_idxs:
        cursor = paras[h3]
        for t in work:
            cursor = clone_para_after(cursor, t)
    else:
        set_para_keep_fmt(paras[body_idxs[0]], work[0])
        for bi in body_idxs[1:]:
            clear_para(paras[bi])
        cursor = paras[body_idxs[0]]
        for t in work[1:]:
            cursor = clone_para_after(cursor, t)


def fill_section_two(cell) -> None:
    paras = list(cell.paragraphs)
    clear_para(paras[1])  # format note
    clear_para(paras[10])  # border note

    # 1.图纸 — software diagrams
    set_para_keep_fmt(
        paras[3],
        "提交系统总体架构图、主要数据流/时序说明图（或等价图表）不少于 2 幅，纳入论文正文；"
        "图号、图题规范，分辨率满足学院印刷要求。本课题为软件系统设计，不要求传统工程蓝图。",
    )
    # 2.实物
    set_para_keep_fmt(
        paras[5],
        "提交可运行的文本水印验证系统（私有化 vLLM 挂载说明 + FastAPI 验证台 + Web 控制台）及相关配置/部署说明；"
        "源代码与文档以工程仓库及论文附件约定方式归档，不提交无关保密密钥明文。",
    )
    # 3.其它成果
    set_para_keep_fmt(
        paras[7],
        "（1）符合学院格式的毕业设计（论文）正文；（2）开题报告及过程材料；"
        "（3）测试方案与实验记录（未测项标注待实测；演示用模拟数据须保留模拟标记，不得冒充实测）；"
        "（4）文献锁表与主张清单维护记录。",
    )
    clear_para(paras[8])
    set_para_keep_fmt(paras[9], "")  # remove “若无此项内容”


def fill_progress(table) -> None:
    """Fill progress rows 1–6; clear ··· row note."""
    stages = [
        ("开题：选题依据与意义、国内外现状综述、研究方案；核对文献锁表与主张清单", "（待填）", "产出开题报告"),
        ("精读锁表关键文献；人工完成蕴含勾选；必要时扩锁表", "（待填）", ""),
        ("算法章与系统章撰写；按工程路径核对实现与文档", "（待填）", "正文草稿"),
        ("拟开展端到端与保护规则等实验；结果写入实验日志", "（待填）", "待实测→实测"),
        ("结果章、图表与讨论；清除未授权模拟表述；排版与验引抽检", "（待填）", ""),
        ("学院格式终校、人审定稿与材料归档", "（待填）", "定稿包"),
    ]
    # rows: R3..R7 are 1..5; R8 is ··· — reuse R8 as stage 6 then clear note
    for i, (content, dates, note) in enumerate(stages[:5]):
        ri = 3 + i
        cells = vcells(table, ri)
        set_cell_value(cells[0], str(i + 1))
        set_cell_value(cells[1], content)
        set_cell_value(cells[2], dates)
        set_cell_value(cells[3], note)

    # Row 8 (···) → stage 6
    cells = vcells(table, 8)
    set_cell_value(cells[0], "6")
    set_cell_value(cells[1], stages[5][0])
    set_cell_value(cells[2], stages[5][1])
    set_cell_value(cells[3], stages[5][2])


def fill_references(cell) -> None:
    """Replace sample refs with literature_lock entries only (no fabricated DOI)."""
    # 编号映射见 literature_lock.md「任务书编号映射」；与锁表同步，勿编造 DOI。
    refs = [
        "[1] Kirchenbauer J, et al. A Watermark for Large Language Models[C]//Proceedings of the 40th International Conference on Machine Learning (ICML). PMLR, 2023: 17061-17084. arXiv:2301.10226.（锁表 L1；多源确认）",
        "[2] Pan L, et al. MarkLLM: An Open-Source Toolkit for LLM Watermarking[C]//Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing: System Demonstrations. 2024: 61-71. DOI:10.18653/v1/2024.emnlp-demo.7；arXiv:2405.10051.（锁表 L3；多源确认）",
        "[3] Dathathri S, et al. Scalable watermarking for identifying large language model outputs[J]. Nature, 2024. DOI:10.1038/s41586-024-08025-4.（锁表 L4；多源确认）",
        "[4] vLLM Project. Easy, fast, and cheap LLM serving for everyone[EB/OL]. https://github.com/vllm-project/vllm.（锁表 L6；单源；工程依赖；正式引用须人特批；学术出处见[13]）",
        "[5] FastAPI Project. FastAPI documentation[EB/OL]. https://fastapi.tiangolo.com/.（锁表 L7；单源；工程依赖；正式引用须人特批）",
        "[6] AI-invisible-watermarking 工程文档. info-sampling / server-verify / protect-rules / vllm-standalone[EB/OL]. 路径见工程 docs/.（锁表 L8；系统章主证）",
        "[7] Kirchenbauer J, et al. On the Reliability of Watermarks for Large Language Models[C]//International Conference on Learning Representations (ICLR), 2024. arXiv:2306.04634.（锁表 L2；多源确认；旧稿误标 ICML，已更正；页码待 PDF 终校；蕴含未精读）",
        "[8] Zhao X, Ananth P, Li L, Wang Y-X. Provable Robust Watermarking for AI-Generated Text[C]//International Conference on Learning Representations (ICLR), 2024. arXiv:2306.17439；OpenReview:SsmT8aO45L.（锁表 L5；多源确认；页码待 PDF 终校；蕴含未精读）",
        "[9] Hou A, et al. SemStamp: A Semantic Watermark with Paraphrastic Robustness for Text Generation[C]//NAACL 2024. 2024: 4067-4082. DOI:10.18653/v1/2024.naacl-long.226；arXiv:2310.03991.（锁表 L9；多源确认；相关工作对照；蕴含未精读）",
        "[10] Fernandez P, Sander T, Elsahar H, et al. How Good is Post-Hoc Watermarking With Language Model Rephrasing?[C/OL]//PMLR v306. arXiv:2512.16904；https://proceedings.mlr.press/v306/fernandez26b.html.（锁表 L10；多源确认；事后改写种印对照；蕴含未精读）",
        "[11] Sander T, Chang H, Souček T, et al. TextSeal: A Localized LLM Watermark for Provenance & Distillation Protection[EB/OL]. arXiv:2605.12456；https://github.com/facebookresearch/textseal.（锁表 L11；多源确认；工程对照；蕴含未精读）",
        "[12] Kuditipudi R, Thickstun J, Hashimoto T, Liang P. Robust Distortion-free Watermarks for Language Models[J]. Transactions on Machine Learning Research, 2024. arXiv:2307.15593；OpenReview:FpaCL1MO2C.（锁表 L12；多源确认；无偏/EXP 对照；蕴含未精读）",
        "[13] Kwon W, et al. Efficient Memory Management for Large Language Model Serving with PagedAttention[C]//SOSP ’23. 2023: 611-626. DOI:10.1145/3600006.3613165；arXiv:2309.06180.（锁表 L13；多源确认；vLLM 学术出处；蕴含未精读）",
    ]
    note = (
        "说明：学院模板要求近五年文献比例较高、数量 10 篇及以上。"
        "上列与 literature_lock.md 任务书编号映射一致，不编造 DOI；"
        "多源确认≠蕴含支持，正文强引用前须人工读原文勾选。"
        "[4][5][6] 为单源工程材料，正式学术引用须人特批；系统服务层学术背景优先用[13]。"
    )

    paras = list(cell.paragraphs)
    # p0 title keep; replace p1.. with refs; clear rest of sample + notes
    for i in range(1, len(paras)):
        clear_para(paras[i])

    # Fill first N existing slots
    n_slots = len(paras) - 1
    cursor = paras[0]
    for i, ref in enumerate(refs):
        if i < n_slots:
            set_para_keep_fmt(paras[i + 1], ref)
            cursor = paras[i + 1]
        else:
            cursor = clone_para_after(cursor, ref)
    # If we used existing slots, cursor at last filled
    if len(refs) <= n_slots:
        cursor = paras[len(refs)]
    cursor = clone_para_after(cursor, note)
    # Clear remaining empty sample slots after note? leave blanks ok


def fill_section_five(cell) -> None:
    paras = list(cell.paragraphs)
    set_para_keep_fmt(
        paras[1],
        "按学院与指导教师要求提交：任务书（本表）、开题报告、中期检查（如有）、论文终稿及规定电子档；"
        "系统演示材料或部署说明按答辩安排提交。无额外另行约定成果时，以学院清单为准。",
    )
    clear_para(paras[2])  # 若无此项
    clear_para(paras[3])  # format note
    clear_para(paras[6])  # 红色文字提示
    # keep signature line paras[10]


def main() -> None:
    if not TEMPLATE.exists():
        raise SystemExit(f"missing template: {TEMPLATE}")
    shutil.copy2(TEMPLATE, OUT)
    d = Document(str(OUT))

    # Cover
    set_title_line(d.paragraphs[7], TITLE)
    set_cover_field(d.paragraphs[8], "专    业：", "（待填）")
    set_cover_field(d.paragraphs[9], "学    号：", "（待填）")
    set_cover_field(d.paragraphs[10], "学生姓名：", "（待填）")
    # 指导教师 / 职称 — put 待填 in blank runs
    # P12: after 指导教师： and after 职称：
    p12 = d.paragraphs[12]
    # run2 is spaces after 指导教师
    if len(p12.runs) >= 3:
        p12.runs[2].text = "（待填）"
    if len(p12.runs) >= 8:
        p12.runs[7].text = "（待填）"
    p13 = d.paragraphs[13]
    if len(p13.runs) >= 2:
        p13.runs[1].text = "（待填）"
    if len(p13.runs) >= 7:
        p13.runs[6].text = "（待填）"
    # 所在单位 keep template hint; add 待填 in a space run
    p14 = d.paragraphs[14]
    for r in p14.runs:
        if "外聘" in (r.text or ""):
            continue
        if r.text.strip() == "" and len(r.text) >= 2:
            r.text = "（待填）"
            break
    # date
    d.paragraphs[21].runs[0].text = "（待填）年（待填）月（待填）日"

    # Section 一
    fill_section_one(d.tables[0].rows[0].cells[0])

    # Section 二
    fill_section_two(vcells(d.tables[1], 0)[0])

    # Progress
    fill_progress(d.tables[1])

    # References (T1 R9)
    fill_references(vcells(d.tables[1], 9)[0])

    # Section 五
    fill_section_five(vcells(d.tables[2], 0)[0])

    # Section 六 keep signature only

    d.save(str(OUT))
    print(f"wrote {OUT}")


if __name__ == "__main__":
    main()
