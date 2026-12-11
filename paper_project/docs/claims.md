# 主张清单（Claim Checklist）

> 复制到 `paper_project/docs/claims.md`。每条主张必须绑定来源类型；**人批准后** Agent 才可按清单写稿。  
> **本轮备注：** 演示稿范围——C1–C8、C10 按工程可核对内容写入正文；C9 仅允许 `[模拟]` 表；证据对齐保持 □未评；**人闸未过，不可投**。

## 图例

| 标记 | 含义 |
| --- | --- |
| `[文献]` | 已核 DOI/arXiv，论断需能被原文支撑 |
| `[工程]` | 来自本方实现/仓库/笔记，须可在材料中核对 |
| `[待核]` | 尚未锁文献或未核对，**正文不得当已证使用** |
| `[待实测]` | 需要实验数字，当前禁止填写具体值 |

### 证据对齐（可选列；人填终裁）

| 取值 | 含义 |
| --- | --- |
| `□未评` | 默认；尚未做主张–证据对齐 |
| `ALIGNED` | 主张强度与现有证据匹配 |
| `OVERSTATED` | 主张强于证据（需改弱或补证） |
| `NOT_SUPPORTED` | 现有材料不支撑该主张 |

约定：`[待实测]` **不得**标 `ALIGNED`。Agent 可提议标签，**不可终裁**。

## 主张表

| ID | 主张（一句话） | 类型 | 绑定来源（题名/DOI/代码路径） | 证据对齐 | 状态 |
| --- | --- | --- | --- | --- | --- |
| C1 | 系统采用「独立 vLLM 推理 + FastAPI 验证台 + Web 控制台」分层，种印/溯源经 HTTP 对接、进程解耦。 | `[工程]` | `README.md`；`server/app.py`；`deploy/console/`；`docs/vllm.md` | □未评 | □ 草稿 · **演示可写**（待人批） |
| C2 | InfoSample 将 16 bit 短 ID + 截断 HMAC 编入 36 bit 可重复帧，经上下文哈希非连续写入采样。 | `[工程]` | `docs/info-sampling.md`；`server/algorithms/info_codec.py`；`MarkLLM/watermark/info_sample/` | □未评 | □ 草稿 · 演示可写 |
| C3 | 溯源端可不加载业务模型权重，仅依赖密钥、分词器与算法恢复短 ID，再查知识库得种印详情。 | `[工程]` | `info_codec.py`；`info_kb.py`；`POST /api/trace` | □未评 | □ 草稿 · 演示可写 |
| C4 | 置信度定义为 \(N_{\text{检}}/N_{\text{种}}\)（种印自检帧数为分母），判定可用阈值或有效帧数门槛。 | `[工程]` | `docs/info-sampling.md`；`tests/test_info_codec.py` | □未评 | □ 草稿 · 演示可写 |
| C5 | 保护规则（数字/成对符号/公式/拉丁专名/自定义）可在改写后对齐写回，缓解字面损伤。 | `[工程]` | `server/protect_rules.py`；`rewrite_protect.py`；`docs/protect-rules.md` | □未评 | □ 草稿 · 演示可写 |
| C6 | 验证台提供登录会话、种印审计（SQLite）、算法注册表与 txt/md/docx 编解码。 | `[工程]` | `server/app.py`；`server/db.py`；`server/files/`；`server/algorithms/registry.py` | □未评 | □ 草稿 · 演示可写 |
| C7 | KGW 等生成式绿名单水印可作存在性检测基线与相关工作对照，非本验证台默认业务主路径。 | `[文献]`+`[工程]` | L1 Kirchenbauer 2023；`kgw_rewrite.py`（对照，默认不暴露） | □未评 | □ 草稿 · 演示可写 |
| C8 | MarkLLM 工具箱为本仓算法复刻与检测组件基础；验证台业务编排在 `server/`。 | `[文献]`+`[工程]` | L2 Pan et al. arXiv:2405.10051；`MarkLLM/` | □未评 | □ 草稿 · 演示可写 |
| C9 | 端到端原件溯源置信度、轻度编辑后 \(N_{\text{检}}\)、保护规则保持率等定量结果。 | `[待实测]` | `experiment_log.md` E1–E5；正文表仅 `[模拟]` | □未评 | □ 草稿 · **仅模拟填表** |
| C10 | 单元测试覆盖帧往返、错密钥拒绝、置信度比值与多数票解码等路径（不替代真模型评测）。 | `[工程]` | `tests/test_info_codec.py`；`tests/test_info_sampling.py` 等 | □未评 | □ 草稿 · 演示可写 |

## 明确禁止写入正文的内容

- 将 `[模拟]` 数字写成已实测结论或删除标注
- 锁表外论文细节、编造 DOI/页码
- 把 `AgentDetection`、仓根示范、`archive/demo-run-*` 数字当作本课题实测
- 声称「已通过蕴含验引 / 可投稿」

## 批准记录

- 批准人：（待填）
- 日期：2026-12-11
- 备注：Agent 起草演示稿；**决策闸未过人批**。progress 标明「演示范围可写系统架构与协议，定量仅模拟」。不可投。
