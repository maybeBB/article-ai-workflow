# 文献锁表（Literature Lock）

> Related Work / 关键论断**只允许**引用本表中「存在性=多源确认」（或人特批的「单源」）且人已确认的条目。  
> **存在性 ≠ 蕴含**：多源确认只说明文献真实存在，不证明论断被原文支持。  
> 抽检日期：2026-12-08（Web/官方页存在性；**蕴含仍须人读原文**）  
> 扩写确认：2026-12-08（用户批准扩写锁表；补任务书 [9]…）

## 存在性图例

| 取值 | 含义 |
| --- | --- |
| `未查` | 尚未做存在性抽检 |
| `单源` | 仅一个库/官网命中；正文引用须**人特批** |
| `多源确认` | ≥2 个独立源复核（优先）；抽检默认目标 |
| `失败` | 查无或标识冲突，不得当已核引用 |

**确认库**示例：OpenAlex / Crossref / S2 / ACL Anthology / PMLR / 官方会议页 / DOI 解析页。

## 锁表

| # | 短名 | 题名 | 作者年 | DOI / arXiv | 存在性 | 确认库 | 本地 PDF/笔记 | 允许支撑的主张 ID | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| L1 | KGW | A Watermark for Large Language Models | Kirchenbauer et al., 2023 | arXiv:2301.10226；PMLR v202 p.17061–17084；https://proceedings.mlr.press/v202/kirchenbauer23a.html | 多源确认 | PMLR / arXiv | | C1 | ICML 2023；绿名单+δ 偏置+z 检验 |
| L2 | KGW-Rel | On the Reliability of Watermarks for Large Language Models | Kirchenbauer et al., 2024 | arXiv:2306.04634；ICLR 2024 正式页 https://proceedings.iclr.cc/paper_files/paper/2024/hash/d78e9e4316e1714fbb0f20be66f8044c-Abstract-Conference.html | 多源确认 | arXiv / ICLR proceedings | | （背景：鲁棒性/改写后可检性；慎用） | **更正**：正式 venue 为 **ICLR 2024**（旧稿误标 ICML）；页码以 PDF 终校为准 |
| L3 | MarkLLM | MarkLLM: An Open-Source Toolkit for LLM Watermarking | Pan et al., 2024 | DOI:10.18653/v1/2024.emnlp-demo.7；arXiv:2405.10051；https://aclanthology.org/2024.emnlp-demo.7/ | 多源确认 | ACL / Crossref / arXiv | 工程复刻 `MarkLLM/` | C2 | EMNLP 2024 System Demo pp.61–71 |
| L4 | SynthID | Scalable watermarking for identifying large language model outputs | Dathathri et al., 2024 | DOI:10.1038/s41586-024-08025-4 | 多源确认 | Crossref / 官方 DOI 页 | `docs/synthid.md` | C10 | Nature；相关工作对照 |
| L5 | Unigram | Provable Robust Watermarking for AI-Generated Text | Zhao, Ananth, Li, Wang, 2024 | arXiv:2306.17439；OpenReview:SsmT8aO45L；ICLR 2024 https://proceedings.iclr.cc/paper_files/paper/2024/hash/beae9ed5316bcc48e616754c06c11875-Abstract-Conference.html | 多源确认 | arXiv / ICLR proceedings / OpenReview id | | （背景：固定绿名单/可证明鲁棒；对照） | Unigram-Watermark；页码以 PDF 终校为准 |
| L6 | vLLM | Easy, fast, and cheap LLM serving for everyone | vLLM Project | https://github.com/vllm-project/vllm | 单源 | GitHub | `docs/vllm-*.md` | C3 | 工程依赖仓库；学术出处见 **L13**；作文档引用须人特批 |
| L7 | FastAPI | FastAPI documentation | FastAPI Project | https://fastapi.tiangolo.com/ | 单源 | 官方文档 | `server/app.py` | C6 | 同上 |
| L8 | 工程文档 | info-sampling / server-verify / protect-rules / vllm-standalone | 本仓库 | 路径见工程 `docs/` | 单源 | 工程材料 | 工程 `docs/` | C3–C8 | 系统章主证；非外部学术库 |
| L9 | SemStamp | SemStamp: A Semantic Watermark with Paraphrastic Robustness for Text Generation | Hou et al., 2024 | DOI:10.18653/v1/2024.naacl-long.226；arXiv:2310.03991；https://aclanthology.org/2024.naacl-long.226/ | 多源确认 | Crossref / ACL Anthology / arXiv | | （相关工作：句级语义抗改写；对照） | NAACL 2024 pp.4067–4082；**未精读，不作已蕴含主证** |
| L10 | PostHoc-Rephrase | How Good is Post-Hoc Watermarking With Language Model Rephrasing? | Fernandez et al., 2025/2026 | arXiv:2512.16904；PMLR https://proceedings.mlr.press/v306/fernandez26b.html；Meta 研究页 | 多源确认 | arXiv / PMLR / Meta Research | 工程对照 `docs/textseal-posthoc.md` | （相关工作：事后改写种印评测；对照 TextSeal 路径） | 作者含 Fernandez, Sander, Elsahar 等；代码指向 facebookresearch/textseal；**未精读** |
| L11 | TextSeal | TextSeal: A Localized LLM Watermark for Provenance & Distillation Protection | Sander, Chang, Souček, et al. / Fernandez 等, 2026 | arXiv:2605.12456；https://arxiv.org/abs/2605.12456；配套代码 https://github.com/facebookresearch/textseal | 多源确认 | arXiv / GitHub（官方仓） | 工程已融入验证台（算法 ID `TextSeal`） | （相关工作：localized / dual-key / provenance；对照，非 InfoSample 主路径） | 作者名单以 arXiv 摘要页为准；**未精读，不作已蕴含主证** |
| L12 | EXP/Distortion-free | Robust Distortion-free Watermarks for Language Models | Kuditipudi, Thickstun, Hashimoto, Liang, 2024 | arXiv:2307.15593；TMLR 2024；OpenReview:FpaCL1MO2C | 多源确认 | arXiv / OpenReview(TMLR) / 作者页 | | （相关工作：无偏/EXP 采样对照） | 工程清单「仅对照」；**未精读** |
| L13 | vLLM-SOSP | Efficient Memory Management for Large Language Model Serving with PagedAttention | Kwon et al., 2023 | DOI:10.1145/3600006.3613165；arXiv:2309.06180；SOSP ’23 pp.611–626 | 多源确认 | ACM DOI / arXiv | | C3（系统服务层背景） | 支撑「为何用 vLLM」的学术出处；与 L6 仓库并列 |

## 任务书编号映射（参考资料）

| 任务书 # | 锁表 # | 存在性 |
| --- | --- | --- |
| [1] | L1 KGW | 多源确认 |
| [2] | L3 MarkLLM | 多源确认 |
| [3] | L4 SynthID | 多源确认 |
| [4] | L6 vLLM 仓库 | 单源 |
| [5] | L7 FastAPI | 单源 |
| [6] | L8 工程文档 | 单源 |
| [7] | L2 KGW-Rel | 多源确认（本轮补检；venue 更正为 ICLR） |
| [8] | L5 Unigram | 多源确认（本轮补检） |
| [9] | L9 SemStamp | 多源确认 |
| [10] | L10 PostHoc-Rephrase | 多源确认 |
| [11] | L11 TextSeal | 多源确认 |
| [12] | L12 EXP/Distortion-free | 多源确认 |
| [13] | L13 vLLM-SOSP | 多源确认 |

## 抽检记录

- 工具与日期：WebSearch / WebFetch / Crossref / arXiv API / 官方会议页，2026-12-08
- 既有复核：PMLR Kirchenbauer23a；ACL Anthology MarkLLM；Nature DOI SynthID
- **本轮扩写抽检**：
  - L2：arXiv:2306.04634 + ICLR 2024 abstract/PDF 页（纠正旧稿「ICML 2024」误标）
  - L5：arXiv:2306.17439 + ICLR 2024 hash `beae9ed5…` + OpenReview id `SsmT8aO45L`
  - L9：Crossref DOI `10.18653/v1/2024.naacl-long.226`（页 4067–4082）+ ACL Anthology + arXiv:2310.03991
  - L10：arXiv:2512.16904（作者列表经 arXiv API）+ PMLR `fernandez26b` + Meta Research 页
  - L11：arXiv:2605.12456（作者列表经 arXiv API）+ 官方 GitHub `facebookresearch/textseal`
  - L12：arXiv:2307.15593（camera-ready 注 TMLR）+ OpenReview `FpaCL1MO2C` + 作者页
  - L13：ACM DOI `10.1145/3600006.3613165` + arXiv:2309.06180
- 命令或链接摘要：见上列 DOI/arXiv/会议 URL
- **未写入**：无法多源核验或主题偏离的候选；不编造页码/DOI
- **演示补记（2026-12-08 早先）**：全流程草稿跑通时复核曾记 L1/L3/L4 多源、L2/L5 未查；**本轮已覆盖 L2/L5 并新增 L9–L13**。

## 蕴含核查（人工，不可省略）

对准备写入正文的关键句，读摘要/原文后打勾。  
下表「Agent 建议」**不是**人已读原文终裁；勾选列保持空白，建议列标 `[待人确认]`。

| 主张/句子 | 文献 # | 原文是否支持（人勾） | Agent 建议（非终裁） | 核查人 | 日期 |
| --- | --- | --- | --- | --- | --- |
| C1：KGW 绿名单偏置 + 无模型权重检测 | L1 | □ 支持 □ 部分 □ 不支持 | 建议勾「支持」`[待人确认]` | （人未终裁） | |
| C2：MarkLLM 统一工具箱定位 | L3 | □ 支持 □ 部分 □ 不支持 | 建议勾「支持」`[待人确认]` | （人未终裁） | |
| C10：SynthID-Text 生产向可扩展水印 | L4 | □ 支持 □ 部分 □ 不支持 | 建议勾「支持」（作对照，不作本系统主路径）`[待人确认]` | （人未终裁） | |
| 相关工作：改写/释义后仍可检（背景） | L2 | □ 支持 □ 部分 □ 不支持 | 存在性已核；**未精读，勿写强数字**`[待人确认]` | （人未终裁） | |
| 相关工作：Unigram 固定绿名单鲁棒（背景） | L5 | □ 支持 □ 部分 □ 不支持 | 存在性已核；**未精读**`[待人确认]` | （人未终裁） | |
| 相关工作：语义级抗 paraphrase | L9 | □ 支持 □ 部分 □ 不支持 | 仅作对照定位`[待人确认]` | （人未终裁） | |
| 相关工作：事后改写种印可行性/权衡 | L10 | □ 支持 □ 部分 □ 不支持 | 与工程 TextSeal 事后路径对照`[待人确认]` | （人未终裁） | |
| 相关工作：TextSeal localized / provenance | L11 | □ 支持 □ 部分 □ 不支持 | 不作 InfoSample 主证`[待人确认]` | （人未终裁） | |
| 相关工作：distortion-free / EXP | L12 | □ 支持 □ 部分 □ 不支持 | 理论对照`[待人确认]` | （人未终裁） | |
| C3 背景：vLLM / PagedAttention 服务系统 | L13 | □ 支持 □ 部分 □ 不支持 | 支撑服务层选型叙述；系统细节仍以工程为准`[待人确认]` | （人未终裁） | |
