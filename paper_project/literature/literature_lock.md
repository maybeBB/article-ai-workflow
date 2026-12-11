# 文献锁表（Literature Lock）

> 规则：Related Work / 关键论断**只允许**引用本表中「存在性=多源确认」（或人特批的「单源」）且人已确认的条目。  
> **存在性 ≠ 蕴含**。页码/会议析出细节无把握不编；终校用正式 PDF。

## 存在性图例

| 取值 | 含义 |
| --- | --- |
| `未查` | 尚未做存在性抽检 |
| `单源` | 仅一个库/官网命中；正文引用须**人特批** |
| `多源确认` | ≥2 个独立源复核（优先）；抽检默认目标 |
| `失败` | 查无或标识冲突，不得当已核引用 |

## 锁表

| # | 短名 | 题名 | 作者年 | DOI / arXiv | 存在性 | 确认库 | 本地 PDF/笔记 | 允许支撑的主张 ID | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| L1 | KGW | A Watermark for Large Language Models | Kirchenbauer et al., 2023 | arXiv:2301.10226；OpenAlex W4318149317 | 多源确认 | arXiv API + OpenAlex | 可选 `optional/paperqa2-probe/papers/` | C7 | 存在性检测基线；ICML 页码终校用正式稿 |
| L2 | MarkLLM | MarkLLM: An Open-Source Toolkit for LLM Watermarking | Pan et al., 2024 | arXiv:2405.10051；OpenAlex W4397028354 | 多源确认 | arXiv + OpenAlex | 工程 `MarkLLM/README.md` | C8 | 工具箱；EMNLP demo 页码终校 |
| L3 | SynthID-Text | Scalable watermarking for identifying large language model outputs | Dathathri et al., 2024 | DOI:10.1038/s41586-024-08025-4 | 多源确认 | Crossref + Nature DOI | — | C7（相关工作） | 工业级文本水印对照；作者全名终校 Nature 页 |
| L4 | SemStamp | SemStamp: A Semantic Watermark with Paraphrastic Robustness for Text Generation | Hou et al., 2023/2024 | arXiv:2310.03991；OpenAlex 含 NAACL DOI | 多源确认 | arXiv + OpenAlex | — | 相关工作（抗改写） | 仅对照，未挂验证台主路径 |
| L5 | TrustMark | TrustMark: Universal Watermarking for Arbitrary Resolution Images | Bui et al., 2023 | arXiv:2311.18297；OpenAlex W4389261001 | 多源确认 | arXiv + OpenAlex | `docs/trustmark-image.md` | 相关工作（图像支线） | 正文一笔带过即可；非文本主贡献 |
| L6 | PostHoc-WM | How Good is Post-Hoc Watermarking With Language Model Rephrasing? | Fernandez et al., 2025 | arXiv:2512.16904；OpenAlex W4417531534 | 多源确认 | arXiv + OpenAlex | `docs/textseal-posthoc.md` | 相关工作（事后改写） | 与 InfoSample 路线对照；勿编页码 |
| L7 | vLLM | vLLM: Easy, fast, and cheap LLM serving | vLLM Project | https://github.com/vllm-project/vllm | 单源 | GitHub 官方仓 | 兄弟仓 `vllm/` | C1 | **人特批软件引用**（演示稿）；无 DOI |
| L8 | FastAPI | FastAPI documentation | FastAPI Project | https://fastapi.tiangolo.com/ | 单源 | 官方文档站 | — | C1/C6 | **人特批软件引用**（演示稿） |

**未收录（本轮）：** TextSeal 主论文 arXiv:2605.12456（虽 OpenAlex/arXiv 有条目，作者列表未终校，正文不写细节）；Unigram 等未再抽检条目。

## 抽检记录

- 工具与日期：curl arXiv export API / OpenAlex `/works` / Crossref `/works/{doi}`；2026-12-11
- 哪库发现 / 哪库复核：arXiv 发现 → OpenAlex 复核；SynthID：Crossref DOI 复核
- 命令或链接：见上表 DOI/arXiv；**无需登录**（公开 API）
- 结果文件（可选）：未单独落 JSON；本文件即记录

## 蕴含核查（人工，不可省略）

| 主张/句子 | 文献 # | 原文是否支持 | 核查人 | 日期 |
| --- | --- | --- | --- | --- |
| KGW 绿名单 + z 检验可无模型权重检测 | L1 | □ 支持 □ 部分 □ 不支持 · Agent 建议「支持」`[待人确认]` | | |
| MarkLLM 为开源多算法工具箱 | L2 | □ 支持 □ 部分 □ 不支持 · Agent 建议「支持」`[待人确认]` | | |
| SynthID-Text 面向可扩展检测与质量权衡 | L3 | □ 支持 □ 部分 □ 不支持 · Agent 建议「部分/支持」`[待人确认]` | | |
