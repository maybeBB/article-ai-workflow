# WF5 合并说明（轻量 · 不可投）

> 日期：2026-12-08  
> 协议：`workflows/WF5_端到端投稿合并.md`  
> **结论：全流程草稿 + 模拟数；待实测替换 + 人终审。不要当作已可投稿。**

## 合并来源

| 来源 | 路径 | 并入方式 |
| --- | --- | --- |
| WF3 系统正文 | `../wf3_systems/manuscript.md` | 复制为 `manuscript_merged.md`（本轮同源） |
| 主张清单 | `../../docs/claims.md` | 贡献边界以批准表为准；C9 仅模拟 |
| 文献锁表 | `../../literature/literature_lock.md` | 参考文献仅锁表条目 |
| 实验日志 | `../../experiments/logs/experiment_log.md` | 第 6 章数字回溯此处 `[模拟]` |
| LaTeX 骨架 | `../../latex/` | 结构参考 `overleaf_infosample/`；正文仍以 Markdown 为准 |

## 本轮已做

1. 产出本合并说明与 `manuscript_merged.md`。  
2. 同步模拟数标注纪律（`[模拟]` / 「模拟演示」）。  
3. 拷贝 Overleaf 结构到 `paper_project/latex/`，并写 `latex/README.md`。  

## 闸门状态

| 闸 | 状态 |
| --- | --- |
| 步 3 主张批准 | ✅ C1–C8、C10 |
| 步 6 结果诚实 | 仅模拟闭环；**实测未过** |
| 步 8 蕴含 | **未过**（Agent 建议 ≠ 人勾） |
| 步 9 人终审可投 | **未过** |

## 投稿前必做（人）

1. 实测替换 E1–E5 全部 `[模拟]`，回填原始日志路径。  
2. 读 L1/L3/L4 原文勾蕴含；终裁 claims 证据对齐。  
3. 填写封面真实信息；按学院模板排版终校。  
4. 再决定是否过步 9——**当前明确：不可投**。

## 文件清单

| 文件 | 说明 |
| --- | --- |
| `MERGE_NOTES.md` | 本说明 |
| `manuscript_merged.md` | 投稿向整理稿（Markdown；含模拟数） |
| `README.md` | 目录说明 |
