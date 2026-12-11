# WF5｜端到端投稿合并

> 总流程：[WF0-九步总流程.md](WF0-九步总流程.md) · 挂九步：**步 9**（定稿），合并后必再跑步 8。  
> 产出目录：`paper_project/outputs/wf5_submission/` + `paper_project/latex/` · 优化时**直接改本文件**。

## 何时用

把「可核主张 + 工程系统」合成**接近投稿**的合并稿，再验引与排版。

## 输入检查

- WF2 主张清单已**人批准**（决策闸 · 步 3 已过）  
- WF3 系统章 / 评测协议可嵌入；冲突以工程材料为准  
- 实验数字仅来自人填日志；未测保留 `[待实测]`  
- 缺批准主张或关键材料 → 停，不硬合并「已证」表述  

## 步骤顺序

1. 用 **WF2** 固定 Abstract、贡献句、已核 references。
2. 嵌 **WF3** 的架构 / 实现 / 评测协议表（冲突以工程材料为准）。
3. 用 **WF1** 的可读叙事润色引言（仍不出库外文献）。
4. 导出 **Overleaf** → `paper_project/latex/`（结构可参考 `overleaf_infosample/`）。
5. 投稿前验引（与 WF0/WF2 一致）：存在性**优先多源**（OpenAlex / Crossref / S2 等）；**单源须人特批**；再关键句人工蕴含（完整性闸 · 步 8）。语言润色工具只改语言。
6. **人终审**是否可投（决策闸 · 步 9）。

## 写入路径

- 合并稿 / 验引报告 → `paper_project/outputs/wf5_submission/`  
- LaTeX 投稿包 → `paper_project/latex/`  

## 为何这样组合

- 先锁引用与贡献，再嵌系统细节，最后润色故事。  
- 验引纪律与 WF2 / WF0 步 8 同一套：多源优先、单源特批、存在性 ≠ 蕴含。

## 可选 Skill（非必装）

定稿前可用 [`../optional/prompts/`](../optional/prompts/) 做语言层润色或「审稿人视角」问题清单；**只改可读性 / 只提问**，不代勾蕴含、不改实测数字。可选对照见 [diagrams/SUBWF_TOOLS.md](diagrams/SUBWF_TOOLS.md#skills可选--非必装)。

## 验收

- [ ] 合并稿不引入清单外文献或假数；`[待实测]` 未被改成假数  
- [ ] 存在性优先多源；单源已人特批；关键句人工蕴含已勾（完整性闸）  
- [ ] **主张–证据错配（人工勾选）**：对照 `claims.md`「证据对齐」列——人确认无 `OVERSTATED` / `NOT_SUPPORTED` 未处理项；`[待实测]` 不得标 `ALIGNED`；Agent 提议不可代替人终裁  
- [ ] **人终审**可投（决策闸 · 步 9）  
- [ ] 产出在 `paper_project/outputs/wf5_submission/` + `paper_project/latex/`
