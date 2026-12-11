# 子 WF · 工具对照（详表）

> 协议正文仍以 [`../WF0-九步总流程.md`](../WF0-九步总流程.md) 与 WF1–5 为准。  
> **全量单图（一张图看全，唯一主推荐）：** [`nine-steps-tools-wf.html`](nine-steps-tools-wf.html)（引导视图「只看子 WF」）  
> **子 WF 可开跑详表（入检·步骤·写入·验收·人闸）：** [`SUBWF_DETAIL.md`](SUBWF_DETAIL.md)  
> 旧「总览 + 详图」两套已合并进上图；[`subwf-tools-detail.html`](subwf-tools-detail.html) 仅可选保留作历史对照。  
> 本文件是**工具 / Skills / 人闸速查**；与详表、图互补，不另立第二套协议。

主路径：**BYO Agent + workflows/ + templates → paper_project**。`optional/` 与 Skills **均非必装**。

---

## 子工作流（WF1–5）速查

> 字段齐全版见 [`SUBWF_DETAIL.md`](SUBWF_DETAIL.md)。下表只保留挂载与路径一眼扫。

| ID | 解决什么 | 挂九步 | 输入（缺则停） | 产出 | 主推工具 | 可选 | 人闸门 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **WF4** | 多篇精读证据综合后再写段 | **步 2** | PDF/笔记可入库；空库则停 | `outputs/wf4_rag_synthesis/` | NotebookLM | PaperQA2（需 Key） | 无库外编造；无证据处不写 |
| **WF2** | 主张可核 + 会稿 related work | **步 3**；验引 **步 8** | 已核文献/锁表草稿 | `docs/claims.md`；`literature_lock.md`；`outputs/wf2_claim_checked/` | OpenAlex 多源；主张清单 | Writefull（仅语言） | **决策闸**批主张；**完整性闸**勾蕴含 |
| **WF1** | 开题/组会综述叙事 | **步 4**；润色见 **步 9** | `project_brief` + 锁表/种子 | `outputs/wf1_lit_review/` | NotebookLM；BYO Agent；OpenAlex | RR/CP；prompts | 仅锁表材料；结构参考≠证据 |
| **WF3** | 系统章 / 图表 / 结果诚实 / 排版 | **步 4–7** | 已批主张或仅协议；`experiment_log` | `outputs/wf3_systems/`；`experiments/logs/`；`latex/` | BYO Agent；log；Overleaf | MarkLLM（示范）；visualize | `[待实测]`；**禁编数** |
| **WF5** | 合并接近投稿的定稿包 | **步 9**；再跑步 **8** | WF2 已批 + WF3 可嵌 | `outputs/wf5_submission/` + `latex/` | Overleaf；多源存在性 | prompts | **完整性闸**；**决策闸**终审 |

单独调用：只要会稿骨架 → 只跑 WF2；整篇投稿建议至少覆盖步 3→6→8→9。

---

## 主推工具（一步一句话）

| 工具 | 用在哪一步 | 干什么 |
| --- | --- | --- |
| **arXiv** | 步 1（搜集）；WF1 找种子 | CS 预印本跟新、可点原文 |
| **OpenAlex**（可配 Crossref / S2 / ACL / PMLR） | 步 1 锁真；步 3/8；WF1/2/5 抽检 | **存在性**核查（优先多源；单源须人特批） |
| **NotebookLM** | 步 2；WF4 / WF1 入库精读 | 只问已上传 PDF/笔记；点回原文 |
| **BYO Agent**（Cursor / Claude Code / Codex 等） | 步 4 写正文；各 WF 起草 | 按清单扩写结构与可读性；不代批、不编数 |
| **文献锁表 / 主张清单模板** | 步 1/3/8；贯穿 | `literature_lock.md`、`claims.md` 槽位；可写边界 |
| **experiment_log** | 步 5–6；挂 WF3 | **人**填实测；未测保留 `[待实测]` |
| **Overleaf / XeLaTeX** | 步 7；WF3 / WF5 | 会议模板 + Bib；能编译的投稿源 |

---

## 可选工具（非必装）

| 工具 | 用在哪 | 边界 |
| --- | --- | --- |
| **PaperQA2**（`optional/paperqa2-probe/`） | 步 2 / WF4 本地 RAG | 需 API Key；无 Key 用 NotebookLM 等价 |
| **ResearchRabbit / Connected Papers / S2 快览 / Zotero** | 步 1 扩图·入库 | 扩出的文须入库后才能写细节 |
| **Writefull** | WF2/WF5 英文层 | **只改语言**；不当检索器、不当验引器 |
| **optional/agent-ui** | 浏览器对话台 | 可选执行器；IDE Agent 主路径不必装 |
| **MarkLLM** | 本仓示范课题工程 | **非**通用主路径；勿当你的实验结果 |
| **Scite 等** | 步 8 辅助 | 不可代替人工蕴含勾选 |

---

## Skills（可选 · 非必装）

> Agent Skill / 仓内 prompts 包；**不是** NotebookLM、OpenAlex 一类主推网站。  
> 全部按本机 Agent 生态选用；不装不影响九步主路径。图上见全量单图泳道 **E**（引导视图「Skills」）。

| Skill / 包 | 来源 | 挂九步 / WF | 一句话用途 | 边界 |
| --- | --- | --- | --- | --- |
| **optional/prompts** | 仓内 [`../../optional/prompts/`](../../optional/prompts/) | **步 4 / 9**；WF1 起草润色、WF5 定稿前 | 润色 / 去 AI 味 / 审稿人视角短入口 | 不替代 WF 验收与人工验引；不编数、不加库外文献 |
| **visualize** | 本机 Cursor skill（`~/.cursor/skills-cursor/visualize`） | **步 5**（讨论/草图）；非投稿 TikZ 主源 | 对话内表 / Mermaid / 小图，快速对齐结构 | 非必装；实测数字仍只来自日志 |
| **archify** | 本机 Cursor skill（`~/.cursor/skills/archify`） | **步 7** / 维护 `diagrams/` 文档图 | 出可导出的流程图 · explainer HTML | 非必装；协议正文仍以 WF0–5 为准 |

**未挂进主图（有意）：** `create-skill` / `canvas` / 微信中继 / 代码评审类 skill——与论文九步弱相关，勿硬塞。  
**可选灵感/对照（非 skill、非必装）：** 外部高星自动科研仓（如 AutoResearchClaw）可自行对照流程，**不要**当本仓依赖或必装。

---

## 人闸门速查

| 类型 | 卡点 | 谁过闸 |
| --- | --- | --- |
| **决策闸** | 步 3 主张批准；步 9 终审可投 | **人**（Agent 可起草，不可代批） |
| **完整性闸** | 步 8 存在性报告后 | **人**勾蕴含 / 证据对齐（多源确认 ≠ 蕴含） |
| **结果诚实** | 步 6 / WF3 | 人填日志；模型不得把 `[待实测]` 改成假数 |

---

## 本地打开

```bash
# 全量单图（一张图看全 · 唯一主推荐；引导视图可选「只看子 WF」）
xdg-open workflows/diagrams/nine-steps-tools-wf.html

# 简图（仅主路径）
xdg-open workflows/diagrams/nine-steps-cs-paper.html
```

子 WF 字段齐全扫读：[`SUBWF_DETAIL.md`](SUBWF_DETAIL.md)。  
PNG 预览（README 用）：[`../../docs/images/nine-steps-tools-wf.png`](../../docs/images/nine-steps-tools-wf.png)。
