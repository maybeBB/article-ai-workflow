# WF1｜文献综述轻量库内

> 总流程：[WF0-九步总流程.md](WF0-九步总流程.md) · 挂九步：**步 4**（综述叙事），定稿润色见步 9。  
> 产出目录：`paper_project/outputs/wf1_lit_review/` · 优化本场景时**直接改本文件**。

## 目标场景
计算机专业**开题报告、组会综述、领域摸底**：讲清楚「领域怎么回事」，不强求会稿 English related work。

## 步骤顺序

1. **找种子**：用 **arXiv API/网页** 按关键词拉最新预印本（CS 覆盖好、可点原文）。
2. **扩图（可选）**：ResearchRabbit / Connected Papers 从 1–2 篇种子扩 related。
3. **入库精读**：把 PDF + 自己的笔记上传 **NotebookLM**（或仅用本地笔记库）；禁止空库聊天编文献。
4. **起草**：用你的编辑器 Agent 把库内综合扩成「摘要→背景→路线→小结」中文综述体。
5. **抽检**：用 **OpenAlex** 对文中出现的公开文献做存在性抽检。

## 为何这样组合
- arXiv 适合 CS 跟新；库内综合可溯源。
- Agent 负责结构与可读性；OpenAlex 防止假 DOI。
- 不引入未入库文献细节，降低幻觉。

## 验收
- 综述仅使用已入库 / 锁表材料；OpenAlex 抽检无假引；产出在 `paper_project/outputs/wf1_lit_review/`。
