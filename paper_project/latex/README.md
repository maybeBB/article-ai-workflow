# paper_project/latex — 排版骨架（WF5 轻量）

> 自仓内 `overleaf_infosample/` 拷贝结构，供 Overleaf / XeLaTeX 起步。  
> **正文权威源：** `paper_project/outputs/wf3_systems/manuscript.md`（及 `outputs/wf5_submission/manuscript_merged.md`）。  
> 当前 `main.tex` 仍是样例骨架短文，**未**自动灌入毕设全稿；定量占位勿当实测。

## 文件

| 文件 | 说明 |
| --- | --- |
| `main.tex` | ctexart 结构参考（含摘要骨架、待实测宏） |
| `refs.bib` | 样例 bib；定稿请与 `literature_lock.md` 对齐 |
| `figures/` | 图目录（可空） |
| 本 README | 使用说明 |

## 建议用法

1. 继续在 Markdown 工作稿上改到实测替换完成。  
2. 再按学院模板把章节迁入 `main.tex`，或 Overleaf 粘贴。  
3. 封面作者/学号等用真实信息，勿保留「（模拟·待填）」。  
4. **在实测与人蕴含/终审完成前，不要声称本目录可投。**

## 编译提示

- Overleaf：Compiler 选 **XeLaTeX**  
- 本地：`xelatex main.tex`（按需多遍 + bibtex）
