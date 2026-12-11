# WF1｜文献综述轻量库内

> 总流程：[WF0-九步总流程.md](WF0-九步总流程.md) · 挂九步：**步 4**（综述叙事），定稿润色见步 9。  
> 产出目录：`paper_project/outputs/wf1_lit_review/` · 优化本场景时**直接改本文件**。

## 何时用

计算机专业**开题报告、组会综述、领域摸底**：讲清楚「领域怎么回事」，不强求会稿 English related work。

## 输入检查

- `paper_project/docs/project_brief.md` 已填主题/关键词  
- 种子或锁表草稿可进入 `paper_project/literature/`（可与步 1 同步）  
- 缺简报或空槽 → 停；只复制模板，不编课题事实  

## 步骤顺序

1. **找种子**：用 **arXiv API/网页** 按关键词拉最新预印本（CS 覆盖好、可点原文）。
2. **扩图（可选）**：ResearchRabbit / Connected Papers 从 1–2 篇种子扩 related。
3. **入库精读**：把 PDF + 自己的笔记上传 **NotebookLM**（或仅用本地笔记库）；禁止空库聊天编文献。
4. **起草**：用你的编辑器 Agent 把库内综合扩成「摘要→背景→路线→小结」中文综述体。
5. **抽检**：用 **OpenAlex** 等对文中出现的公开文献做存在性抽检（优先多源；单源须人特批）。

## 写入路径

- 综述草稿 / 抽检记录 → `paper_project/outputs/wf1_lit_review/`
- 确认种子 → `paper_project/literature/literature_lock.md`（人为主）

## 写作纪律（跟写 ≠ 证据）

- 参考文可标「**结构参考**」（章节节奏/叙事骨架）；结构参考**不是**证据。
- 正文论断必须绑定锁表条目，或明确标 `[工程]`；无绑定则不写。
- **禁止**把跟写范本、他文摘要里的数字或结论写成己方结果或己方发现。
- 存在性抽检通过仍须人做蕴含；不得用流畅跟写冒充已核证。

## 为何这样组合

- arXiv 适合 CS 跟新；库内综合可溯源。
- Agent 负责结构与可读性；OpenAlex 等防止假 DOI。
- 不引入未入库文献细节，降低幻觉。

## 可选 Skill（非必装）

步 4 起草后可粘贴 [`../optional/prompts/`](../optional/prompts/)（润色 / 去 AI 味）；**不得**借此增文献或填数字。详见 [diagrams/SUBWF_TOOLS.md](diagrams/SUBWF_TOOLS.md#skills可选--非必装)。

## 验收

- [ ] 综述仅使用已入库 / 锁表材料  
- [ ] 存在性抽检无假引（优先多源；单源已人特批）  
- [ ] 未把结构参考写成己方证据或结果  
- [ ] 产出在 `paper_project/outputs/wf1_lit_review/`
