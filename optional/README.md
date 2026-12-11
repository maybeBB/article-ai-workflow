# optional/ — 可选附件（非主路径）

本仓库中心是 [`../workflows/`](../workflows/)。本目录是可选工具，**不是**发布主卖点。  
主推 vs 可选对照：[`../workflows/diagrams/nine-steps-tools-wf.html`](../workflows/diagrams/nine-steps-tools-wf.html)（一张图看全）· [`../workflows/diagrams/SUBWF_TOOLS.md`](../workflows/diagrams/SUBWF_TOOLS.md)（文字表）。

| 目录 | 说明 |
| --- | --- |
| [`agent-ui/`](agent-ui/) | 浏览器九步对话台（`agent-server` + `ui`）；需本机服务与 API Key |
| [`paperqa2-probe/`](paperqa2-probe/) | WF4 本地 RAG 探针；自备 PDF；`.venv` 勿提交 |
| [`prompts/`](prompts/) | 短提示词入口（润色/去 AI 味/审稿人视角）；属可选 Skills；非主路径 |

启动 Agent UI：

```bash
cp .env.example .env   # 仓库根，按需填 Key；勿提交
cd optional/agent-ui/agent-server && npm start
# http://127.0.0.1:8787
```

他人用 IDE Agent 写论文时：**不必**安装本目录。
