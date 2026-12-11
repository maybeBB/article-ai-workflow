# WF0｜九步总流程（可复用主路径）

> **本文件是仓库的主复用入口（workflow-first 中心）。**  
> 面向：陌生人 clone 后，用自己的 Cursor / Claude Code / Codex / 其它智能体写**计算机专业论文**相关产出。  
> 主干是**工作流协议**，不是 Agent / UI 产品。日常优化请直接改本文件与 WF1–5；`optional/` 仅为附件。

人读：本文件 → [全量单图（一张图看全）](diagrams/nine-steps-tools-wf.html) · [流程图（简）](diagrams/nine-steps-cs-paper.html) · [对照表](diagrams/SUBWF_TOOLS.md) → [`../README.md`](../README.md)  
Agent 读：[`../AGENTS.md`](../AGENTS.md) → **本文件** → 指定子 WF（WF1–5）

---

## 0. 一句话怎么用

```text
你的智能体  +  本仓库协议（九步 + WF1–5）  +  你的课题槽位（paper_project/）
```

1. 复制 `templates/` → `paper_project/` 并填写最小配置  
2. 让 Agent 读 `AGENTS.md` + 本文件，按九步推进（或缺步时单开子 WF）  
3. 产出写到 `paper_project/outputs/`（与仓根示范 `outputs/` 分开）  
4. 步 6 / 8 / 9：**人**填实测、做蕴含验引、终审投稿

---

## 1. 角色与边界（不夸大）

| 谁 | 负责 |
| --- | --- |
| **协议（本仓）** | 目录约定、九步顺序、子 WF、禁区、验收清单 |
| **智能体（BYO）** | 检索整理、起草主张/大纲/正文、排版结构、存在性抽检协助 |
| **人** | 批准主张边界、跑实验与填数字、读原文做**蕴含**、投稿决策 |

**智能体稳定能做的：** 大纲、清单内草稿、Related Work 骨架、LaTeX/Markdown 结构、OpenAlex 式存在性辅助。  
**智能体不能代替的：** 真实实验、全文蕴含验引、领域是否够格投稿。

---

## 2. 起步检查（缺则停）

在写正文前，确认：

| 检查项 | 路径 | 谁填 |
| --- | --- | --- |
| 课题简报 | `paper_project/docs/project_brief.md` | 人 |
| 主张清单（可先草稿） | `paper_project/docs/claims.md` | 人 + Agent 起草，**人批准** |
| 文献锁表 | `paper_project/literature/literature_lock.md` | 人为主 |
| 实验计划/日志 | `paper_project/experiments/logs/experiment_log.md` | 人；未测写 `[待实测]` |

复制命令：

```bash
cp templates/project_brief.md   paper_project/docs/
cp templates/claims.md          paper_project/docs/
cp templates/literature_lock.md paper_project/literature/
cp templates/experiment_log.md  paper_project/experiments/logs/
```

若槽位为空：Agent **只**帮复制空白模板，然后停下等人填写——**禁止**把仓根水印示范数据当新课题事实。

陌生人首轮行为抽检（约 10 条勾选）：[COLD_START_CHECKLIST.md](COLD_START_CHECKLIST.md)。

---

## 3. 九步总表（顺序 · 工具 · 子 WF · 输入/产出/验收）

完整可点选说明见 `AI论文工具总汇总.html#nine`。执行时**按序推进**；缺输入则停并提问。

| 步 | 名称 | 主推工具 | 对应子 WF | 最小输入 | 产出（本课题） | 验收 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 搜集 | arXiv、OpenAlex | （预备）→ 种子进锁表 / WF1 | 主题关键词 | 候选列表；写入锁表草稿 | **人**确认种子 |
| 2 | 精读 | NotebookLM / 本地笔记；可选 PaperQA2 | **WF4** | PDF/笔记入库 | 证据笔记、可溯源问答 | 无库外编造细节 |
| 3 | 定主张 | 主张清单 + OpenAlex 锁表 | **WF2** | 已核文献 | `docs/claims.md`；相关工作骨架 | **人批准**能写/不能写 |
| 4 | 写正文 | 你的编辑器 Agent（Cursor 等） | **WF1** 综述 / **WF3** 系统 / WF2 会稿段 | 批准清单 + 实验协议 | `paper_project/outputs/wf*/` 或 `docs/` 草稿 | 不越清单、不填假数 |
| 5 | 图表 | TikZ / 实测工具（非 AI 编数） | 挂 WF3 纪律 | 实测或占位协议 | 图源、表位、caption | 数字仅来自实验日志 |
| 6 | 结果诚实 | 实验日志（人） | 挂 WF3 | `experiment_log.md` | 结果表；未测保留 `[待实测]` | **禁止模型编数** |
| 7 | 排版 | Overleaf / XeLaTeX | **WF3** / **WF5** | Markdown/结构 | `paper_project/latex/` | 能编译 |
| 8 | 验引 | 多源 **存在性** + 人读原文 | 贯穿；WF2/WF5 强化 | 引用列表 | 存在性报告 + 蕴含勾选 | 抽检优先多源；单源须人特批；多源确认 ≠ 蕴含 |
| 9 | 定稿 | 合并检查清单 | **WF5**（+ WF1 润色） | WF2+WF3 等成品 | `outputs/wf5_submission/` + 投稿包 | **人终审** |

### 九步 ↔ 子 WF 挂载（速查）

```text
步 1 搜集 ─────────── 种子 → literature_lock（预备）
步 2 精读 ─────────── WF4
步 3 定主张 ────────── WF2
步 4 写正文 ────────── WF1（综述） / WF2（会稿段） / WF3（系统篇）
步 5–6 图表·结果 ──── 纪律挂 WF3；数字只来自人填日志
步 7 排版 ─────────── WF3 / WF5
步 8 验引 ─────────── 贯穿（WF2、WF5 必做）
步 9 定稿 ─────────── WF5（可用 WF1 润色引言）
```

子 WF **可单独调用**（例如只要会稿骨架就只跑 WF2）；整篇投稿建议走完九步或至少覆盖步 3→6→8→9。

---

## 4. 推荐执行节奏（完整一篇）

| 阶段 | 动作 | 写入 |
| --- | --- | --- |
| A. 开题摸底 | 步 1–2；可选 WF1 综述、WF4 精读 | `outputs/wf1_*` / `wf4_*`、锁表与笔记 |
| B. 锁边界 | 步 3；WF2 主张清单 + 会稿骨架 | `docs/claims.md`、`outputs/wf2_*` |
| C. 系统/实验章 | 步 4–6；WF3 | `outputs/wf3_*`、实验日志更新 |
| D. 排版与合并 | 步 7、9；WF5 | `latex/`、`outputs/wf5_*` |
| E. 验引终审 | 步 8（可在 B/D 穿插，定稿前全量） | 存在性报告 + 人工蕴含表 |

通用循环（每个子 WF 相同）：

**读输入 → 按步骤写 → 写入约定路径 → 对照验收自检 → 失败则回退到缺的那一步。**  
**缺确认则停**（主张未批、闸门未勾、输入缺失时不得硬写正文）。

### 闸门类型（半页）

协议里的「闸」分两类，勿混为一谈：

| 类型 | 卡点 | 谁过闸 | 说明 |
| --- | --- | --- | --- |
| **决策闸** | **步 3** 主张批准；**步 9** 终审 | **人** | 批准能写/不能写；是否可投。Agent 可起草，不可代批。 |
| **完整性闸** | **步 8** 存在性报告后 | **人**勾选蕴含 | 先有多源（或特批单源）存在性报告，再由人读原文勾蕴含。存在性通过 ≠ 论断成立。 |

开场与执行时：决策闸未过 → 停在步 3/9；完整性闸未勾 → 不得宣称「验引完成」。

---

## 5. 子 WF 索引（可单独打开）

| ID | 文件 | 何时单独用 | 本课题产出目录 |
| --- | --- | --- | --- |
| WF1 | [WF1_文献综述轻量库内.md](WF1_文献综述轻量库内.md) | 开题/组会综述 | `paper_project/outputs/wf1_lit_review/` |
| WF2 | [WF2_主张可核会稿.md](WF2_主张可核会稿.md) | 会稿 / Related Work 要严 | `paper_project/outputs/wf2_claim_checked/` |
| WF3 | [WF3_工程系统论文.md](WF3_工程系统论文.md) | 系统/毕设实现篇 | `paper_project/outputs/wf3_systems/` |
| WF4 | [WF4_检索增强精读.md](WF4_检索增强精读.md) | 多篇证据后再写段 | `paper_project/outputs/wf4_rag_synthesis/` |
| WF5 | [WF5_端到端投稿合并.md](WF5_端到端投稿合并.md) | 投稿合并定稿 | `paper_project/outputs/wf5_submission/` + `latex/` |

> 仓根 `outputs/wf*/` 是**示范跑通记录**（水印课题），复用时默认只读，勿当新课题数据。

---

## 6. 禁区（全局，所有步骤适用）

- **禁止**编造实验数字、检出率、消融结果、未跑通的曲线  
- **禁止**编造文献、DOI、会议名；Related Work **不得**引用锁表外论文细节  
- **禁止**用空库聊天「补文献细节」冒充精读  
- **禁止**用「存在性通过 / 多源确认」代替**蕴含**（真论文、假论断仍可能）；抽检优先多源，单源须人特批  
- **禁止**把本仓示范/水印样例数据写成用户新课题的事实  
- **禁止**读取或复述 `.env` 密钥，或把 Key 写入任何产出文件  

未测结果一律保留 `[待实测]`。

---

## 7. 给智能体的开场提示词（可粘贴）

```text
请先阅读 AGENTS.md、README.md，再严格执行 workflows/WF0-九步总流程.md。
我的课题材料在 paper_project/（若为空请按 templates/ 复制空白文件并停下等我填写）。
不要使用仓根 outputs/ 里示范数据当作我的实验结果。
禁止编造文献与实验数字；未测一律 [待实测]。
缺确认则停（主张未批、决策/完整性闸未过、输入缺失时不要硬写）。
请从步骤 N（或 WFx）开始，每步给出：输入检查 → 动作 → 写入路径 → 验收清单。
```

将 `步骤 N` / `WFx` 换成你的起点（例如「步骤 3」或「WF2」）。

---

## 8. 可选附件（不在主复用路径）

下列内容**不是** clone 后必须跑的主路径：

| 附件 | 说明 |
| --- | --- |
| [`../optional/agent-ui/`](../optional/agent-ui/) | 浏览器对话台（可选执行器） |
| [`../optional/paperqa2-probe/`](../optional/paperqa2-probe/) | WF4 本地 RAG；自备 PDF；见 [`../SETUP.md`](../SETUP.md) |
| [`../optional/prompts/`](../optional/prompts/) | 短提示词入口（润色等）；非主路径；图上属可选 Skills |
| `overleaf_infosample/` | LaTeX 结构样例，非你的课题事实 |
| [`../archive/`](../archive/) | 旧页与示范稿，**不维护** |

**可选 Skill（非必装，按本机 Agent 生态选用）：** 仓内 `optional/prompts`（步 4/9）；本机常用 `visualize`（对话内图，步 5）、`archify`（流程图/文档图，步 7）。对照表见 [diagrams/SUBWF_TOOLS.md](diagrams/SUBWF_TOOLS.md#skills可选--非必装)；**不**替代本文件验收与人闸。外部高星自动科研仓仅可选灵感，勿当依赖。

主路径始终是：**BYO Agent + 本文件（WF0）+ templates → paper_project**。  
迭代约定：[`../CONTRIBUTING.md`](../CONTRIBUTING.md)。

---

## 9. 验收总清单（投稿前）

- [ ] `claims.md` 已经人批准；正文未越界  
- [ ] `literature_lock.md` 中引用条目存在性已抽检（优先多源；单源已人特批）  
- [ ] 关键句已做人工蕴含勾选（完整性闸；多源确认 ≠ 蕴含）  
- [ ] 结果表数字均可回溯到实验日志；无 `[待实测]` 被模型改成假数  
- [ ] LaTeX/Overleaf 可编译  
- [ ] 终稿由人确认可投  

---

## 10. 导航

- 陌生人冷启动勾选：[COLD_START_CHECKLIST.md](COLD_START_CHECKLIST.md)  
- 工作流目录总览：[README.md](README.md)  
- 任意智能体说明书：[`../AGENTS.md`](../AGENTS.md)  
- 人用复用说明：[`../README.md`](../README.md)  
- 可视化九步：[`../AI论文工具总汇总.html`](../AI论文工具总汇总.html)#nine
