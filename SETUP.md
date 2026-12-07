# 环境配置（可选）

主路径（写论文工作流）**不需要**本页。仅当使用 `optional/paperqa2-probe` 或 `optional/agent-ui` 时配置。  
协议入口：[`workflows/WF0-九步总流程.md`](workflows/WF0-九步总流程.md)。

## 密钥

```bash
cp .env.example .env
# 编辑 .env；勿提交、勿贴进聊天
```

| 用途 | 变量 |
| --- | --- |
| PaperQA2 / 通用 LLM | `OPENAI_API_KEY` 或 `ANTHROPIC_API_KEY` |
| 检索限额（可选） | `SEMANTIC_SCHOLAR_API_KEY`、`OPENALEX_MAILTO` |
| Agent UI（可选） | 同上；见 `optional/agent-ui/` |

## PaperQA2（可选，WF4）

```bash
cd optional/paperqa2-probe
# 自备 PDF 到 papers/；创建 venv 并安装 requirements.txt
# 仓库根 .env 填好 Key 后：
.venv/bin/python run_q2.py
```

无 Key 时可用 NotebookLM 做库内问答，等价满足 WF4「有据再写」纪律。

## 本地探针脚本（可选）

```bash
python3 scripts/check_env.py
python3 scripts/run_local_probes.py   # arXiv + OpenAlex，无需 LLM Key
```

产出请写到 `paper_project/outputs/`，不要当作 `workflows/` 协议。

## Overleaf / XeLaTeX

结构样例：`overleaf_infosample/`（仅源文件）。课题稿放 `paper_project/latex/`。
