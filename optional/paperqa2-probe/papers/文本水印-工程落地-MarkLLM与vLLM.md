---
created: 2026-11-13
tags: [ai, 水印, 工程, vllm, markllm]
---

# 文本水印-工程落地：MarkLLM 与 vLLM

← [[AI隐性水印]] · 相关 [[文本水印-多比特InfoSample]] · [[文本水印-改写式种印与保护规则]]

> [!abstract] 一句话
> 水印算法"跑通 demo"和"挂上线"之间隔着三件事：**把 logits 钩子接进推理服务、把密钥和参数通过请求传下去、让检测端在 CPU 上逐位复现生成端的随机数**。本文总结在私有化 vLLM 上复刻 MarkLLM 的工程做法与踩坑。

## 1. 断点在哪

MarkLLM 的官方用法是进程内 `LLM(..., logits_processors=[...])`——模型、采样、水印在同一个 Python 进程里。线上是另一套形态：

| 环节 | Demo | 线上服务 |
| --- | --- | --- |
| 采样钩子 | 进程内直接传 processor | 必须由 vLLM 启动参数加载插件 |
| 参数下发 | 构造 SamplingParams | 走 OpenAI 兼容 body 的 `vllm_xargs` |
| 检测端 | 同一进程、同一 tokenizer | 另一台机器、只有文本，需逐位对齐 |
| 失败表现 | 报错栈 | 只回一个空白 500，或"改写成功但溯源未检出" |

> [!warning] 最贵的误解
> 只调 Chat Completions、服务端没挂 processor：改写会成功、文字也通顺，但**一个水印位都没写**，溯源结果"未检出"。这不是算法问题，是部署问题。

## 2. MarkLLM 提供什么

清华 BPM，EMNLP 2024 Demo。定位是"算法超市 + 评测台"，不是服务端。

- **统一抽象**：`AutoWatermark.load(name, algorithm_config, transformer_config, tokenizer_config)`，配置由 `config/*.json` 驱动。
- **算法谱系**（20+）：KGW、Unigram、SWEET、UPV、EWD、SIR / X-SIR、DiPmark、Unbiased、TS、SynthID-Text、PF、MorphMark、Adaptive、SemStamp / k-SemStamp、EXP / EXPGumbel、EXP-Edit、ITS-Edit、IE、TextSeal、E2E-LLM-Watermark、DEW，另有 Watermark Stealing 攻击。
- **评测三视角、12 个工具**：

| 视角 | 工具 |
| --- | --- |
| 可检测性 | Fundamental、DynamicThresholdSuccessRate |
| 鲁棒性 | WordDeletion、SynonymSubstitution、ContextAwareSynonymSubstitution、GPTParaphraser、DipperParaphraser、RandomWalkAttack |
| 文本质量 | PPL、LogDiversity、BLEU、PassOrNotJudger、GPTDiscriminator |

- 数据集 `C4Dataset`；部分算法（E2E 等）需从 HF `Generative-Watermark-Toolkits` 另下权重到 `model/`。

**结论**：拿它做算法选型和离线评测很省事；上线必须自己补"服务端插件 + 检测对齐"两块。

## 3. 把 processor 挂进 vLLM

vLLM ≥ 0.28 支持在启动参数里按 FQCN 加载 logits processor：

```bash
vllm serve <model> --port 8888 \
  --logits-processors watermark.kgw.kgw_logits_processor_for_vllm:KGWLogitsProcessor
```

- FQCN 的模块路径要能被 Worker 进程 import：`PYTHONPATH` 含 MarkLLM 根目录，或把模块装进 vLLM 的 venv `site-packages`（仓库里有 `scripts/install-kgw-into-vllm-venv.sh`）。
- 多个 processor 用**逗号**分隔；脚本别用 `split(":")` 解析，否则 `module:Class` 会报 "too many values"。
- 改启动参数要重启 vLLM，会有短暂中断；权重不变，回滚就是去掉这个参数。

请求侧 vLLM 0.28 把业务参数放在 body 的 `vllm_xargs` 里，服务端映射到 `SamplingParams.extra_args`：

```json
{
  "model": "Qwen3-27B",
  "messages": [...],
  "temperature": 0.7,
  "vllm_xargs": {
    "kgw_enable": true,
    "kgw_gamma": 0.5,
    "kgw_delta": 2.0,
    "kgw_window_size": 1,
    "kgw_hash_key": 15485863
  }
}
```

> [!note] 插件要"只对开了开关的请求生效"
> 同一个 vLLM 实例还要服务普通业务。processor 必须检查 `kgw_enable` / `synthid_enable` / `info_enable`，否则全站输出都被偏置。

## 4. 三个"对齐"陷阱（最容易白干）

水印检测 = 用同样的密钥、同样的规则重算每个 token 的候选集合。**生成端和检测端只要有一处不一致，分数就恒为 0，而且看起来像"算法不灵"。**

| 陷阱 | 现象 | 根因 | 处理 |
| --- | --- | --- | --- |
| 随机数设备 | 生成端分数正常、CPU 检测恒 0 | GPU `torch.randperm` 与 CPU 的随机序列不同 | 生成端显式 `torch.Generator(device="cpu")` + `manual_seed(hash_key)`，与检测端一致 |
| 词表大小 | 绿名单整体错位、分数略高于随机但检不出 | vLLM logits 维度是 `padded_vocab_size`，HF tokenizer `len(tok)` 更小 | 处理器把实际 `vocab_size` 写握手文件 `/var/tmp/vllm_kgw_vocab_size`；检测端优先级：环境变量 → 握手文件 → HF config → `len(tok)` |
| 上下文窗 | 自检能检出，改从聊天接口取正文就检不出 | 处理器用 `prompt_ids + output_ids` 做窗，检测端只有 message 正文、没有 prompt | 只用已生成 token（`output_ids`）的最后 `window_size` 个做种子；前几个 token 不偏置（等价于 MarkLLM 的 prefix 跳过） |

握手文件放 `/var/tmp` 而不是 `/tmp`：systemd 的 `PrivateTmp` 会把 Worker 和 console 的 `/tmp` 隔离，双方看不见同一个文件。

## 5. 线上加固

旧版 MarkLLM processor 直接假设 `prompt_ids` 是 list，遇到 Qwen3-VL 这类多模态入口（`None` / tensor）会在 Worker 里抛 `TypeError`，API 侧只看到一个没有 message 的 500。加固要点：

- **宽容解析**：`_as_bool` / `_as_int_list` 接受 bool、字符串、None、tensor，坏值退回默认。
- **失败不挂业务**：`apply()` 整体 `try/except`，异常记 `logger.exception` 后返回**未修改的 logits**——水印失败最多是"没写进去"，不能把推理打挂。
- **实现 vLLM v1 接口**：`validate_params`、`__init__(vllm_config, device, is_pin_memory)`、`is_argmax_invariant() -> False`、`update_state(BatchUpdate)`；批处理里要处理 added / removed / moved（`MoveDirectionality.SWAP`）三类请求变化。
- **关 thinking**：Qwen3 种印请求固定 `chat_template_kwargs.enable_thinking=false`，否则 reasoning 占满 token 预算，正文为空。

## 6. 验证台架构

三层，水印能力与检测业务解耦：

```
Web 控制台 → FastAPI(:4399) → vLLM(:8888, 挂 logits processors)
                 ├─ SQLite 审计库（用户 / 种印记录）
                 └─ 知识库 JSON（短 ID → 详情）
```

| 层 | 职责 |
| --- | --- |
| 推理层 | vLLM + KGW / SynthID / InfoSample 插件；只负责"按约束采样" |
| 服务层 | 登录会话、文件解析、分配 ID、调改写、自检、写回、审计、溯源判定 |
| 控制台 | 种印 / 溯源两个入口，勾选保护规则、下载封装结果 |

- 种印：上传 → 解析 → 保护规则 → 分配 16-bit 短 ID 写知识库 → vLLM 改写（带水印约束）→ 自检得 `N种` → 保护片段写回 → 下载 + 审计入库。
- 溯源：上传 → 分词抽 bit → 解帧验 HMAC → 查知识库 → 算置信度 → 高 / 中 / 低 / 未检出。
- 部署单元：`ai-wm-vllm.service`（:8888）、`ai-wm-console.service`（:4399）；配置 `/etc/ai-wm/*.env`，业务密钥 `WM_INFO_SECRET` 生成与检测必须一致；管理口令首次启动落 SQLite，**默认口令必须改**。
- 烟测可切 `WM_BACKEND=local` + `facebook/opt-125m`，不必占 27B 显存。

> [!tip] 溯源不必加载大模型
> 检测只需要 tokenizer + 检测器，用一个占位模型对象即可，避免为了核验再占一份 27B 显存。前提是**分词器与生成端完全一致**（同模型同版本）。

## 7. 评测闭环（论文口径）

| 实验 | 做法 | 期望 | 不达标先查 |
| --- | --- | --- | --- |
| A 自检基线 | 种印后立刻用同密钥检测 | `N种` 显著 > 0 | processor 是否挂上、PRF 是否对齐 |
| B 原件再溯源 | 原样上传刚种印的文件 | `N检/N种` 接近 100%，> 85% 判"完好" | 分词器、词表、窗对齐 |
| C 轻度编辑 | 删句 / 同义替换后再检 | `N检` 下降，但 ≥ 2 帧仍可判"有改动" | 文本是否太短、帧是否够 |
| D 错密钥 | 换密钥检测 | HMAC 不过，解不出本方 ID | 密钥是否真的隔离 |

判读口径要写进报告：水印是**概率性证据尺**，证明出处不证明真伪；检测不到 ≠ 不是 AI 生成；强改写是所有 token 级方案的共同天花板。

## 8. 经验清单

1. **先验证"处理器真的生效"**：种印后立刻自检，`N种=0` 时不要怀疑算法，先查部署。
2. **检测端复现随机数**是这类方案的第一性要求，设备、种子、词表三者缺一不可。
3. **请求级开关**必须有，否则水印会污染同实例的普通业务。
4. 插件要**容错降级**：宁可漏写，不可 500。
5. 长文改写要核算 `max_tokens`，截断会直接毁掉种印（见 [[文本水印-改写式种印与保护规则]]）。
6. 密钥（`hash_key` / `WM_INFO_SECRET`）不进公开仓库、不进前端；水印提高溯源成本，但不是密码学防伪。

## 相关

- [[文本水印-多比特InfoSample]]——36-bit 帧、短 ID + 知识库的设计细节
- [[文本水印-改写式种印与保护规则]]——事后改写的流程与保真兜底
- [[文本水印-原理与攻防]]——KGW 统计量与无失真路线
- [[KGW绿名单水印]]——绿名单机制与超参
- [[文本水印-事后开源与复现条件]]——TextSeal 与本地复现硬性条件
