# Overleaf 投稿稿（乙+丙合并版）

## 上传步骤

1. 打开 [overleaf.com](https://www.overleaf.com) → New Project → Upload Project  
2. 打包本目录：`main.tex` + `refs.bib` + `figures/*.pdf`（整夹压缩上传即可）  
3. Menu → Compiler 选 **XeLaTeX**  
4. 点 Recompile

本地编译：

```bash
cd overleaf_infosample
# 若修改了 figures/*.tex，先单独重编插图：
# (cd figures && for f in architecture frame dataflow; do xelatex $f.tex; done)
xelatex main.tex && bibtex main && xelatex main.tex && xelatex main.tex
```

## 插图（投稿示意）

| 文件 | LaTeX 标签 | 内容 |
| --- | --- | --- |
| `figures/architecture.pdf` | `fig:arch` | 三层架构（Web / FastAPI / vLLM） |
| `figures/dataflow.pdf` | `fig:dataflow` | 种印与溯源数据流 |
| `figures/frame.pdf` | `fig:frame` | InfoSample 36-bit 帧结构 |

源文件为同名 `.tex`（TikZ standalone）；**勿**用未实测数据画 ROC/柱状图。
## 合并说明

| 来源 | 进入本稿的部分 |
| --- | --- |
| 工作流2（论文乙） | 英文 Abstract、贡献点、已核 related work、主张边界 |
| 工作流3（论文丙） | 需求/架构、InfoSample 细节、保护规则、评测协议表 |
| 工作流1（论文甲） | 引言叙事的可读性润色 |

## 你还需要改的三处

1. `\author{...}` 填姓名与导师  
2. 表 `tab:protocol` 中全部 `\todo{...}` 换成服务器实测  
3. `refs.bib` 中 MarkLLM 作者列表可按 PDF 扉页补全（DOI 已核）

## 配套

- 中文可读同步稿：`../合并稿_信息化文本水印系统.md`  
- 工作流总览：`../论文工作流与三稿对照.md`  
