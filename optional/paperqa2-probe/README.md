# PaperQA2 本地探针

安装结果（2026-12-07）：`paper-qa==2026.8.12`，Python 3.12 venv，**安装成功**。

工作区级配置见 [`../../SETUP.md`](../../SETUP.md)、[`../../.env.example`](../../.env.example)。

## 目录

- `.venv/`：虚拟环境（uv + CPython 3.12）
- `requirements.txt`：`uv pip freeze` 锁定
- `papers/`：金标准材料（KGW PDF + InfoSample / 工程落地 / KGW 绿名单笔记）
- `run_q2.py`：对测试包 Q2 提问（需 LLM API Key；自动读工作区 `.env`）

## 无 Key 冒烟

```bash
python3 "../../scripts/smoke_paperqa_nokey.py"
```

## 跑通问答（缺 key 时会停在这里）

1. 编辑工作区根目录 `.env`，填写 `OPENAI_API_KEY=`（或 `ANTHROPIC_API_KEY=`），**不要**把真实 Key 贴进聊天。  
2. 运行：

```bash
cd "optional/paperqa2-probe"
.venv/bin/python run_q2.py
```

也可用：

```bash
.venv/bin/pqa ask -s papers "KGW 与 InfoSample 在载荷、检测输出、业务闭环上的三点差异是什么？"
```

## 探针结论（2026-12-07）

| 项 | 结果 |
| --- | --- |
| `uv` + Python 3.12 安装 | OK（`paper-qa==2026.8.12`，78 依赖） |
| `import paperqa` / `pqa` CLI | OK |
| 依赖链读 PDF | OK（`pypdf` 读出 KGW 26 页；摘要含 without-access 表述） |
| `Docs.aadd` / `ask` 完整 RAG | **阻塞**：默认调 OpenAI，本机无 `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` |
| 回答 Q2 且可追溯 | **待你在 `.env` 提供 API Key 后**跑 `python run_q2.py` |

结论：PaperQA2 **装得动、PDF 链可用**；要进日常栈还需配一个 litellm 能用的模型密钥。无密钥时优先用 NotebookLM（免费额度、上传即问）。
