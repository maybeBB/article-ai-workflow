# 计算机专业 AI 论文工具：工作流评测与推荐报告

> **日期：** 2026-12-07  
> **课题样本：** 私有化 LLM 文本隐性水印（KGW → InfoSample → vLLM 验证台）  
> **评价重点：** 最终论文成品质量（结构、学术规范、CS 术语/引用习惯、可读性、可用性）  
> **原则：** 不编造实验数字与假文献；能量化处标明实跑/既有实测/限制。

---

## 1. 工作区现状清单

### 1.1 工具与资源盘点

| 类别 | 路径 / 名称 | 状态 |
| --- | --- | --- |
| 工具总览 | `AI论文工具汇总.md`、`AI论文工具总汇总.html`、精简版/Skills 对比 HTML | 已有（公开信息汇总至 2026-12） |
| 工科 CS 工作流页 | `工科计算机智能体_工作流.html` | 已有推荐最小栈 |
| 实测包 | `隐性水印_工具实测包.md` | A/B/C 组检索·精读·核查已跑 |
| 写稿对照 | `隐性水印_写稿组对照.md`、`隐性水印_工具精选与三种写法样稿.md` | D 组写稿 + 三种写法样稿 |
| 三稿对照 | `论文工作流与三稿对照.md` | 甲/乙/丙三套样稿 |
| 合并投稿稿 | `合并稿_信息化文本水印系统.md` | 乙+丙合并中文稿 |
| Overleaf 源 | `overleaf_infosample/{main.tex,refs.bib,README.md}` | 可上传；本机无 XeLaTeX |
| PaperQA2 探针 | `paperqa2-probe/`（venv + papers + `run_q2.py`） | 安装 OK；完整 ask **缺 API Key** |
| 金标准材料 | `paperqa2-probe/papers/`（KGW PDF + InfoSample/工程笔记） | 本地可读 |
| 本轮工作流定义 | `workflows/` | WF1–WF5 |
| 本轮成品 | `outputs/wf1…wf5/` | 可对比样章 + 探针 JSON |
| 可复现脚本 | `scripts/run_local_probes.py` | arXiv + OpenAlex，无需 LLM Key |

### 1.2 在线工具可用性（诚实限制）

| 工具 | 本轮能否「真调用」 | 说明 |
| --- | --- | --- |
| arXiv API | ✅ 实跑 | 写入 `outputs/wf1_lit_review/` |
| OpenAlex API | ✅ 实跑 | 真文献 HIT；虚构 DeepProvenance 零命中 |
| pypdf / PaperQA 安装 | ✅ | 抽到 KGW「without access to … API」句 |
| NotebookLM | ⚠️ 既有实测 | 网页端；B/D 组已登录测过，本轮复用结论 |
| PaperQA2 ask | ❌ 缺 Key | 需 `OPENAI_API_KEY` 或 `ANTHROPIC_API_KEY` |
| Semantic Scholar API | ❌ 429 | 人手网页通常可用 |
| Consensus | ❌ 强制登录 | 未完成内容测 |
| Scite Reference Check | ⚠️ 弱 | 模糊搜假文不可靠；需试用账号 |
| Writefull | ⚠️ 需登录 | 仅语言层 |
| Overleaf 本地编译 | ❌ 无 xelatex | 源文件可上传官网编译 |
| ResearchRabbit / Zotero / Paper2Agent | 未本轮实操 | 仍列入推荐栈（角色清晰） |

---

## 2. 五套工作流设计

工具允许跨流程复用。统一课题，便于比「成品」而非比营销话术。

```mermaid
flowchart LR
  subgraph discover [发现]
    arXiv
    OpenAlex
  end
  subgraph read [精读]
    NLM[NotebookLM或库内综合]
    PQA[PaperQA2]
  end
  subgraph write [写稿]
    Cursor
    Overleaf
  end
  subgraph audit [核查]
    OA2[OpenAlex存在性]
    Human[人工蕴含]
  end
  arXiv --> NLM --> Cursor
  OpenAlex --> Cursor
  NLM --> PQA
  Cursor --> Overleaf
  Overleaf --> OA2 --> Human
```

| ID | 名称 | 目标场景 | 步骤与工具 | 组合理由 |
| --- | --- | --- | --- | --- |
| **WF1** | 文献综述轻量库内 | 开题/组会综述 | arXiv → NotebookLM/笔记 → Cursor → OpenAlex 抽检 | 跟新 + 防编库外细节 |
| **WF2** | 主张可核会稿 | 会议 related work / 短文 | OpenAlex 锁表 → 主张清单 → Cursor → 存在性+蕴含 | 锁可写边界，压幻觉引用 |
| **WF3** | 工程系统论文 | 系统文/毕设实现章 | 实验计划 → 仓库笔记 → Cursor → Overleaf | 主张对齐实现，禁假表 |
| **WF4** | 检索增强精读 | 证据综合后再写段 | 金标准库 → PaperQA2/pypdf/NotebookLM → 落笔 | Scholar RAG，先证据后文 |
| **WF5** | 端到端投稿合并 | 定稿投稿 | WF2+WF3+WF1 润色 → Overleaf → 验引 | 单一流程难同时兼顾三者 |

详细步骤见 `workflows/WF*.md`。

---

## 3. 成品路径与执行摘要

| 工作流 | 成品主文件 | 本轮实跑增量 |
| --- | --- | --- |
| WF1 | `outputs/wf1_lit_review/paper_sample.md` | `arxiv_hits.json`（8 篇最新预印本） |
| WF2 | `outputs/wf2_claim_checked/paper_sample.md` | `openalex_existence.json`（3 真 1 假） |
| WF3 | `outputs/wf3_systems/paper_sample.md` | 系统章结构成品；对齐 Overleaf 源 |
| WF4 | `outputs/wf4_rag_synthesis/paper_sample.md` | `kgw_pdf_first_pages.txt` 原文句命中 |
| WF5 | `outputs/wf5_submission/paper_sample.md` | 合并质量快览；全文见 `合并稿_*.md` |

环境配置总览（`.env` / 系统包 / 用户待办）：见 [`SETUP.md`](SETUP.md)。

复现本地探针（无需 Key）：

```bash
python3 "/home/maybe/桌面/ai论文工具/scripts/check_env.py"
python3 "/home/maybe/桌面/ai论文工具/scripts/run_local_probes.py"
python3 "/home/maybe/桌面/ai论文工具/scripts/smoke_paperqa_nokey.py"
```

PaperQA2（有 Key 时：写入工作区 `.env` 的 `OPENAI_API_KEY`，勿贴进聊天）：

```bash
cd "/home/maybe/桌面/ai论文工具/paperqa2-probe"
.venv/bin/python run_q2.py
```

---

## 4. 成品质量对比（核心）

评分 1–5；权重侧重**正确可追溯**与**可直接进稿**。

| 维度 | WF1 综述体 | WF2 会稿体 | WF3 系统体 | WF4 证据段 | WF5 合并稿 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 结构完整性 | 4 | 4 | 5 | 3（段级） | **5** |
| 学术规范性 / 防幻觉 | 4 | **5** | 5 | **5** | **5** |
| CS 术语与引用习惯 | 4 | **5** | 5 | 4 | **5** |
| 可读性（讲清楚） | **5** | 4 | 4 | 4 | **5** |
| 工程对齐 / 诚实边界 | 3 | 4 | **5** | 4 | **5** |
| 可直接投稿可用性 | 3 | 4 | 4 | 2 | **5** |
| **综合（成品向）** | 良好讲稿 | 会稿骨架强 | 毕设/系统强 | 写 related 的前置 | **首选定稿** |

### 对照解读

- **WF1**：最适合给导师讲故事；related work 若止步于笔记体，会议味不足；本轮补了 arXiv 新文列表但仍克制不展开未精读细节——这是优点。  
- **WF2**：英文 Abstract + 贡献列表 + 已核引用，**最像顶会短文骨架**；主张清单使「不能写什么」比「文采」更重要。  
- **WF3**：架构/帧/保护规则/评测协议最完整，CS 系统文读者最买账；单独缺更紧的英文定位句时，可被 WF2 补上。  
- **WF4**：本身不是全文，但是 **related work 正确性的保险丝**；无 API 时用库内综合/NotebookLM 仍可达到同类正确性（既有实测）。  
- **WF5**：成品质量最高——不是因为工具更多，而是**把对的约束叠在一起**。

### 与「无库通用聊天」对照（负例）

既有实测中，无库聊天在正确性/可追溯上不合格（易编帧长、假指标、假论文）。**任何工作流若跳过库内约束与验引，成品质量会断崖下跌**——与用了多少「AI 写作产品」无关。

---

## 5. 工具推荐榜（面向 CS 学生/研究者）

### 5.1 好用工具榜（按阶段）

| 排名 | 工具 | 最适合 | 依据 |
| ---: | --- | --- | --- |
| 1 | **NotebookLM**（或严格库内综合） | 精读你自己的 PDF/笔记后起草 | B 组 Q2/Q3 全对可溯源；写稿组实测不编库外文献 |
| 2 | **arXiv** | CS 发现最新预印本 | API 稳定；本轮实拉 2026-11 多比特/鲁棒相关文 |
| 3 | **OpenAlex**（+ Crossref） | 验真、锁文献表、抓假引 | 真文 HIT；虚构文零命中；宽搜需收紧 |
| 4 | **Cursor** | 按主张清单/实验计划写章节 | 与仓库同屏；纪律比文采重要 |
| 5 | **Overleaf** | 会稿排版与 BibTeX | 与 CS 投稿习惯一致 |
| 6 | **Zotero** | 统一文献库 → BibTeX | 管理层基础设施 |
| 7 | **PaperQA2** | 本地/私有库 agentic RAG | 已装通；有 Key 后可进日用栈，暂并列 NotebookLM |
| 8 | **ResearchRabbit / Connected Papers** | 从种子扩 related work 图 | 未本轮实操，角色清晰故保留 |
| 9 | **Writefull** | 英文定稿语言润色 | 不当检索器、不当验引器 |
| 10 | **Paper2Agent** | 有官方代码的竞品复现 | 智能体/系统课题加料 |

**投稿前核查组合：** OpenAlex/DOI 存在性 **+** 关键句人工回原文（错引抓手）。Scite 有账号可作辅助，**不能**替代人工蕴含。

### 5.2 通常不必优先

- 医学式 PRISMA 全家桶（Elicit Dual Review / ASReview / Rayyan）——除非做正式 systematic survey。  
- 无库通用大模型「一键生成带参考文献的论文」。  
- 仅靠 Scite 网页模糊搜索判定「论文是否存在」。

### 5.3 推荐工作流组合（一句话）

**日常最小栈：**

```
arXiv + OpenAlex → Zotero → NotebookLM（只喂你的库）
→ Cursor（主张清单 / 实验计划）→ Overleaf
→ 投稿前 OpenAlex 存在性 + 人工蕴含
```

**按场景选用：**

| 你的任务 | 推荐组合 |
| --- | --- |
| 开题/组会 | **WF1** |
| 写 related work / 英文短骨架 | **WF2**（前置可跑 **WF4**） |
| 毕设系统章 / 实现论文 | **WF3** |
| 准备投稿 | **WF5**（= WF2 锁引用 + WF3 嵌系统 + WF1 润色引言） |

有 LLM API Key 后：把 PaperQA2 接入 WF4，与 NotebookLM 二选一或双轨交叉验证。

---

## 6. 简明结论

1. **最好用的不是单个「写作 AI」，而是「可追溯精读 + 主张约束写稿 + 存在性/蕴含核查」。**  
2. **成品质量冠军工作流：WF5（合并投稿）**；单流程里 **WF2** 最像会稿，**WF3** 最像 CS 系统文，**WF1** 最好讲。  
3. **工具榜头名：NotebookLM（库内）、arXiv、OpenAlex、Cursor、Overleaf。** PaperQA2 装得动，配 Key 后强烈建议进栈。  
4. **硬约束：** 禁止无库编文献、禁止编实测表；假引用靠 OpenAlex，错引用靠人。

---

## 7. 目录索引

```
ai论文工具/
├── CS论文工具评测与推荐报告.md    ← 本报告
├── workflows/                     ← WF1–WF5 设计
├── outputs/wf1…wf5/               ← 可对比成品
├── scripts/run_local_probes.py    ← 可复现探针
├── paperqa2-probe/                ← PaperQA2
├── overleaf_infosample/           ← LaTeX 投稿源
├── 论文工作流与三稿对照.md
├── 隐性水印_工具实测包.md
├── 隐性水印_写稿组对照.md
└── AI论文工具汇总.md
```
