# 论文写作工作流

可复用的**计算机专业论文**写作协议。中心在 [`workflows/`](workflows/)：九步总流程 + WF1–5。  
自带 Cursor / Claude Code / Codex 等智能体，读协议即可开跑——**不是** Agent / UI 产品。

面向 CS / 工科算法 / 智能体课题：按搜集 → 精读 → 定主张 → 写稿 → 图表 → 排版 → 验引 → 投稿推进。细节与闸门以 `workflows/` 里的 Markdown 为准；本页是人用导航。

**日常最小栈：** `arXiv + OpenAlex → Zotero → NotebookLM → Cursor → Overleaf` → 投稿前 OpenAlex 存在性 + 人工蕴含；定稿走 **WF5**。

## 从这里开始

1. **总流程** → [`workflows/WF0-九步总流程.md`](workflows/WF0-九步总流程.md)（执行以此为准）  
2. **九步图** → [`workflows/diagrams/nine-steps-tools-wf.html`](workflows/diagrams/nine-steps-tools-wf.html)（**一张图看全**：九步 · 子 WF · 工具 · 人闸）· [`workflows/diagrams/nine-steps-cs-paper.html`](workflows/diagrams/nine-steps-cs-paper.html)（简图）· [`workflows/diagrams/SUBWF_DETAIL.md`](workflows/diagrams/SUBWF_DETAIL.md)（**子 WF 详表**）· [`workflows/diagrams/SUBWF_TOOLS.md`](workflows/diagrams/SUBWF_TOOLS.md)（工具·Skills 速查）  
3. **目录导航** → [`workflows/README.md`](workflows/README.md)

智能体薄入口：[`AGENTS.md`](AGENTS.md)。人用可视化附录：[`AI论文工具汇总.html`](AI论文工具汇总.html)（链回 WF，不另立协议）。陌生人冷启动勾选：[`workflows/COLD_START_CHECKLIST.md`](workflows/COLD_START_CHECKLIST.md)。

### 九步总览

![计算机专业论文九步主路径总览](docs/images/nine-steps-overview.png)

![九步 · 子 WF · 工具 · 人闸（全量单图）](docs/images/nine-steps-tools-wf.png)

## 最短复用（6 步）

用自己的 Cursor / Claude Code / 其它 Agent 打开本仓，按同一协议写**自己的**论文即可。协议可复用；实验数据与引用蕴含不能交给模型代劳。

1. Clone / 打开本仓，用你的 IDE Agent 打开工作区。  
2. 复制模板（**空白课题槽位**；若 `paper_project/` 为空，先复制再填写）：
   ```bash
   cp templates/project_brief.md   paper_project/docs/
   cp templates/claims.md          paper_project/docs/
   cp templates/literature_lock.md paper_project/literature/
   cp templates/experiment_log.md  paper_project/experiments/logs/
   ```
3. **人**填写主题、主张边界、已核文献、实验计划。  
4. 让 Agent 先读 `AGENTS.md` + `workflows/WF0-九步总流程.md`，再执行你指定的子 WF（或按九步推进）。  
5. 产出写入 `paper_project/outputs/`（勿把仓根示范 `outputs/`、`archive/` 试跑当新课题数据）。  
6. 投稿前：存在性抽检 + **人工蕴含**；可选 Overleaf 编译 `paper_project/latex/`。

![目录角色与课题槽位](docs/images/repo-slots.svg)

开场提示词见 [`AGENTS.md`](AGENTS.md) 第 4 节或 WF0 第 7 节。

## 一句话边界

**可行**：换 Agent → 填 `paper_project/` → 按 WF 产出草稿。  
**必须人做**：主张批准、实验数字、引用**蕴含**、投稿终审。禁止编造数字 / 假文献；未测写 `[待实测]`；空库聊天不当事实源。  
**存在性 ≠ 蕴含**：OpenAlex 等只能验「文献在不在」；论断是否被原文支撑必须人工回 PDF。

![人机分工与全局禁区](docs/images/discipline-bans.svg)

## 最小栈（CS 先记住这条链）

默认只保留这条短链；医学式 PRISMA 全家桶、空库「一键带参考文献成稿」不进栈。定稿优先 WF5；单流程时：会稿骨架用 WF2，系统文用 WF3，综述叙事用 WF1。

| 环节 | 主推 | 可选 / 备注 |
| --- | --- | --- |
| 发现 / 锁表 | arXiv、OpenAlex | S2 网页快览；ResearchRabbit 扩图 |
| 文献库（非 AI） | Zotero → BibTeX | 统一 PDF 与元数据 |
| 精读综合 | NotebookLM（只喂你的库） | PaperQA2（需 Key）；禁止空库聊天当事实源 |
| 主张 / 写稿 | 主张清单 + Cursor（WF2） | WF4 先证据；WF3 嵌系统章 |
| 作图（非 AI） | TikZ 示意；OriginLab 实测 | 勿用未实测数据画 ROC/柱状图 |
| 排版（非 AI） | Overleaf / XeLaTeX | Writefull 只做语言层 |
| 核查 | OpenAlex 存在性 + 人工蕴含 | 存在性 ≠ 蕴含；Scite 可辅助 |
| 定稿 | WF5 | 按缺口叠加 WF2 / WF3 / WF1 |

## 九步 ↔ 子 WF

![九步与子 WF 挂载关系](docs/images/nine-steps-wf-map.svg)

| 九步 | 写作动作 | 主推工具（用途） | 子 WF |
| --- | --- | --- | --- |
| 1 搜集 | 搜集 · 筛选 · 入库 | arXiv 跟新；OpenAlex 验真锁表 | 种子 → 文献锁表 |
| 2 精读 | 精读 · 跨篇证据综合 | NotebookLM 只问已入库 PDF | [WF4](workflows/WF4_检索增强精读.md) |
| 3 定主张 | 定主张 · 落大纲 | 人工主张清单 + Cursor（WF2） | [WF2](workflows/WF2_主张可核会稿.md) |
| 4 写正文 | 写正文各章 | Cursor 按清单+实验计划写 | [WF1](workflows/WF1_文献综述轻量库内.md) / WF2 / [WF3](workflows/WF3_工程系统论文.md) |
| 5–6 图表·结果 | 示意图 · 实测图 · 表格 | TikZ / OriginLab；数字只来自日志 | 纪律挂 WF3 |
| 7 排版 | 模板 · 排版成 PDF | Overleaf / XeLaTeX | WF3 / [WF5](workflows/WF5_端到端投稿合并.md) |
| 8 验引 | 验存在性 · 验蕴含 | OpenAlex + 人工回 PDF | 贯穿（存在性 ≠ 蕴含） |
| 9 定稿 | 修订 · 合并 · 投稿 | WF5 合并后再跑步 8 | WF5 |

完整表、禁区、验收：只维护在 [`workflows/WF0-九步总流程.md`](workflows/WF0-九步总流程.md)。

## 场景选型（按缺口选 WF）

| 场景 | 主入口 | 一句话 |
| --- | --- | --- |
| 硕博会稿（有实验） | 九步 + [WF5](workflows/WF5_端到端投稿合并.md) | 最小栈走完，合并 WF2/WF3/WF1 后再验引 |
| 会议短文 / Related Work | [WF2](workflows/WF2_主张可核会稿.md) | 主张清单锁边界；OpenAlex 抓假引；关键句人工蕴含 |
| 系统 / 毕设实现章 | [WF3](workflows/WF3_工程系统论文.md) | 实验计划先于正文；主张对齐仓库；无日志不写结果 |
| 开题 / 组会综述 | [WF1](workflows/WF1_文献综述轻量库内.md) | 库内综合 + Cursor 叙事；不追求会稿 English 骨架 |
| 多篇证据对比后再写 | [WF4](workflows/WF4_检索增强精读.md) | 有据问答 → 落笔；无证据处不写 |

按缺口组合即可，不要做成跨学科总门户。

## 子工作流（WF1–WF5）

可开跑详表（入检 · 关键步 · 写入 · 验收 · 人闸）：[`workflows/diagrams/SUBWF_DETAIL.md`](workflows/diagrams/SUBWF_DETAIL.md)。全量图引导视图「只看子 WF」见 [`workflows/diagrams/nine-steps-tools-wf.html`](workflows/diagrams/nine-steps-tools-wf.html)。

<a id="sub-wf"></a>

可单开；每条说清「解决什么 → 产出 → 验收」。细节以 `workflows/` 为准。HTML 展开说明见 [`AI论文工具汇总.html`](AI论文工具汇总.html)#workflows。

| ID | 主场景 | 主工具链 | 挂九步 |
| --- | --- | --- | --- |
| [WF1](workflows/WF1_文献综述轻量库内.md) | 开题 / 组会综述 | arXiv → NotebookLM/笔记 → Cursor → OpenAlex 抽检 | 步 4 · 步 9 |
| [WF2](workflows/WF2_主张可核会稿.md) | 会议 related work / 短文骨架 | OpenAlex 锁表 → 主张清单 → Cursor → 双层验引 | 步 3 · 验引见 8 |
| [WF3](workflows/WF3_工程系统论文.md) | 系统 / 毕设实现篇 | 实验计划 → 仓库对齐 → Cursor → Overleaf | 步 4–7 |
| [WF4](workflows/WF4_检索增强精读.md) | 多篇证据综合后再写段 | 建库 → PaperQA2/NotebookLM → 落笔 → 回链 | 步 2（必要时先于 3） |
| [WF5](workflows/WF5_端到端投稿合并.md) | 投稿定稿 | WF2+WF3+WF1 → Overleaf → 再验引 | 步 9 |

### [WF1 写正文](workflows/WF1_文献综述轻量库内.md) · 九步 4 / 9 · [展开](AI论文工具汇总.html#wf1)

![WF1 流程图](docs/images/wf1-flow.png)

开题/组会综述（讲清领域）→ `paper_project/outputs/wf1_lit_review/` → 仅用锁表；OpenAlex 抽检无假引。

### [WF2 定主张与大纲](workflows/WF2_主张可核会稿.md) · 九步 3 · 验引见 8 · [展开](AI论文工具汇总.html#wf2)

![WF2 流程图](docs/images/wf2-flow.png)

会稿/严 related work，论断可回溯 DOI 或标 `[工程]` → `paper_project/outputs/wf2_claim_checked/` → 不越清单；关键句人工蕴含。

### [WF3 图表与结果 / 系统章 / 排版](workflows/WF3_工程系统论文.md) · 九步 4–7 · [展开](AI论文工具汇总.html#wf3)

![WF3 流程图](docs/images/wf3-flow.png)

系统/毕设实现章与仓库对齐；数字只来自实验日志 → `paper_project/outputs/wf3_systems/` → 无编造；结果可回溯；未测 `[待实测]`。

### [WF4 精读与证据综合](workflows/WF4_检索增强精读.md) · 九步 2（必要时先于 3）· [展开](AI论文工具汇总.html#wf4)

![WF4 流程图](docs/images/wf4-flow.png)

多篇先问答定位原文，再落 related work / 对比段 → `paper_project/outputs/wf4_rag_synthesis/` → 段落可回链；无证据不写。

### [WF5 定稿 / 修订投稿](workflows/WF5_端到端投稿合并.md) · 九步 9（合并后再跑 8）· [展开](AI论文工具汇总.html#wf5)

![WF5 流程图](docs/images/wf5-flow.png)

WF2 主张 + WF3 系统（可选 WF1 润色）合成投稿包 → `wf5_submission/` + `paper_project/latex/` → 存在性 + 人工蕴含 + 人终审。

## 仓库结构

| 路径 | 角色 |
| --- | --- |
| **`workflows/`** | **中心：总 WF、子 WF、流程图** |
| `templates/` → `paper_project/` | 课题槽位（空白则先复制模板再填） |
| `AGENTS.md` | 给任意智能体的薄入口 |
| `docs/images/` | README 配图 |
| [`AI论文工具汇总.html`](AI论文工具汇总.html) | 人用可视化导航（链回 WF；附录入口） |
| `overleaf_infosample/` | LaTeX 结构样例（非课题事实） |
| `optional/` | 可选执行器 / RAG 探针（**非主路径**） |
| `archive/` | 旧页与示范稿（**不维护**）；含一次试跑快照供观摩 |
| `outputs/` | 空占位；试跑勿当协议 |
| `SHARING.md` | **分享给他人前**的自检与接收方说明 |
| `local/` | 本机私有（gitignore；学校 Word 等勿提交） |

## 分享给他人

见 [`SHARING.md`](SHARING.md)：推送前清空槽位私稿、勿带 `.env` / `local/` / `.tools/`；接收方按「最短复用」填 `paper_project/` 即可。  
观摩完整试跑效果（含模拟 PDF）：[`archive/demo-run-watermark-2026-12/`](archive/demo-run-watermark-2026-12/)——**不可当作新课题事实**。

## 如何优化本项目

日常纠错、加步骤、改检查点 → **直接改** `workflows/WF0-*.md` 或 `workflows/WF1`–`WF5`。

- **应改：** `workflows/`（唯一演进源）  
- **可薄同步：** `AGENTS.md`、本 README、汇总 HTML——只改导航/链接，**不要**平行复制大段流程  
- **不应当协议改：** `outputs/`、`paper_project/outputs/`、`archive/`、试跑记录  
- **可选附件：** `optional/`（Agent UI、PaperQA 探针）——优化主路径时不必动  

详见 [`CONTRIBUTING.md`](CONTRIBUTING.md) 与 [`workflows/README.md`](workflows/README.md)#如何迭代。

## 可选附件（非主路径）

需要浏览器对话台时见 [`optional/agent-ui/`](optional/agent-ui/)；需要本地 PaperQA 时见 [`optional/paperqa2-probe/`](optional/paperqa2-probe/) 与 [`SETUP.md`](SETUP.md)；短提示词入口见 [`optional/prompts/`](optional/prompts/)（非主路径）。  
纪律增量索引（多源验引 / 闸门 / 跟写≠证据 / 冷启动清单 / optional prompts 等）见 [`workflows/README.md`](workflows/README.md#discipline-index)；入口仍以 WF0 为准。  
主路径始终是：**BYO Agent + `workflows/` + `templates/` → `paper_project/`**。

密钥：复制 `.env.example` → `.env`（已被 gitignore）。**勿提交 `.env`。**

### 附录 · CS 工具速查

只保留会稿主路径会碰到的工具；完整交互版见 [`AI论文工具汇总.html`](AI论文工具汇总.html)#tools。

| 类别 | 工具 | CS 用途 |
| --- | --- | --- |
| 发现 | arXiv · OpenAlex · Semantic Scholar | 预印本跟新、验真锁表、TLDR 快览 |
| 精读 RAG | NotebookLM · PaperQA2 | 只问已入库 PDF；跨篇对比 |
| 写稿 | Cursor + WF1–5 | 与仓库同屏；按主张清单写 |
| 验引 | OpenAlex · Scite · DBLP | 存在性 + 辅助语境；蕴含仍靠人 |
| 排版 | Overleaf / XeLaTeX · Writefull | 会议模板；语言层润色 |
| 管理 | Zotero | PDF + BibTeX（非 AI） |

## 安全

- `.env` / 密钥 / `config.local.json` / `.venv` / `.archify` / `.tools/` / `local/` 已忽略  
- 公开推送前确认工作区没有真实 Key、大体积 venv、学校私有 Word、个人试跑数据（步骤见 [`SHARING.md`](SHARING.md)）
