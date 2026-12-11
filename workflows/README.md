# workflows/ — 本仓库中心（source of truth）

一切入口最终指向这里。优化论文写作纪律、步骤、检查点 → **只改本目录**，不要平行维护「智能体版 / UI 版」流程。

## 从哪读

| 优先级 | 文件 | 用途 |
| --- | --- | --- |
| **1** | [**WF0-九步总流程.md**](WF0-九步总流程.md) | 完整可执行总流程（输入/产出/验收/禁区） |
| **2** | [diagrams/nine-steps-tools-wf.html](diagrams/nine-steps-tools-wf.html) · [diagrams/nine-steps-cs-paper.html](diagrams/nine-steps-cs-paper.html) · [diagrams/SUBWF_DETAIL.md](diagrams/SUBWF_DETAIL.md) · [diagrams/SUBWF_TOOLS.md](diagrams/SUBWF_TOOLS.md) | **一张图看全** / 简图 / **子 WF 详表** / 工具·Skills 速查 |
| **3** | 下方 WF1–5 | 单场景单独调用 |

外围导航（勿当第二套协议）：[`../README.md`](../README.md) · [`../AGENTS.md`](../AGENTS.md) · [`../AI论文工具总汇总.html`](../AI论文工具总汇总.html)

## 九步 ↔ 子 WF

| 九步 | 主挂子 WF | 说明 |
| --- | --- | --- |
| 1 搜集 | （预备）锁表 | 种子进 `paper_project/literature/` |
| 2 精读 | **[WF4](WF4_检索增强精读.md)** | 库内/RAG 证据后再写 |
| 3 定主张 | **[WF2](WF2_主张可核会稿.md)** | 主张清单 + 可核 related work |
| 4 写正文 | **[WF1](WF1_文献综述轻量库内.md)** / WF2 / **[WF3](WF3_工程系统论文.md)** | 综述 / 会稿段 / 系统篇 |
| 5–6 图表·结果 | 纪律挂 **WF3** | 数字只来自人填实验日志 |
| 7 排版 | WF3 / **[WF5](WF5_端到端投稿合并.md)** | LaTeX / Overleaf |
| 8 验引 | 贯穿（WF2/WF5） | 存在性 ≠ 蕴含 |
| 9 定稿 | **WF5**（+ WF1 润色） | 合并投稿包 |

## 如何复用（他人）

1. 填 [`../templates/`](../templates/) → [`../paper_project/`](../paper_project/)  
2. 自带智能体读 [`../AGENTS.md`](../AGENTS.md) + **本目录 WF0**  
3. 指定子 WF 或按九步推进；产出到 `paper_project/outputs/`  
4. 步 6/8/9 必须有人

开场提示词见 WF0 第 7 节或 `AGENTS.md` 第 4 节。  
冷启动勾选：[COLD_START_CHECKLIST.md](COLD_START_CHECKLIST.md)。

## 如何迭代（维护者）

```text
用自己的课题跑一遍 → 发现问题 → 直接改对应 workflows/WF*.md
                 →（可选）更新本页九步映射表一行
                 → README / AGENTS / HTML 只改链接与摘要，不复制大段
```

| 应改 | 不应当协议改 |
| --- | --- |
| `WF0-*.md`、`WF1`–`WF5`、本 README、`diagrams/`（重生图后覆盖稳定副本） | `../outputs/`、试跑记录、`../archive/`、课题正文草稿 |
| 映射表与禁区表述 | `../optional/` 内执行器细节（除非路径坏了） |

完整约定：[`../CONTRIBUTING.md`](../CONTRIBUTING.md)

## 子 WF 一览

人读概览说明（解决什么 / 输入 / 产出 / 验收）：[`../README.md#子工作流入口wf1wf5`](../README.md#子工作流入口wf1wf5) · [`../AI论文工具总汇总.html#sub-wf`](../AI论文工具总汇总.html#sub-wf)

| ID | 文件 | 一句话 | 本课题产出 |
| --- | --- | --- |
| WF1 | [WF1_文献综述轻量库内.md](WF1_文献综述轻量库内.md) | 库内综述叙事；验收仅锁表材料 | `paper_project/outputs/wf1_lit_review/` |
| WF2 | [WF2_主张可核会稿.md](WF2_主张可核会稿.md) | 主张清单 + 可核 related work | `paper_project/outputs/wf2_claim_checked/` |
| WF3 | [WF3_工程系统论文.md](WF3_工程系统论文.md) | 系统章对齐工程；数字只来自日志 | `paper_project/outputs/wf3_systems/` |
| WF4 | [WF4_检索增强精读.md](WF4_检索增强精读.md) | 先证据综合再落笔；可回链原文 | `paper_project/outputs/wf4_rag_synthesis/` |
| WF5 | [WF5_端到端投稿合并.md](WF5_端到端投稿合并.md) | 合并 WF2+WF3(+WF1) 再验引定稿 | `paper_project/outputs/wf5_submission/` + `latex/` |

### 近期纪律增量（索引）

<a id="discipline-index"></a>

| 增量 | 落点 |
| --- | --- |
| 多源验引 / 单源特批 | WF0 步 8 · [WF2](WF2_主张可核会稿.md) · [WF5](WF5_端到端投稿合并.md) · [`templates/literature_lock.md`](../templates/literature_lock.md) |
| 决策闸 / 完整性闸 | WF0 §4「闸门类型」· 步 3/8/9 |
| 跟写 ≠ 证据 | [WF1](WF1_文献综述轻量库内.md) · [WF3](WF3_工程系统论文.md) |
| 主张–证据对齐 | [`templates/claims.md`](../templates/claims.md) · WF5 验收 |
| 证据页码 | [WF4](WF4_检索增强精读.md) 证据笔记字段 |
| 冷启动清单 | [COLD_START_CHECKLIST.md](COLD_START_CHECKLIST.md) |
| optional prompts | [`../optional/prompts/`](../optional/prompts/)（非主路径） |
| 子 WF 详表 | [diagrams/SUBWF_DETAIL.md](diagrams/SUBWF_DETAIL.md)（入检·步骤·写入·验收·人闸） |
| 可选 Skills | [diagrams/SUBWF_TOOLS.md](diagrams/SUBWF_TOOLS.md#skills可选--非必装)（prompts / visualize / archify；图泳道 E） |

## 可选 / 非中心

- [`../optional/agent-ui/`](../optional/agent-ui/)：浏览器执行器（可选）  
- [`../optional/paperqa2-probe/`](../optional/paperqa2-probe/)：WF4 本地 RAG（可选，自备 PDF）  
- [`../optional/prompts/`](../optional/prompts/)：短提示词入口（非主路径；属可选 Skills）  
- 本机可选 Skill（非必装）：见 [diagrams/SUBWF_TOOLS.md](diagrams/SUBWF_TOOLS.md#skills可选--非必装)  
- [`../archive/`](../archive/)：旧页与水印示范（不维护）
