# 论文写作工作流

本仓库是一套**可复用的论文写作工作流** 
中心在 [`workflows/`](workflows/)：九步总流程 + WF1–5。用**自己的** Cursor / Claude Code / Codex / 其它智能体，读协议即可开跑。

## 从这里开始（第一入口）

1. **总工作流** → [`workflows/WF0-九步总流程.md`](workflows/WF0-九步总流程.md)  
2. **九步流程图** → [`workflows/diagrams/nine-steps-cs-paper.html`](workflows/diagrams/nine-steps-cs-paper.html)  
3. **目录导航** → [`workflows/README.md`](workflows/README.md)

给智能体的薄入口：[`AGENTS.md`](AGENTS.md)（内容以 `workflows/` 为准）。  
可视化附录：[`AI论文工具总汇总.html`](AI论文工具总汇总.html)（导航用，细节链回 WF）。

### 九步总览（预览）

![计算机专业论文九步主路径总览](docs/images/nine-steps-overview.png)

交互版（可缩放 / 主题切换）：[`workflows/diagrams/nine-steps-cs-paper.html`](workflows/diagrams/nine-steps-cs-paper.html)

### 子工作流入口（WF1–WF5）

<a id="sub-wf"></a>

九步总览下的可单开入口；每条约四行说清「解决什么 / 输入 / 产出 / 验收」。细节以 `workflows/` 为准。

**[WF1 写正文](workflows/WF1_文献综述轻量库内.md)** · 九步 **4**（综述叙事）/ **9**（引言润色） · [展开](AI论文工具总汇总.html#wf1)  
解决：开题/组会综述，讲清领域（不强求会稿 English related work）。  
输入：已入库 PDF/笔记 → 产出：`paper_project/outputs/wf1_lit_review/`  
验收：仅用锁表材料；OpenAlex 抽检无假引。

**[WF2 定主张与大纲](workflows/WF2_主张可核会稿.md)** · 九步 **3**（主张·大纲）· 验引见 **8** · [展开](AI论文工具总汇总.html#wf2)  
解决：会议短文/严 related work——每条论断可回溯 DOI 或标 `[工程]`。  
输入：文献锁表 + 人批准的主张清单 → 产出：`paper_project/outputs/wf2_claim_checked/`  
验收：正文不越清单；存在性通过；关键句已人工蕴含。

**[WF3 图表与结果 / 系统章 / 排版](workflows/WF3_工程系统论文.md)** · 九步 **4–7** · [展开](AI论文工具总汇总.html#wf3)  
解决：系统/毕设实现章与仓库对齐；图表数字只来自实验日志。  
输入：实验计划（结果位 `[待实测]`）+ 工程材料 → 产出：`paper_project/outputs/wf3_systems/`（及 latex）  
验收：无编造数字；结果可回溯日志；系统主张可在代码/笔记核对。

**[WF4 精读与证据综合](workflows/WF4_检索增强精读.md)** · 九步 **2**（必要时先于 **3**）· [展开](AI论文工具总汇总.html#wf4)  
解决：多篇文献先问答定位原文，再落 related work / 对比段。  
输入：建好的 PDF/笔记库（NotebookLM 或 PaperQA2）→ 产出：`paper_project/outputs/wf4_rag_synthesis/`  
验收：段落可回链库内材料；无证据处不写。

**[WF5 定稿 / 修订投稿](workflows/WF5_端到端投稿合并.md)** · 九步 **9**（合并后再跑 **8**）· [展开](AI论文工具总汇总.html#wf5)  
解决：把可核主张 + 系统章合成接近投稿的合并稿。  
输入：WF2 锁引 + WF3 系统 +（可选）WF1 润色 → 产出：`wf5_submission/` + `paper_project/latex/`  
验收：无清单外文献/假数；存在性 + 人工蕴含完成；人终审可投。

### 子工作流入口列表（WF1–WF5）

- **[WF1 写正文](workflows/WF1_文献综述轻量库内.md)**（本页展开：[`#wf1`](AI论文工具总汇总.html#wf1)）；对应九步：主挂第 4 步写正文的综述叙事，并在第 9 步定稿时做引言润色。
- **[WF2 定主张与大纲](workflows/WF2_主张可核会稿.md)**（本页展开：[`#wf2`](AI论文工具总汇总.html#wf2)）；对应九步：主挂第 3 步定主张·落大纲，并在第 8 步做双层验引补强。
- **[WF3 图表与结果/系统章/排版](workflows/WF3_工程系统论文.md)**（本页展开：[`#wf3`](AI论文工具总汇总.html#wf3)）；对应九步：主挂第 4 步写正文的系统/实现章，并接到第 7 步排版；作图/表格纪律落在第 5/6 步。
- **[WF4 精读与证据综合](workflows/WF4_检索增强精读.md)**（本页展开：[`#wf4`](AI论文工具总汇总.html#wf4)）；对应九步：主挂第 2 步精读·跨篇证据综合（证据不够时再前移到第 3 步先跑本流程）。
- **[WF5 定稿/修订投稿](workflows/WF5_端到端投稿合并.md)**（本页展开：[`#wf5`](AI论文工具总汇总.html#wf5)）；对应九步：主挂第 9 步修订·合并·投稿，合并后必再跑第 8 步验存在性与蕴含。

## 一句话边界

**可行**：换 Agent → 填 `paper_project/` → 按 WF 产出草稿。  
**必须人做**：实验数字、引用**蕴含**、投稿终审。禁止编数 / 编文献；未测写 `[待实测]`。

![人机分工与全局禁区](docs/images/discipline-bans.svg)

## 最短复用（6 步）

1. Clone / 打开本仓，用你的 IDE Agent 打开工作区。  
2. 复制模板：
   ```bash
   cp templates/project_brief.md   paper_project/docs/
   cp templates/claims.md          paper_project/docs/
   cp templates/literature_lock.md paper_project/literature/
   cp templates/experiment_log.md  paper_project/experiments/logs/
   ```
3. **人**填写主题、主张边界、已核文献、实验计划。  
4. 让 Agent 先读 `AGENTS.md` + `workflows/WF0-九步总流程.md`，再执行你指定的子 WF。  
5. 产出写入 `paper_project/outputs/`（勿把示范/试跑当协议）。  
6. 投稿前：存在性抽检 + **人工蕴含**；可选 Overleaf 编译 `paper_project/latex/`。

![目录角色与课题槽位](docs/images/repo-slots.svg)

## 九步 ↔ 子 WF（速查）

![九步与子 WF 挂载关系](docs/images/nine-steps-wf-map.svg)

| 九步 | 子 WF |
| --- | --- |
| 1 搜集 | 种子 → 文献锁表 |
| 2 精读 | [WF4](workflows/WF4_检索增强精读.md) |
| 3 定主张 | [WF2](workflows/WF2_主张可核会稿.md) |
| 4 写正文 | [WF1](workflows/WF1_文献综述轻量库内.md) / WF2 / [WF3](workflows/WF3_工程系统论文.md) |
| 5–6 图表·结果 | 纪律挂 WF3 |
| 7 排版 | WF3 / [WF5](workflows/WF5_端到端投稿合并.md) |
| 8 验引 | 贯穿 |
| 9 定稿 | WF5 |

完整表、禁区、验收：只维护在 [`workflows/WF0-九步总流程.md`](workflows/WF0-九步总流程.md)。

## 如何优化本项目（以工作流为中心）

日常纠错、加步骤、改检查点 → **直接改** `workflows/WF0-*.md` 或 `workflows/WF1`–`WF5`。  

- **应改：** `workflows/`（唯一演进源 / source of truth）  
- **可薄同步：** `AGENTS.md`、本 README、总汇总 HTML——只改导航/链接，**不要**平行复制大段流程  
- **不应当协议改：** `outputs/`、`paper_project/outputs/`、`archive/`、试跑记录  
- **可选附件：** `optional/`（Agent UI、PaperQA 探针）——优化主路径时不必动  

详见 [`CONTRIBUTING.md`](CONTRIBUTING.md) 与 [`workflows/README.md`](workflows/README.md)#如何迭代。

## 仓库结构（主树）

| 路径 | 角色 |
| --- | --- |
| **`workflows/`** | **中心：总 WF、子 WF、流程图** |
| `templates/` → `paper_project/` | 课题槽位 |
| `AGENTS.md` | 给任意智能体的薄入口 |
| `docs/images/` | README 配图（九步预览 / 关系简图） |
| `AI论文工具总汇总.html` | 人用可视化导航（链回 WF） |
| `overleaf_infosample/` | LaTeX 结构样例（非课题事实） |
| `optional/` | 可选执行器 / RAG 探针（**非主路径**） |
| `archive/` | 旧页与示范稿（**不维护**） |
| `outputs/` | 空占位；试跑勿当协议 |

## 可选附件（非主路径）

需要浏览器对话台时见 [`optional/agent-ui/`](optional/agent-ui/)；需要本地 PaperQA 时见 [`optional/paperqa2-probe/`](optional/paperqa2-probe/) 与 [`SETUP.md`](SETUP.md)。  
**不要**把它们当成发布卖点；主路径始终是 BYO Agent + `workflows/`。

密钥：复制 `.env.example` → `.env`（已被 gitignore）。**勿提交 `.env`。**

## 安全

- `.env` / 密钥 / `config.local.json` / `.venv` / `.archify` 已忽略  
- 公开推送前确认工作区没有真实 Key、大体积 venv、个人试跑数据
