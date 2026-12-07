# WF4｜检索增强精读（RAG / 证据综合）

> 总流程：[WF0-九步总流程.md](WF0-九步总流程.md) · 挂九步：**步 2**（精读）。  
> 产出目录：`paper_project/outputs/wf4_rag_synthesis/` · 优化时**直接改本文件**。

## 目标场景
**多篇文献证据综合**：先问答、定位原文句，再落笔写「对比段 / 相关工作段落」。

## 步骤顺序

1. **建库**：将 PDF + 笔记放入 NotebookLM，或 `optional/paperqa2-probe/papers/`（自备材料）。
2. **本地可读性探针**（可选）：确认 PDF 可抽文本。
3. **有据问答**：NotebookLM / PaperQA2 `ask`；要求指出材料出处。
4. **落笔**：把有证据的要点写成 related work / 方法对比段；无证据处不写。
5. **回链**：保留「原文句 / 笔记段落」摘录，便于投稿前复核。

## 为何这样组合
- 库内 RAG / 限定综合比空库聊天幻觉少。
- 无 API Key 时 NotebookLM 与「库内限定综合」等价满足纪律。

## 验收
- 段落可回溯到库内材料；无证据处未写；产出在 `paper_project/outputs/wf4_rag_synthesis/`。
