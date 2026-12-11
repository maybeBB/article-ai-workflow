# paper_project — 你的课题槽位

本目录是**可复用仓库里每人自换的部分**。协议（九步 / WF / `AGENTS.md`）留在仓根；这里只放当前论文材料。

默认应为**空白模板**（或刚 `cp` 后的未填表）。他人试跑示范见 [`../archive/demo-run-watermark-2026-12/`](../archive/demo-run-watermark-2026-12/)——**不是**你的事实源。

## 目录

```text
paper_project/
  docs/                 # 课题简报、主张清单
  literature/           # 文献锁表、笔记索引、bib 草稿
  experiments/logs/     # 实验计划与实测日志
  outputs/              # 本课题 WF 产出（与仓根 outputs/、archive/ 分开）
  latex/                # 本课题 LaTeX；可从 overleaf_infosample/ 复制结构
```

## 起步

```bash
cp ../templates/project_brief.md   docs/
cp ../templates/claims.md          docs/
cp ../templates/literature_lock.md literature/
cp ../templates/experiment_log.md  experiments/logs/
```

然后**人**填写，再让 Agent 读仓根 [`AGENTS.md`](../AGENTS.md) 按 WF 写到 `outputs/`。

## 与示范的区别

| 路径 | 含义 |
| --- | --- |
| `paper_project/` | **你的**课题槽位 |
| `archive/demo-run-watermark-2026-12/` | 一次完整试跑快照（含模拟数 PDF），只读参考 |
| 仓根 `outputs/`、`archive/` 其他目录 | 旧页 / 历史材料，默认只读 |

LaTeX 可参考 [`../overleaf_infosample/`](../overleaf_infosample/)，复制到 `latex/` 后替换正文与 `refs.bib`。
