# 主张 ↔ 工程路径抽检表（D4 / WF3 步 5）

> 日期：2026-12-08（更新：模拟数填表轮）  
> 约定：Agent **建议**证据对齐；人未终裁前 `claims.md` 列保持 `□未评`。  
> 仅有 `[模拟]` 的主张不得标 `ALIGNED`。

## 抽检总表

| ID | 主张摘要 | 类型 | 工程/文献核对点 | 核对结果 | Agent 建议标签 | 人终裁 |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | KGW 采样偏置 + 无权重检测 | `[文献]` | 锁表 L1；正文仅作原理/对照 | 锁表多源确认；**蕴含未勾**（仅有 Agent 建议 `[待人确认]`） | （文献）先存在性，待人蕴含后再评 | □未评 |
| C2 | MarkLLM 工具箱 + 本仓复刻对接 | `[文献]`+`[工程]` | L3；`MarkLLM/`；`MarkLLM/watermark/info_sample/` | 目录与 README 存在；处理器可挂 vLLM | 建议 `ALIGNED`（工程对接可核；文献蕴含仍待人） | □未评 |
| C3 | vLLM + FastAPI + Web 分层解耦 | `[工程]` | `server/app.py`、`server/vllm_client.py`、`web/`、`deploy/`、`./wm`、`docs/server-verify.md` | 三层与独立单元可核 | 建议 `ALIGNED` | □未评 |
| C4 | 36bit 帧 + 非连续二分写入 + KB 溯源 | `[工程]` | `docs/info-sampling.md`；`server/algorithms/info_codec.py`；`info_sampling.py`；`server/vllm_plugins/info_sampling_logits_processor_for_vllm.py` | 帧布局、skip、bucket、KB 路径一致；另含 position/stream、熵门控 | 建议 `ALIGNED` | □未评 |
| C5 | 置信度 \(N_{\text{检}}/N_{\text{种}}\)；帧阈值；多数票 | `[工程]` | `docs/info-sampling.md`；`tests/test_info_codec.py` | 定义与单测性质可核 | 建议 `ALIGNED` | □未评 |
| C6 | 登录/种印溯源 API/注册表/SQLite/KB/编解码/部署 | `[工程]` | `server/app.py` 等；`tests/test_api.py` 等 | 路由与模块可核 | 建议 `ALIGNED` | □未评 |
| C7 | 保护规则写回缓解字面损伤 | `[工程]` | `docs/protect-rules.md`；`server/protect_rules.py`；`rewrite_protect.py`；相关 tests | 类型包 + 专名 + 对齐写回可核 | 建议 `ALIGNED` | □未评 |
| C8 | 单元测试覆盖帧往返、错密钥、多数票、置信度 | `[工程]` | `tests/test_info_codec.py`；`tests/test_info_sampling.py` | 对应用例存在；**勿写覆盖率百分数** | 建议 `ALIGNED` | □未评 |
| C9 | 端到端定量（置信度/鲁棒/保持率等） | `[模拟]`（待实测） | `experiment_log.md` E1–E5；`manuscript.md` §6.3–6.4 | 已填模拟数且每格 `[模拟]`；**非正式实测** | **不得 `ALIGNED`**；保持未评 / 注明模拟 | □未评 |
| C10 | SynthID 作相关工作对照 | `[文献]` | 锁表 L4；`docs/synthid.md` | 控制台注册表仅暴露 InfoSample | （文献）待人蕴含 | □未评 |

## 功能/接口定性（支撑正文 §6.2，非 C9 定量）

| 性质 | 支撑测试（示例） | 可写进正文？ |
| --- | --- | --- |
| 未登录种印 → 401 | `tests/test_api.py::test_embed_requires_login` | ✅ 定性 |
| 登录 /me | `test_login_and_me` | ✅ 定性 |
| 算法树仅 InfoSample（展示名 ai隐性信息印） | `test_algorithms_*`；`registry.get_algorithm_tree` | ✅ 定性 |
| 帧往返 + 错密钥 HMAC 失败 | `test_frame_roundtrip_mac` | ✅ 定性 |
| 置信度 = N检/N种 | `test_decode_confidence_is_upload_over_plant_self_check` | ✅ 定性 |
| 多数票恢复噪声帧 | `test_decode_majority_recovers_noisy_frames` | ✅ 定性 |
| 保护规则 UI→规则包 | `test_rules_from_ui_*` | ✅ 定性 |
| 对齐写回数字/括号 | `test_align_restore_*` | ✅ 定性 |
| txt/md/docx 往返 | `tests/test_codec.py` | ✅ 定性 |
| 图片 OCR 溯源需登录 | `tests/test_trace_image.py` | ✅ 可作附录/实现扩展一句；无端到端检出率 |

## 禁区复查

| 项 | 结果 |
| --- | --- |
| 正文是否出现 DiPmark 等未锁算法细节 | manuscript 抽检：无 |
| 第 6 章是否出现无标记假百分数 | 定量均带 `[模拟]`；摘要/结论含「模拟演示」措辞 |
| 是否把仓根示范当本课题结果 | 否 |
| 是否声称可投 | 否（见 progress / wf5 合并说明） |

## 路径对照速查（复制用）

```text
server/app.py
server/algorithms/{info_codec,info_sampling,info_kb,registry}.py
server/vllm_plugins/info_sampling_logits_processor_for_vllm.py
server/{vllm_client,protect_rules,rewrite_protect,db,auth,files/codec}.py
MarkLLM/watermark/info_sample/
web/
deploy/
tests/test_{info_codec,info_sampling,api,protect_rules,rewrite_protect,codec,registry,auth_payload,vllm_client}.py
docs/{info-sampling,server-verify,protect-rules,vllm-standalone}.md
```
