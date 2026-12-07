# AI 论文工具汇总（截至 2026-12-06）

> 信息来自公开网页搜索，主要为厂商官网、学术论文与第三方评测。价格与功能变化较快，使用前请以官网为准。

## 一、最新方法趋势（2025 末–2026）

本轮补充重点从「工具清单」转向「方法范式」。当前学术 AI 正从「聊天式润色」转向「可追溯、可核查、可编排」的代理式工作流。

| 方法范式 | 代表工作 | 核心做法 | 对写论文的意义 |
| --- | --- | --- | --- |
| 论文即 Agent（MCP） | Paper2Agent（Nature, 2026） | 把论文+代码转成 MCP Server，用自然语言调用原方法与工作流；工具需对照原文结果做测试锁定 | 读文献变成「问虚拟通讯作者」；降低复现与迁移成本 |
| 检索增强文献综合（Scholar RAG） | OpenScholar、PaperQA2 | 先检索再综合；只在有支撑段落时插入引用；多步证据收集与重排 | 综述问答幻觉更少；适合跨多篇综合 |
| 主张级可验证写作 | ScholarRAG（SoftwareX）、CiteAudit、BibAgent | 草稿中每条 claim 对照被引原文做蕴含判定；未通过则改写或删除 | 从「带引用的流畅文」升级为「逐条可核的文」 |
| 双层引用审计 | Google Antigravity Citation Checker | ① 参考文献是否真实存在（CrossRef/OpenAlex）② 正文论断是否被引文支撑 | 投稿前批量抓幻觉引用与错引 |
| 强制人机检查点的系统综述 | CoSLR、Paperguide Dual Review | 规划→筛选→综合三阶段均需人工确认；双人盲筛对齐 PRISMA/Cochrane | 可用性不等于可信；检查点设计本身是方法变量 |
| 主动学习筛选 | ASReview、Rayyan | 用人工标注训练排序，优先呈现可能相关条目；停止规则需文档化 | 大规模题录筛选提速，但不能自动决定纳入 |
| 声明式端到端科研流水线 | PARNESS、AI-Scientist 系、FutureHouse 分层 | YAML/DAG 编排研究环；全文+代码索引；跨轮知识累积 | 从「单次问答」走向「可复用的研究代理系统」 |

### 方法选型速记

1. **摸清领域**：Semantic Scholar / Consensus / Google Scholar Labs / Undermind
2. **扩展相关工作**：ResearchRabbit / Litmaps / Connected Papers
3. **系统综述与批量提取**：Elicit（PRISMA）/ Paperguide Dual Review / ASReview 优先排序
4. **有据问答与综述草稿**：OpenScholar / PaperQA2 / ScholarRAG / NotebookLM（仅限你上传的库）
5. **投稿前引用审计**：Scite + Antigravity Citation Checker / BibAgent 思路（存在性 + 蕴含）
6. **复现与方法调用**：Paper2Agent（论文→MCP Agent）

---

## 二、最新动态时间线

| 时间 | 工具 / 方法 | 说明 |
| --- | --- | --- |
| 2026-12-01 | Google Antigravity（Dataset Curator、Citation Checker） | 数据抽取与双层引用核查；Paper Finder 拉取 OA PDF/XML/图 |
| 2026-11 | ScholarRAG（SoftwareX） | 开源：OpenAlex 检索 → 筛选（排除须附原文引语）→ 仅从库内起草 → claim 级核对 |
| 2026-11 | Paperguide | Research Agent 跨源对话；Reference Checker；长文档分段写作；MCP 接入 AI Writer；Dual Review |
| 2026-10 | SciX（CADA Lab） | 定量研究助手：研究问题 → PLS-SEM → 报告 |
| 2026-10 | Paperguide MCP Server | 外部 AI 助手可读写带真实引用的文档，导出 Word/PDF |
| 2026-09 | Paper2Agent（Nature） | 论文转交互式 AI Agent；GitHub ≈ 4.2k★ |
| 2026-09 | Consensus | AI 摘要引用映射到原文高亮句；Research Agent 沿引文链多步检索 |
| 2026-09 | Elicit | Research Agent、共享库、Routines（持续跟踪检索） |
| 2026-08 | PaperQA2（FutureHouse） | v2026.08：表格/图/公式/多语言；Docling 与 nemotron-parse 阅读器 |
| 2026-08-04 | Digital Science Papers AI | Overleaf 团队：Word / Markdown / Typst / LaTeX / Jupyter 研究工作区 |
| 2026-06-30 | Claude Science（Anthropic） | 科研工作台测试版：文献、可复现图表、稿件 |
| 2026-02 | OpenScholar（Nature） | 4500 万 OA 论文上的 RAG 综合；ScholarQABench；开源 |
| 2026 | CoSLR | 系统综述三阶段强制人工检查点；调研显示「好用」≠「会认真核对」 |
| 2026 | BibAgent + MisciteBench | Agent 式错引检测；含付墙文献的 Evidence Committee 策略 |
| 2026 | CiteAudit | LLM 时代参考文献核查基准 |
| 2026 | PARNESS（预印本） | 声明式 DAG + 全文/图表/代码索引 + 跨轮知识图 |
| 2026 | CITAE | 开源文献工作流；段落级可验证 RAG |
| 2025–2026 | FutureHouse 代理族 | Crow（文献）、Falcon（报告）、Owl（新颖性）、Phoenix（化学）；Aviary 环境 |

---

## 三、按用途分类（含本轮新增）

### 1. 文献检索与发现
- **Semantic Scholar**：免费，覆盖广，含 TLDR
- **ResearchRabbit**：种子论文引文图谱；RR+ 约 $10/月
- **Connected Papers**：单篇相关图谱
- **Litmaps**：时间线上的引文地图 + 主题监控（本轮新增）
- **Consensus**：是非问题 + Consensus Meter；2026-09 起引用可定位原文句；Research Agent
- **Undermind**：迭代深度检索
- **Google Scholar Labs**：实验性多角度学术问答；结果需记录日期与查询（本轮新增）

### 2. 系统综述、筛选与数据提取
- **Elicit**：约 1.38 亿篇；PRISMA 2020；单元格可溯源；Research Agent / Routines
- **Paperguide**：Research Agent、关键词检索、Dual Review（双人盲筛）、Reference Checker、MCP Writer
- **ASReview**：开源主动学习优先排序（≈1.1k★）；停止规则必须文档化（本轮新增）
- **Rayyan**：协作筛选、去重、标签；可做相关性排序（本轮新增）
- **Mozen / Anara**：阅读–笔记–综述一体化；段落级引用与表格抽取
- **CoSLR**：研究原型；强制人工检查点的多代理 SLR（本轮新增）

### 3. 阅读、问答与文献综合（RAG / Agent）
- **NotebookLM**：仅基于上传资料作答
- **SciSpace**：逐篇讲解 PDF / 公式 / 图
- **OpenScholar**：大规模 OA 库上的引用支撑综合；开源 ≈1.7k★（本轮新增）
- **PaperQA2**：本地/检索式 agentic RAG；证据收集–重排–作答；≈9.7k★（本轮新增）
- **ScholarRAG（SoftwareX）**：筛选 + 主张级核查的开源平台（本轮新增）
- **GitHub ScholarRAG（学习向）**：LangGraph 多代理 + 混合检索；与 SoftX 版不同项目（≈80★）
- **FutureHouse Crow / Falcon**：文献精答与结构化报告代理（本轮新增）
- **Claude**：长文档综合

### 4. 引用核查与防幻觉
- **Scite**：Smart Citations（支持/反驳/提及）；Reference Check
- **Google Antigravity Citation Checker**：存在性 + 论断蕴含双层审计
- **BibAgent**：可追溯错引检测 Agent；MisciteBench（本轮新增）
- **CiteAudit**：引用是否「真的读过/支撑」的评测基准（本轮新增）
- **Trinka**：撤稿与掠夺性期刊引文提示
- **Paperguide Reference Checker**：对照出版记录与撤稿标记

### 5. 写作与语言润色
- **Paperpal / Writefull / Jenni AI / Grammarly / Thesify**：润色、有据补全、投稿前反馈
- **Paperguide AI Writer**：分段长文写作；可经 MCP 由外部助手调用

### 6. 文献管理
- **Zotero / Mendeley / Obsidian**

### 7. 论文复现与方法调用
- **Paper2Agent**：论文+代码 → MCP Agent；Nature 2026；≈4.2k★（本轮新增）
  - 演示：AlphaGenome、Scanpy、TISSUE 等 MCP
  - 地址：https://github.com/jmiao24/Paper2Agent

### 8. 综合 / 自主科研工作台
- **Claude Science、Papers AI、SciX、Mozen、CITAE**
- **PARNESS**：声明式端到端研究 harness（全文索引 + 知识图）（本轮新增）
- **AI-Scientist / PaperOrchestra / AutoSOTA / Tongyi DeepResearch / InternAgent** 等：固定或半固定控制流的自主科研系统；PARNESS 批评其流程刚性（本轮提及）

---

## 四、选择建议（更新）

1. **检索**：Semantic Scholar / Consensus / Scholar Labs 先摸领域；关键词失效用 Undermind。
2. **扩展**：有种子论文用 ResearchRabbit 或 Litmaps。
3. **正式系统综述**：Elicit 或 Paperguide Dual Review；大题录集先用 ASReview 排序，纳入决定仍由人做。
4. **综合问答**：优先 OpenScholar / PaperQA2 / 自己的 NotebookLM 库；避免让通用聊天模型「编参考文献」。
5. **核查**：投稿前用 Scite 或 Citation Checker；对关键论断做「存在性 + 原文蕴含」两步。
6. **复现方法**：有代码仓库的论文可尝试 Paper2Agent 转成 MCP。
7. **管理**：统一 Zotero，导出 BibTeX / RIS。

### 工科 / 计算机 / 智能体（最小栈）

详见专题页：`工科计算机智能体_工作流.html`。

**标准会稿路径：** Semantic Scholar + ResearchRabbit → Zotero → PaperQA2/NotebookLM → Cursor 实验日志 → Overleaf/PaperOrchestra（S2 验引）→ Scite/Citation Checker。

**智能体课题加料：** paper-search-mcp 进对话；竞品复现用 Paper2Agent；写稿遵循「实验计划先于报告、主张对齐实测」（Spark-to-Paper / PaperOrchestra 纪律）。

**通常少用：** 医学式 PRISMA 双人盲筛全家桶——除非你在做正式 systematic survey。

---

## 五、注意事项

- AI 生成的参考文献可能不存在或 DOI 错误，必须逐条核实。
- 「带引用的流畅段落」仍可能错引；需要 claim 级或人工回原文。
- 系统综述中 AI 可用于排序与初筛，PRISMA/Cochrane 场景通常仍需双人筛选与可报告的停止规则。
- 期刊对 AI 使用有披露要求；语法检查通常豁免，实质性改写需声明。
- 未发表稿件上传前确认是否用于训练。
- 厂商准确率数据建议用自己熟悉的论文做抽样测试。
- CoSLR 调研提示：界面好用且设了检查点，也不等于用户会认真核验——检查点的「核验成本」要单独设计。

---

## 六、本轮主要参考

- Paper2Agent: https://www.nature.com/articles/s41586-026-11044-y · https://github.com/jmiao24/Paper2Agent
- OpenScholar: https://www.nature.com/articles/s41586-025-10072-4 · https://github.com/AkariAsai/OpenScholar
- PaperQA2: https://github.com/Future-House/paper-qa
- Google Antigravity: https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/
- ScholarRAG (SoftwareX): https://doi.org/10.1016/j.softx.2026.103257
- CoSLR: https://arxiv.org/html/2609.22248
- BibAgent: https://arxiv.org/html/2601.16993v2
- CiteAudit: https://arxiv.org/html/2602.23452
- PARNESS: https://arxiv.org/abs/2605.05258
- Paperguide Changelog: https://helpcenter.paperguide.ai/changelog
- ASReview: https://github.com/asreview/asreview
- FutureHouse AI Scientist 分层: https://www.futurehouse.org/ai-scientist
