# 主张清单（Claim Checklist）

> 依据工程起草；**人已批准** C1–C8、C10（2026-12-08）。  
> C9：已用 **`[模拟]`** 数填表，**待替换为实测**；不得标 `ALIGNED`。

## 图例

| 标记 | 含义 |
| --- | --- |
| `[文献]` | 已核 DOI/arXiv，论断需能被原文支撑 |
| `[工程]` | 来自本方实现/仓库/笔记，须可在材料中核对 |
| `[待核]` | 尚未锁文献或未核对，**正文不得当已证使用** |
| `[待实测]` | 需要实验数字，当前禁止填写具体值 |
| `[模拟]` | 流程演示用数字，**非正式实测**；须保留标记直至实测替换 |

### 证据对齐（可选列；人填终裁）

| 取值 | 含义 |
| --- | --- |
| `□未评` | 默认；尚未做主张–证据对齐 |
| `ALIGNED` | 主张强度与现有证据匹配 |
| `OVERSTATED` | 主张强于证据（需改弱或补证） |
| `NOT_SUPPORTED` | 现有材料不支撑该主张 |

约定：`[待实测]` / 仅有 `[模拟]` 的主张 **不得**标 `ALIGNED`。Agent 可提议标签，**不可终裁**。

## 主张表

| ID | 主张（一句话） | 类型 | 绑定来源（题名/DOI/代码路径） | 证据对齐 | 状态 |
| --- | --- | --- | --- | --- | --- |
| C1 | 生成式统计水印（以 KGW 为代表）可在采样阶段嵌入可检测偏置，且检测端可不依赖模型权重。 | `[文献]` | L1 Kirchenbauer et al. ICML 2023；arXiv:2301.10226 | □未评 | ☑ 已批准 |
| C2 | MarkLLM 提供 LLM 水印算法统一实现与评测工具箱（本仓复刻并对接）。 | `[文献]`+`[工程]` | L3 MarkLLM EMNLP 2024 Demo；`MarkLLM/` | □未评 | ☑ 已批准 |
| C3 | 本系统采用「vLLM 推理层 + FastAPI 服务层 + Web 表现层」分层，种印/溯源与业务 Agent 解耦。 | `[工程]` | `server/app.py`、`docs/server-verify.md`、`./wm` | □未评 | ☑ 已批准 |
| C4 | InfoSample 将 version+16bit ID+16bit HMAC 编为可重复 36bit 帧，经上下文哈希驱动的非连续词表二分写入选词；溯源仅需密钥与分词器恢复短 ID 后查 KB。 | `[工程]` | `docs/info-sampling.md`、`server/algorithms/info_codec.py`、`server/algorithms/info_sampling.py`、`server/vllm_plugins/info_sampling_logits_processor_for_vllm.py` | □未评 | ☑ 已批准 |
| C5 | 置信度定义为 \(N_{\text{检}}/N_{\text{种}}\)（上传检出有效帧 / 种印自检有效帧）；另有帧数阈值与多数票解码路径。 | `[工程]` | `docs/info-sampling.md`、`tests/test_info_codec.py`、`tests/test_info_sampling.py` | □未评 | ☑ 已批准 |
| C6 | 验证台提供登录会话、种印/溯源 API、算法注册表、SQLite 审计、JSON 知识库、txt/md/docx 编解码与 systemd/`./wm` 部署。 | `[工程]` | `server/`、`docs/vllm-standalone.md`、`tests/test_api.py` 等 | □未评 | ☑ 已批准 |
| C7 | 保护规则（数字/成对符号/公式/英文专名/自定义专名）可在改写种印后写回，缓解字面损伤。 | `[工程]` | `docs/protect-rules.md`、`server/protect_rules.py`、`server/rewrite_protect.py` | □未评 | ☑ 已批准 |
| C8 | 单元测试覆盖帧往返、错误密钥 HMAC 失败、多数票与置信度定义等性质。 | `[工程]` | `tests/test_info_codec.py`、`tests/test_info_sampling.py` | □未评 | ☑ 已批准 |
| C9 | 服务器端端到端原件再溯源置信度、轻度编辑鲁棒性、保护规则保持率/通顺度对比等定量结果。 | `[模拟]`（待实测替换） | `experiment_log.md` E1–E5；`manuscript.md` §6.3–6.4 | □未评（模拟相关） | ☑ 已用模拟数填表；**待实测替换** |
| C10 | SynthID-Text 面向生产环境的可扩展文本水印（作相关工作对照，不作本系统主路径结论）。 | `[文献]` | L4 Nature 2024；DOI 10.1038/s41586-024-08025-4 | □未评 | ☑ 已批准 |

## 明确禁止写入正文的内容

- 删掉 `[模拟]` 标记、把演示数写成「实测表明 / 服务器测得」
- 未读原文的二手转述（尤其 L2 Reliability、L5 Unigram 页码未终校前不当强引用）
- 正文提及锁表未收录算法的细节（如 DiPmark）
- 把仓根示范产出写成「本课题实测」

## Agent 建议对齐（非终裁；证据对齐列仍为 □未评）

> 详见 `paper_project/outputs/wf3_systems/claim_trace.md`。人勾选后可把下表抄入「证据对齐」列。

| ID | 建议 | 理由（一句） |
| --- | --- | --- |
| C2–C8 | `ALIGNED` | 可在 `server/`、`tests/`、`docs/` 核对实现与性质 |
| C1、C10 | 暂保持未评 | 文献存在性已抽检，**蕴含须人勾**后再评 |
| C9 | **禁止 `ALIGNED`** | 仅有 `[模拟]`；实测替换前保持未评或注明模拟 |

## 批准记录

- 批准人：课题负责人（会话确认）
- 日期：2026-12-08
- 备注：批准 C1–C8、C10；C9 本轮按用户指示填入模拟演示数，**仍非实测批准**；投稿前须实测 + 人终审。
