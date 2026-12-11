# 面向生成式大模型的文本水印系统设计与实现

> **【WF5 合并稿 · 不可投】** 自 `outputs/wf3_systems/manuscript.md` 整理；详见同目录 `MERGE_NOTES.md`。  
> **状态：全流程草稿 + `[模拟]` 数；待实测替换 + 人蕴含/终审。**  
> 本科毕业论文正文稿（WF3→WF5）  
> 工程依据：`/home/maybe/Work/agent-guard/AI-invisible-watermarking`  
> 主张清单：`paper_project/docs/claims.md`（已批准 C1–C8、C10；C9=模拟数填表，待实测替换）  
> 文献锁表：`paper_project/literature/literature_lock.md`  
> 实验日志：`paper_project/experiments/logs/experiment_log.md`（E1–E5 为 `[模拟]`）  
> 信息标注：`[工程]` 可对应仓库；`[文献]` 仅锁表条目；`[模拟]` 流程演示非实测；`[建议]` 可删改扩展。

---

**学校：**（模拟·待填）  
**学院：**（模拟·待填）  
**专业：**（模拟·待填）  
**学生姓名：**（模拟·待填）  
**学号：**（模拟·待填）  
**指导教师：**（模拟·待填）  
**完成日期：**（模拟·待填）

---

## 摘要

随着大语言模型（Large Language Model, LLM）在政务、金融与企业内部等私有化场景中的部署，AI 生成文本的来源追溯、内容责任认定与合规审计需求日益明确。事后分类器与全文检索比对方法在分布漂移、同义改写与跨域迁移条件下可靠性下降，且往往难以在不接触模型权重的前提下给出可解释判定。生成阶段嵌入的统计水印（以 Kirchenbauer 等提出的 KGW 为代表）能够在采样过程中引入可检测偏置，并使检测端无需加载模型参数，但经典方案更侧重回答「文本是否含水印」，对「对应哪一次业务种印 / 哪一个短标识」的信息化溯源支持有限；同时，私有化落地还涉及推理服务挂载、密钥管理、登录审计与文本字面保真等问题。[文献]

本文面向生成式大模型的私有化推理环境，设计并实现了一套文本水印系统。系统将水印推理与业务 Agent 解耦：以独立 vLLM 服务承载私有模型，通过 logits processor 在生成阶段嵌入隐性水印；以 FastAPI 验证台提供种印、溯源、会话鉴权、种印审计与保护规则配置；前端控制台完成交互与结论展示。核心算法采用信息化采样水印 InfoSample（验证台展示名「ai隐性信息印」）：将 16 位业务短 ID 与截断 HMAC 编入可重复的 36 bit 帧，经上下文哈希驱动的非连续词表二分写入选词过程；溯源端仅依赖业务密钥与分词器恢复短 ID，再查询知识库还原种印内容。为缓解改写式种印对数字、公式与专名的破坏，系统提供可勾选的类型保护规则与自定义专有名词写回机制。[工程原文]

工程上完成了验证 API、算法注册表、SQLite 审计库、JSON 知识库、txt/md/docx 文件编解码、可选图片 OCR 溯源、systemd/`./wm` 部署，以及对 MarkLLM 工具链与 InfoSamplingLogitsProcessor 的对接。单元与接口测试覆盖帧编解码、HMAC 校验、置信度定义、多数票解码、登录拒绝、算法树暴露范围与保护规则写回等性质。第 6 章端到端定量表当前填入的是**流程演示用模拟数据**（标注 `[模拟]`），**非正式服务器实测**；投稿前须替换为实测并回填日志路径。[工程原文 / 模拟演示]

本文工作（含模拟演示表）提示：在私有化部署约束下，可将「检测无模型权重」的生成式水印范式扩展为「短 ID + 知识库」的业务溯源闭环，并以保护规则写回在通顺度与字面保持之间取得工程折中；**上述定量趋势仅供流程演示，不得当作实测结论**。系统定位为溯源与审计的基础能力层，重度对抗改写场景仍需后续增强。[工程原文/建议/模拟演示]

**关键词**：大语言模型；隐性水印；私有化部署；文本溯源；信息化采样；验证系统

---

## Abstract

With the private deployment of large language models (LLMs) in government and enterprise settings, provenance tracing and compliance auditing of AI-generated text have become practical requirements. Post-hoc classifiers and retrieval matching degrade under distribution shift and paraphrasing, and often require model weights. Generative watermarks such as KGW embed detectable bias during sampling and support detection without model parameters, yet primarily answer whether a watermark exists rather than which business record produced the text. Privatized deployment further requires logits-processor integration, secret management, authentication, audit logging, and literal fidelity controls.

This thesis designs and implements a text watermarking system for generative large language models under privatized model serving. An independent vLLM service hosts private inference with logits processors for watermark embedding; a FastAPI console provides embedding, tracing, session authentication, audit logs, and protect-rule configuration. The core algorithm, InfoSample (“ai隐性信息印”), encodes a 16-bit business ID with a truncated HMAC into a repeatable 36-bit frame and writes bits via non-contiguous vocabulary bipartition driven by context hashing. Tracing recovers the ID using only the secret and tokenizer, then looks up a knowledge base. Protect rules for numbers, paired symbols, formulas, Latin terms, and custom literals mitigate damage from rewrite-based embedding.

The implementation includes the console API, algorithm registry, SQLite audit database, JSON knowledge base, file codecs for txt/md/docx, systemd units, and MarkLLM / InfoSamplingLogitsProcessor integration. Unit tests cover frame codec, HMAC, confidence definition, and majority-vote decoding. Chapter 6 currently uses **simulated demonstration numbers** marked as such; they are **not** real server measurements and must be replaced before submission. The work provides a practical path from generative watermark detection to business-oriented text provenance in privatized LLM environments.

**Keywords**: large language model; invisible watermark; private deployment; text provenance; informational sampling; verification system

---

## 第 1 章 绪论

### 1.1 研究背景与意义

生成式大模型能够高效产出报告、公文摘要、技术说明与客服话术等文本。对政企用户而言，将模型部署在可控内网或专有云，可满足数据不出域、模型版本锁定与运维边界清晰等要求。与此同时，生成内容一旦离开推理会话进入邮件、文档库或对外材料，责任边界与泄密溯源问题随即出现：组织需要判定一段文本是否由本方模型产出，以及对应哪一次种印或哪一个业务标识。

现有手段大致可分为三类。第一类是事后文本分类器，依赖「机器文」与「人写文」的分布差异；随着模型质量提升与跨域迁移，这类差异不稳定，且分类结果通常不携带业务标识。第二类是全文或片段检索库，将历史生成结果入库比对；其成本随规模上升，且对改写、回译与局部删改敏感。第三类是生成阶段嵌入的统计水印：在采样时引入由密钥控制的偏置，使检测端可在无模型权重条件下做统计检验。KGW 等工作表明，这一范式在「是否含水印」判定上具有工程吸引力。[文献]

然而，私有化场景的核心诉求往往不止于「检出含水印」，还包括「还原业务短标识并关联种印人、文件名与时间等详情」。经典 KGW 优化的是统计可检出性，对多比特业务消息的编码与认证支持有限。此外，验证系统还需解决：水印如何挂入 vLLM 等高性能推理框架；种印与溯源如何通过 Web 控制台操作；密钥与会话如何配置；改写式种印如何尽量保留数字、公式与专名；种印行为如何审计。公开研究多聚焦算法评测原型，完整的「私有模型推理 + 信息化溯源 + 验证台」闭环相对较少。[工程原文/根据上下文推断]

因此，研究并实现面向生成式大模型的文本水印系统，在算法上支持可溯源的信息化嵌入，在工程上对接现网推理服务与审计流程，具有明确的应用价值；对理解生成式水印从「存在性检测」走向「业务溯源」的系统设计，也具有一定的参考意义。

### 1.2 国内外研究现状

#### 1.2.1 生成式文本水印

Kirchenbauer 等提出 KGW：在生成第 \(t\) 个 token 前，用上文与密钥哈希得到绿名单，对绿名单 logits 施加偏置 \(\delta\)，再采样；检测端重放划分并用 \(z\) 检验判定。[文献·C1·L1] 后续工作从鲁棒性与失真控制等方向继续改进（如 Unigram 等，正式页码见锁表 L5，定稿前须核对 PDF）；Google 提出的 SynthID-Text 面向生产环境，强调质量保持与可扩展检测。[文献·C10·L4] 清华 BPM 开源工具箱 MarkLLM 统一实现多种算法并提供可视化与评测管线，降低了复现与对比成本。[文献·C2·L3]

#### 1.2.2 信息化与多比特水印

在「是否生成」之外，将短消息或标识编入采样过程，使检测端可恢复标识，是溯源场景的关键需求。该类方法需在容量、可解性、误报控制与文本质量之间折中。认证字段（如 MAC/HMAC）可用于降低偶然对齐被误读为合法业务 ID 的风险。本系统采用的 InfoSample 即属于「短 ID 入水印、详情进知识库」的信息化路线。[工程原文]

#### 1.2.3 私有化推理与系统化验证

工业界普遍采用 vLLM 等框架提供高吞吐推理与 OpenAI 兼容 API。水印逻辑可通过自定义 logits processor 注入采样环路，并由请求侧参数（如 `vllm_xargs`）传递使能开关与密钥相关配置。验证侧则需要 Web 控制台、登录会话、文件编解码、知识库与审计存储。现有公开材料多偏算法演示；本文将算法落地到可独立启停的验证台与 systemd 部署单元。[工程原文]

### 1.3 研究内容与主要工作

本文围绕「面向生成式大模型的文本水印系统」展开，主要工作如下。

1. **需求分析与总体架构**：明确私有化场景下种印、溯源、信息化关联、审计、保真辅助与独立部署等需求，给出「vLLM 推理层 + FastAPI 服务层 + Web 表现层」的分层设计与数据流。[工程原文]

2. **信息化采样水印（InfoSample）**：设计 36 bit 帧结构（版本 + 16 bit ID + 16 bit HMAC）、非连续跳步、软/硬约束写入、重复帧多数票解码，以及置信度 \(N_{\text{检}}/N_{\text{种}}\)；对接 MarkLLM 侧 `InfoSamplingLogitsProcessor`。[工程原文]

3. **验证系统设计与实现**：实现登录会话、种印内容自动/手动生成、短 ID 与知识库、溯源结论结构化展示、不可改写规则（类型勾选 + 自定义专名）、SQLite 审计与 systemd 部署。[工程原文]

4. **测试方案与分析**：给出单元测试已覆盖的编解码性质，以及功能/有效性/保护规则对比的实验设计；第 6 章定量表现为 `[模拟]` 演示数据，投稿前须替换为实测。[工程原文/模拟演示]

### 1.4 论文结构

第 2 章介绍相关技术基础；第 3 章给出需求分析与总体设计；第 4 章阐述 InfoSample 核心算法；第 5 章描述系统实现；第 6 章给出测试与实验方案及结果讨论框架；第 7 章总结全文并展望后续工作。

---

## 第 2 章 相关技术基础

### 2.1 大模型文本生成与采样

自回归语言模型在每一步根据已生成上文计算词表上的 logits，经温度、top-\(p\)、top-\(k\) 等变换后采样下一 token。若在 softmax 之前对 logits 施加结构化偏置或硬掩码，即可在不完全改变任务能力的前提下嵌入可检测信号。生成式水印正是利用这一接口：嵌入发生在采样环路内部，检测可仅依赖文本、密钥与公开算法，而不必回放完整模型前向。[文献/根据上下文推断]

### 2.2 KGW 生成式水印原理

设生成长度为 \(T\) 的 token 序列。对第 \(t\) 步，KGW 用上文窗与密钥伪随机划分绿名单 \(G_t\)（比例 \(\gamma\)），对 \(i\in G_t\) 的 logits 加 \(\delta\)。检测端统计绿名单命中数 \(|s|_G\)，构造

\[
z=\frac{|s|_G-\gamma T}{\sqrt{T\gamma(1-\gamma)}}
\]

当 \(z\) 超过阈值时拒绝「无水印」零假设。[文献] 该方法的优点是检测无模型、实现路径清晰；短板包括对改写攻击相对脆弱，以及天然偏向存在性检测而非业务 ID 溯源。本文将其作为对照基线与相关技术，验证台主路径采用信息化方案。[工程原文]

### 2.3 vLLM 与 Logits Processor

vLLM 提供分页注意力与连续批处理等高吞吐能力，并暴露 OpenAI 风格 Chat Completions API。通过注册自定义 logits processor，可在服务端采样路径注入水印逻辑。本系统将水印推理进程与业务 Agent 解耦，采用独立 systemd 单元部署，避免与其他服务生命周期耦合；验证台经 HTTP 调用 vLLM，并在需要时通过扩展字段传递 `info_*` 等参数。[工程原文]

### 2.4 MarkLLM 工具箱

MarkLLM 提供多种水印算法的统一抽象、可视化与检测辅助。本仓库复刻 MarkLLM 目录，并扩展 `watermark/info_sample/` 下的信息化采样处理器；验证台检测路径复用分词器与算法组件，业务编排则位于 `server/` 层。[工程原文]

### 2.5 Web 验证台技术栈

后端采用 FastAPI；会话使用 Starlette `SessionMiddleware` 与 Cookie；持久化使用 SQLite（用户与种印审计）与 JSON 知识库（短 ID 详情）；前端为静态 HTML/CSS/JS；文件层支持 txt、md、docx 的读入与同格式写回。[工程原文]

---

## 第 3 章 需求分析与总体设计

### 3.1 业务需求

| 编号 | 需求 | 说明 | 来源 |
|------|------|------|------|
| R1 | 种印 | 上传文本，经私有模型改写式生成并嵌入隐性水印，下载同格式文件 | [工程原文] |
| R2 | 溯源 | 上传可疑文本，给出是否本方种印、置信度、短 ID 与知识库信息 | [工程原文] |
| R3 | 信息化 | 支持业务短 ID 与种印内容（自动/手动）关联 | [工程原文] |
| R4 | 审计 | 种印人、时间、成败可查 | [工程原文] |
| R5 | 保真辅助 | 数字、符号、公式、专名等可配置为尽量不可改 | [工程原文] |
| R6 | 私有化部署 | 对接现网 vLLM，独立启停，密钥与配置可环境变量管理 | [工程原文] |

### 3.2 非功能需求

**安全性。** 种印与溯源接口需登录；会话密钥可配置；业务 HMAC 密钥在生成与检测端必须一致，且不应在前端展示。[工程原文]

**可维护性。** 算法以注册表扩展；配置与代码分离，集中于环境变量与 systemd 单元。[工程原文]

**可用性。** 中文界面；种印/溯源结论结构化展示（ID、置信度、种印信息、参数），避免关键字段挤成一行。[工程原文]

**性能与长度。** 长文本需合理设置 `max_tokens` 预算，避免输出截断导致帧不完整；非连续跳步用于调节嵌入密度与质量折中。[工程原文/根据上下文推断]

### 3.3 总体架构

系统分为三层。

1. **推理层（vLLM）**：加载私有模型与分词器；挂载 `InfoSamplingLogitsProcessor`（可选并列 KGW/SynthID 处理器）。  
2. **服务层（Console API）**：提供 `/api/login`、`/api/embed`、`/api/trace`、`/api/algorithms` 等接口；编排读文件、调 vLLM、写知识库与审计、保护规则写回。  
3. **表现层（Web）**：登录门禁、种印/溯源双页、保护规则勾选与专名填写、结论卡片。

种印数据流：

```text
上传文件 → 解析文本 →（可选）保护规则配置
        → 分配短 ID / 写入 KB 详情
        → vLLM 改写 + InfoSample 选词约束
        → 种印自检得 N种 → 保护片段对齐写回
        → 封装下载 + 审计落库
```

溯源数据流：

```text
上传文件 → 分词抽 bit → 解帧验 HMAC → 得短 ID 与 N检
        → 查 KB → 置信度 = N检/N种（或帧数阈值）→ 展示结论
```

上述流程与仓库文档 `docs/info-sampling.md`、`docs/protect-rules.md` 及 `server/app.py` 实现一致。[工程原文]

### 3.4 算法选型说明

验证台主路径采用 InfoSample（展示名「ai隐性信息印」）：在保持「检测无模型权重」的前提下，直接服务「短 ID + 知识库」业务溯源。KGW/SynthID 可作为对照或扩展挂载，但不作为当前控制台默认唯一展示算法。[工程原文]

设计上的关键取舍包括：（1）短 ID 入水印、详情进 KB，降低比特载荷；（2）帧内 HMAC 降低误读风险；（3）改写种印默认软偏保通顺，必要时硬掩码保可解；（4）默认改写后按规则写回关键字面，可选分段硬保护作对照；（5）控制台算法树当前仅暴露 InfoSample（展示名「ai隐性信息印」），KGW/SynthID 可作为推理侧并列处理器或相关工作对照，而非默认 UI 主路径。[工程原文]

---

## 第 4 章 核心算法设计

### 4.1 设计目标

InfoSample 的设计目标可概括为四点：将业务标识压缩为 16 bit 短 ID，细节进入知识库；帧内携带 HMAC，降低偶然对齐误报为「他方 ID」的风险；写入过程可与改写式 Chat Completions 工作流结合；提供可解释置信度，即上传检出相对种印自检的比值。[工程原文]

核心主张可表述为：在私有化推理链路上，通过「可认证短帧 + 非连续信息化采样 + 自检基线置信度」，可以把生成式水印从存在性检测扩展为可查询的业务溯源。[根据上下文推断]

### 4.2 帧结构

单帧共 36 bit，布局为：

```text
[version 4bit][id 16bit][hmac16 16bit]
```

其中 `version` 为载荷版本（当前实现为 1）；`id` 为业务短 ID，取值范围 0–65535；`hmac16` 为基于密钥与 `(version, id)` 的 SHA-256 HMAC 截断至 16 bit，用于认证。帧可在长文本中循环重复嵌入；解码端对重复帧可做按位多数票后再验 HMAC，以缓解局部噪声。[工程原文]

该设计将「容量」与「可认证性」显式折中：16 bit ID 足以索引本地知识库中的种印记录，同时把渠道、用户、时间等可变长信息移出比特流，避免为提高容量而过度牺牲文本质量。

### 4.3 非连续信息化采样写入

对生成步 \(t\)，算法执行如下步骤（与 `docs/info-sampling.md` 及 vLLM 侧 `InfoSamplingLogitsProcessor` 一致）。[工程原文]

1. 取上文窗长 \(h\)（默认 4）的 token 序列；  
2. 计算 \(seed = H(secret, window)\)；若 \(seed \bmod m = 0\)（默认 \(m=2\)）则跳过本步（不写 bit），以降低嵌入密度；  
3. **低熵门控（可选）**：若下一步分布熵低于阈值（默认约 \(0.5\) nats，可用环境变量关闭），则本步不加偏，以减少对公式、必出词等低熵位置的扰动；  
4. 否则按待写 bit 将词表动态分为两个筐：默认 **软偏**（对目标筐 logits 加 \(\delta\)，改写种印常用）；`WM_INFO_HARD=1` 时改为 **硬掩码**，仅允许从目标筐采样，优先保证可解；  
5. **位分配**：默认 `position`（按 `seed` 映射到帧内 bit 槽位，解码端对重复写入做按位多数票后再验 HMAC）；另保留旧版 `stream`（顺序循环整帧）以兼容对照。

伪随机分筐需与 Python 侧逻辑移位语义一致。工程文档指出：若 vLLM 侧 PRF 误用有符号右移，会导致约四分之一比特反相，表现为「可读 bit 很多、分数恒为 0」。实现上要求使用无符号右移以匹配 `_mix64`。[工程原文]

### 4.4 检测与置信度

检测流程如下。[工程原文]

1. 用同一密钥与窗参数从文本 token 序列抽取 bit 流；  
2. 滑窗搜索 36 bit 帧，验证 HMAC，统计有效帧数 \(N_{\text{检}}\) 与主导 ID；  
3. 种印结束立即对输出自检，记录 \(N_{\text{种}}\) 作为基线；  
4. 置信度定义为

\[
\mathrm{confidence}=\frac{N_{\text{检}}}{N_{\text{种}}}
\]

当无自检基线时，退化为相对当前窗估计的比值；  
5. 判定规则：置信度不低于阈值（默认 0.5），或有效帧数不少于 2（适应轻度删改后比例下降但仍有认证帧的情况）。

面向用户的结论可分档：高置信提示检出本方种印文件；中等提示可能有改动；低但仍检出提示可能被大幅删改；未检出则提示非本方或信号破坏殆尽。[工程原文]

单元测试验证了：帧往返与错误密钥拒绝；合成 token 流可解出正确 ID；置信度在给定 \(N_{\text{种}}\) 时严格等于 \(N_{\text{检}}/N_{\text{种}}\)；多数票可在噪声帧上恢复合法 HMAC。[工程原文]

### 4.5 改写通顺与保护规则

改写式种印会改变字面。系统默认采用「整篇一次改写」以保持行文通顺，再按保护规则将原文中的受保护片段对齐写回，避免数字、标题、专名被采样噪声改坏。[工程原文]

可勾选类型模板包括：数字（含形如 \(\gamma=0.25\) 的赋值）；成对符号内容（如（）《》『』）；公式与数学符号；英文专名与缩写。用户还可手填专有名词列表（顿号、逗号或换行分隔）作为精确字面量保护。可选环境变量 `WM_REWRITE_STITCH=1` 启用分段硬保护：专名保持通常更稳，但通顺度往往下降，供对比实验使用。[工程原文]

### 4.6 种印自检与知识库协同

种印并非「调用一次改写即结束」。实现上在 vLLM 返回改写文本后，立即用与溯源相同的分词、抽 bit 与解帧流程做自检：若解出的主导 ID 与本次分配的短 ID 一致，则将有效帧数记为 \(N_{\text{种}}\) 并写回知识库；若自检得到 0 帧，则向操作者返回明确告警，提示检查 logits processor 挂载与分词器配置。该机制避免把「理论可嵌入帧数」误当作「实际可解帧数」，使后续置信度分母具有可复核含义。[工程原文]

知识库以短 ID 为键保存种印详情（自动模式通常包含种印人、文件名与时间；手动模式保存用户填写内容）以及 \(N_{\text{种}}\)。溯源时先解出候选 ID，再读取对应记录：若库中存在该 ID，则用其 \(N_{\text{种}}\) 计算置信度并附加详情；若库中不存在，则仍可报告「解出了带合法 HMAC 的 ID」，但提示可能非本台种印或库未同步。[工程原文]

### 4.7 与 KGW 的关系

InfoSample 与 KGW 同属「生成时干预采样」家族，但优化目标不同：KGW 优化统计可检出性；InfoSample 优化短消息可恢复性与业务闭环。私有化验证系统以 InfoSample 为主路径，KGW 作为相关工作与潜在对照基线。[工程原文]

---

## 第 5 章 系统实现

### 5.1 模块划分

| 模块 | 路径 | 职责 |
|------|------|------|
| 验证 API | `server/app.py` | 登录、种印、溯源、算法列表、状态探针 |
| 算法注册 | `server/algorithms/` | InfoSample 等 handler |
| 编解码 | `server/algorithms/info_codec.py` | 帧、HMAC、抽 bit、解码 |
| 知识库 | `server/algorithms/info_kb.py` | 短 ID ↔ 详情 / \(N_{\text{种}}\) |
| vLLM 客户端 | `server/vllm_client.py` | Chat Completions + 扩展参数 |
| 保护规则 | `server/protect_rules.py`、`rewrite_protect.py` | 规则模板与写回 |
| 前端 | `web/` | 控制台 UI |
| 部署 | `deploy/console`、`deploy/vllm` | systemd 单元与环境变量示例 |
| 工具箱 | `MarkLLM/` | 水印处理器与检测辅助 |

[工程原文]

### 5.2 种印接口实现要点

`POST /api/embed` 接收算法标识、上传文件、种印内容模式、可选短 ID，以及保护规则勾选与自定义专名。服务端流程为：鉴权 → 解析文件 → `rules_from_ui` → 分配或指定短 ID → 经 vLLM 改写并启用信息化采样 → 自检写入 \(N_{\text{种}}\) → 返回预览、Base64 下载、通知文案与元数据；同时将成败写入 `embed_logs`。[工程原文]

当自检有效帧为 0 时，接口返回明确提示：需确认 vLLM 已挂载 `InfoSamplingLogitsProcessor` 且分词器可用；在自检成功前，溯源置信度缺少可靠基线。该设计把运维故障暴露在业务反馈中，避免「看似种印成功、实际无信号」。[工程原文]

### 5.3 溯源接口实现要点

`POST /api/trace` 解析文本后调用 InfoSample 溯源逻辑，返回是否检出、分数、详情与 `record_id`；前端解析为徽章、摘要、ID 卡片、种印信息与检测参数标签。溯源不在页面展示密钥。[工程原文]

扩展路径：`POST /api/trace-image` 对截图/照片做 OCR 后再走文本溯源；`POST /api/trace-text` 支持对 OCR 文本手工修正后重溯。工程约束明确：OCR 错字会降低可解性，图片链路结果应与纯文本实验分表记录，避免混报。[工程原文]

### 5.4 安全与审计

会话由 `SessionMiddleware` 与 `WM_SESSION_SECRET` 管理；管理员账号由 `WM_ADMIN_USER` / `WM_ADMIN_PASSWORD` 初始化写入数据库；审计表记录种印人、时间、文件、载荷、成功或失败原因等；业务密钥 `WM_INFO_SECRET` 必须在生成与检测端保持一致。[工程原文]

### 5.5 部署实现

`ai-wm-vllm.service` 负责模型与 logits processors；`ai-wm-console.service` 负责验证台（默认端口 4399）；配置集中于 `/etc/ai-wm/console.env` 等文件，与业务 Agent 进程解耦，便于单独重启与排障。[工程原文]

### 5.6 界面实现要点

顶栏品牌为「ai隐性信息印」，并提供种印/溯源切换。种印区包含上传、自动或手动种印内容、短 ID、不可改写规则；溯源区以结构化结论展示检出状态、置信度与知识库信息。[工程原文]

### 5.7 vLLM 改写客户端与长度预算

`server/vllm_client.py` 负责构造 Chat Completions 请求。系统提示词要求完整、通顺地改写全文，保留章节结构与论述逻辑，并尽量原样保留公式、数字与成对符号内文字；同时关闭部分推理模型的 thinking 输出，避免「只有思维链、没有正文」。对长文档，客户端按字符数粗估所需 completion token，在下限与安全上限之间取预算，降低「改写中途被截断导致帧不完整」的概率。[工程原文]

当 `watermark=info` 时，客户端向请求附加信息化相关扩展参数（如载荷比特串与短 ID），由已挂载的 `InfoSamplingLogitsProcessor` 在采样环路中消费。默认路径在整篇改写完成后，再调用保护规则对齐写回；若启用分段硬保护，则按受保护片段切分，仅对非保护段落请求改写并拼接。[工程原文]

### 5.8 保护规则与写回实现

保护规则由内置类型包、自定义字面量与可选正则组成。验证台勾选映射到 `numbers`/`assign`、`brackets`、`latex`/`math`、`latin_terms` 等内置包，并与页面手填专名合并。写回策略避免把占位符直接塞进提示词（因含水印采样易破坏占位符），而是在改写后依据原文受保护片段做对齐恢复；分段模式下对保护段直接保留原文。该设计体现「通顺优先、关键字面可回退」的工程折中。[工程原文]

### 5.9 文件编解码与算法注册

上传文件经 `server/files/codec.py` 解析为纯文本并记录扩展名，种印结果按原扩展名写回，以支持 txt/md/docx 工作流。算法层通过注册表将 `InfoSample` 等标识映射到 handler 工厂，便于后续扩展对照算法而不改动路由层。前端请求 `/api/algorithms` 获取可展示算法树，与后端注册保持一致。[工程原文]

---

## 第 6 章 测试与实验

> 本章区分两类证据：仓库内单元/接口测试为已实现结果；服务器端端到端定量指标当前填入 **`[模拟]` 流程演示数据**（见 `experiment_log.md`「模拟设定说明」），**非正式实测**，投稿前必须替换。

### 6.1 测试环境

| 项目 | 配置 |
|------|------|
| 模型 | 私有化 Qwen 系列（文档示例：Qwen3.8-27B-W4A16；模拟演示假设已挂载） |
| 推理 | vLLM，OpenAI 兼容 API（示例端口 8888） |
| 验证台 | FastAPI（示例端口 4399） |
| 关键参数 | \(h=4\)，`skip_mod=2`，默认软偏（`WM_INFO_HARD=0`；可改为硬掩码），`alloc=position`，置信度阈值 \(0.5\) |
| 样本量（演示） | \(n=12\) 篇中文短文 `[模拟]` |

[工程原文 / 模拟设定]

### 6.2 功能测试用例

下列用例区分两类证据：**仓库自动化测试已支撑的接口/性质**（定性可写），与**端到端观感**（下表端到端栏为模拟演示）。[工程原文]

| 用例 | 步骤 | 预期 | 证据类型 |
|------|------|------|----------|
| 登录 | 正确/错误口令 | 仅正确口令进入；`/api/me` 反映会话 | 已有：`tests/test_api.py` |
| 算法列表 | `GET /api/algorithms` | 种印方式下仅启用 InfoSample（展示名「ai隐性信息印」） | 已有：`test_api` / `test_registry` |
| 未登录种印 | 直接 `POST /api/embed` | 返回 401 | 已有：`test_embed_requires_login` |
| 自动种印内容 | 自动模式种印 | KB/审计含用户·文件名·时间等信息 | 协议已有；端到端观感 `[模拟]` 按设定可写入 KB |
| 短 ID | 指定 0–65535 | 溯源 ID 一致 | 编解码单测可核；原件链一致率见 E2 `[模拟]` |
| 原件溯源 | 种印下载再上传 | 检出；置信度接近种印自检基线（允许分词重切损失） | E2 表 `[模拟]` |
| 保护规则 | 勾选数字并填写专名 | 写回后数字/专名保持改善 | 规则/写回单测已有；保持率见 E5 `[模拟]` |
| 文件编解码 | txt/md/docx 往返 | 扩展名与正文可还原 | 已有：`tests/test_codec.py` |
| 图片溯源（可选） | 上传截图 → OCR → 溯源 | 需登录；OCR 错字会降低可解性 | 已有接口单测；定量勿与纯文本混报 |

[工程原文]

### 6.3 算法有效性实验（含模拟演示表）

对应 `experiment_log.md` 中 E1–E4。下表数字均为 **`[模拟]`**，回溯至实验日志「模拟设定说明」；**禁止**删标冒充实测。[主张 C9 / 模拟演示]

**实验 A / E1：自检基线。** 统计种印返回的 \(N_{\text{种}}\)。处理器挂载正确且密钥/ALLOC/分词器一致时，应显著大于 0；若恒为 0，优先排查 processor 挂载、PRF 右移语义、`WM_INFO_ALLOC` 一致性，并可临时提高硬掩码或关闭低熵门控做对照排查。[工程]

**实验 B / E2：原件再溯源。** 记录置信度 \(N_{\text{检}}/N_{\text{种}}\) 与分档文案。完好件在模拟演示中置信度偏高、接近自检基线。[模拟演示]

**实验 C / E3：轻度编辑。** 删句或同义替换后，\(N_{\text{检}}\) 与置信度下降；模拟演示中多数样本仍 \(\ge 2\) 有效帧，对应「有改动」类分档。[模拟演示]

**实验 D / E4：错密钥。** 使用错误 `WM_INFO_SECRET` 时，应无法通过 HMAC 解出合法本方 ID。该性质已由单元测试支撑；端到端模拟复测与之一致。[工程 / 模拟演示]

| 实验 | 指标 | 结果（流程演示；非正式实测） |
| --- | --- | --- |
| E1 自检基线 | \(N_{\text{种}}\)（均值/最小） | 均值 \(9.4\) / 最小 \(5\)（\(n=12\)）`[模拟]` |
| E2 原件再溯源 | 置信度、短 ID 一致率 | 置信度均值 \(0.93\)（\(0.86\)–\(0.98\)）；检出 \(12/12\)；短 ID 一致 \(12/12\) `[模拟]` |
| E3 轻度编辑 | \(N_{\text{检}}\)、分档结论 | 删句：\(N_{\text{检}}\) 均值 \(4.2\)、置信度 \(0.46\)、分档「中等/有改动」；同义替换：\(N_{\text{检}}\) \(3.1\)、置信度 \(0.35\)、\(\ge 2\) 帧比例 \(10/12\) `[模拟]` |
| E4 错密钥 | HMAC 失败 / 无合法本方 ID | 端到端 \(8/8\) 无合法本方 ID `[模拟]`（单元层已定性通过） |

### 6.4 文本质量与保护规则对比

对应 E5。对比三组：无保护整篇改写；整篇改写 + 规则写回；分段硬保护（`WM_REWRITE_STITCH=1`）。评价指标：假想 Likert 通顺度、专名/数字保持率、溯源成功率。下表为模拟演示：规则写回保持率优于无保护；分段硬保护保持率最高但通顺度与溯源略降——**趋势仅供演示，须实测替换**。[建议 / 模拟演示]

> 脚注：以下为流程演示用模拟数据，非正式实测。

| 条件 | 专名/数字保持率 | 通顺度（Likert） | 溯源成功率 |
| --- | --- | --- | --- |
| 无保护整篇改写 | \(62\%\) `[模拟]` | \(3.9\) `[模拟]` | \(83\%\)（\(10/12\)）`[模拟]` |
| 改写 + 规则写回 | \(94\%\) `[模拟]` | \(3.6\) `[模拟]` | \(83\%\)（\(10/12\)）`[模拟]` |
| 分段硬保护（可选） | \(98\%\) `[模拟]` | \(3.2\) `[模拟]` | \(75\%\)（\(9/12\)）`[模拟]` |

### 6.5 已有自动化测试结论

针对 `tests/test_info_codec.py` 的单元测试表明：合法帧可往返且错误密钥校验失败；`stream` / `position` 两种位分配下合成 token 流可恢复目标 ID；在提供种印自检帧数时，置信度精确等于 \(N_{\text{检}}/N_{\text{种}}\)；多数票机制可在部分比特翻转后恢复合法帧；无符号右移与 Python `_mix64` 语义一致。[工程原文]

针对验证台与保护链路的测试进一步表明：未登录调用种印被拒绝；算法注册树仅暴露 InfoSample；保护规则可由 UI 勾选与自定义专名组装；对齐写回可修复被改写破坏的数字与成对符号片段；txt/md/docx 编解码可往返。[工程原文] 上述结论均为**性质级/接口级**证据，支撑「实现按设计工作」。端到端检出率、保持率与通顺度分数见 §6.3–6.4 的 `[模拟]` 表，**不得**与单测性质混称为实测。[模拟演示]

### 6.6 结果分析与讨论

1. 信息化帧与知识库将「检测」扩展为「业务溯源」，更贴近私有化审计需求。[工程原文]  
2. 硬约束提升可解性，但可能放大局部用词生硬；保护写回可缓解关键字面损伤。模拟演示表中规则写回保持率高于无保护，符合工程预期量级，但仍须实测确认。[工程原文 / 模拟演示]  
3. 轻度编辑在模拟演示中降低置信度但仍常可检出有效帧；重度改写仍会削弱信号。系统定位为溯源与审计基础层；强对抗场景需叠加语义指纹、纠错码或多密钥等机制。[建议 / 模拟演示]  
4. 分词器必须与生成端一致；跨模型迁移需重新对齐密钥域与词表划分。[工程原文]  
5. **诚实边界：** 本章定量仅服务流程闭环演示；定稿前必须用 `experiment_log.md` 实测替换全部 `[模拟]` 单元格。

---

## 第 7 章 总结与展望

### 7.1 工作总结

本文围绕面向生成式大模型的文本水印系统，完成了需求分析、总体设计、InfoSample 算法落地、验证台与部署实现，并给出功能与有效性测试方案及**模拟演示**定量表。系统在私有化 vLLM 链路上形成「种印—自检—溯源—审计」闭环，并以可配置保护规则缓解改写式种印的字面损伤。相对仅回答「是否含水印」的经典统计水印，本系统把可认证短 ID 与知识库查询纳入同一验证台，更贴近政企溯源业务。**第 6 章定量趋势仅为流程演示，不能当作实测表明。**[工程原文 / 模拟演示]

### 7.2 不足与展望

1. **鲁棒性**：面向重度改写、回译与裁剪仍不足，可引入纠错编码、多密钥或语义级水印增强。  
2. **保护泛化**：类型规则无法覆盖全部中文专名，可结合术语表与命名实体识别。  
3. **评测体系**：须先用真实服务器测替换全部 `[模拟]` 表，再补充公开基准、自动化质量指标与与 KGW/SynthID 的同条件定量对比。  
4. **多模型与多租户**：扩展密钥域隔离、密钥轮换、细粒度权限与审计报表。  
5. **产品化合规**：完善操作留痕、导出报表与密钥托管流程。

[建议]

---

## 参考文献

> 仅列锁表条目；格式按学院 GB/T 7714 终校。L2/L5 页码未全核前勿作关键句唯一依据。

[1] KIRCHENBAUER J, GEIPING J, WEN Y, et al. A Watermark for Large Language Models[C]//Proceedings of the 40th International Conference on Machine Learning. PMLR, 2023: 17061-17084.（锁表 L1；arXiv:2301.10226）

[2] KIRCHENBAUER J, GEIPING J, WEN Y, et al. On the Reliability of Watermarks for Large Language Models[C]//Proceedings of the 41st International Conference on Machine Learning. PMLR, 2024.（锁表 L2；页码待 PDF 终校）

[3] PAN L, LIU A, HE Z, et al. MarkLLM: An Open-Source Toolkit for LLM Watermarking[C]//Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing: System Demonstrations. ACL, 2024: 61-71. DOI: 10.18653/v1/2024.emnlp-demo.7.（锁表 L3）

[4] DATHATHRI S, SEE A, GHAHRAMANI Z, et al. Scalable watermarking for identifying large language model outputs[J]. Nature, 2024. DOI: 10.1038/s41586-024-08025-4.（锁表 L4；SynthID-Text）

[5] ZHAO X, ANANTH P, LI L, et al. Provable Robust Watermarking for AI-Generated Text[C]//International Conference on Learning Representations, 2024.（锁表 L5；Unigram；作者与页码待 PDF 终校）

[6] vLLM Project. Easy, fast, and cheap LLM serving for everyone[EB/OL]. https://github.com/vllm-project/vllm.（锁表 L6）

[7] FastAPI Project. FastAPI documentation[EB/OL]. https://fastapi.tiangolo.com/.（锁表 L7）

[8] AI-invisible-watermarking 工程文档：`docs/info-sampling.md`、`docs/server-verify.md`、`docs/protect-rules.md`、`docs/vllm-standalone.md`。（锁表 L8）

---

## 致谢

（模拟·待填）请按学校要求撰写。可感谢指导教师、实验室同学、提供私有化算力与运维支持的老师或单位等。

---

## 附录 A 主要环境变量

| 变量 | 含义 |
|------|------|
| `WM_BACKEND=vllm` | 使用 vLLM 后端 |
| `VLLM_BASE_URL` | 推理服务地址 |
| `VLLM_INFO_ENABLE` | 启用信息化种印请求 |
| `WM_INFO_SECRET` | HMAC / 分组密钥 |
| `WM_INFO_WINDOW_SIZE` / `WM_INFO_SKIP_MOD` | 窗长 / 跳步模 |
| `WM_INFO_HARD` | 硬掩码开关（`0` 软偏默认；`1` 硬约束） |
| `WM_INFO_ALLOC` | 位分配：`position`（默认）/ `stream` |
| `WM_INFO_ENTROPY_THRESHOLD` | 低熵门控阈值；`0` 关闭 |
| `WM_INFO_CONFIDENCE_THRESHOLD` | 置信度判定阈值（默认 \(0.5\)） |
| `WM_REWRITE_CANDIDATES` / `WM_REWRITE_CHUNK_CHARS` | 改写候选数 / 分块上限 |
| `WM_INFO_KB_PATH` | 知识库路径 |
| `WM_ADMIN_USER` / `WM_ADMIN_PASSWORD` | 控制台管理员 |
| `WM_REWRITE_STITCH` | 可选分段硬保护 |

[工程原文]

## 附录 B 核心接口一览

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/login` | 登录 |
| POST | `/api/logout` | 退出 |
| GET | `/api/me` | 当前用户 |
| GET | `/api/algorithms` | 算法树 |
| POST | `/api/embed` | 种印 |
| GET | `/api/embed-logs` | 种印审计列表 |
| POST | `/api/trace` | 溯源（文件） |
| POST | `/api/trace-image` | 图片 OCR 后溯源 |
| POST | `/api/trace-text` | 纯文本溯源（可手工修正 OCR） |
| GET | `/api/status` | 运行指纹 |

[工程原文]

## 附录 C 作者补全清单

- [ ] 学校封面、独创性声明、目录页（Word 中可自动生成目录域）— 抬头现为「（模拟·待填）」
- [ ] 学号、姓名、指导教师、完成日期（勿保留模拟占位投稿）
- [ ] 第 6 章：**用实测替换全部 `[模拟]` 表**，并附截图（种印页、溯源结论、systemd 状态）
- [ ] 与无水印改写、KGW 的同条件定量对比
- [ ] 参考文献按学院模板终校；L1/L3/L4 **人勾蕴含**
- [ ] 英文摘要请导师或同学润色
- [ ] 致谢正文

---

## 写作元信息（不进入正式打印稿时可删除）

- **核心主张**：私有化场景下，用可认证短帧 + 信息化采样 + 自检置信度，可把生成式水印做成可查询的业务溯源验证台。  
- **证据已有**：仓库实现、文档、编解码单元测试。  
- **证据状态**：E1–E5 已填 `[模拟]` 演示数；**待实测替换** + 人蕴含/终审。  
- **投稿状态**：全流程草稿 + 模拟数；**不可投**。  
- **技能依据**：research-writing-skill（不编造数据、章节修辞）；office-academic-skill（DOCX 交付）。
