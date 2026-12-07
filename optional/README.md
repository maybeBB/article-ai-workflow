# optional/ — 可选附件（非主路径）

本仓库中心是 [`../workflows/`](../workflows/)。本目录是可选工具，**不是**发布主卖点。

| 目录 | 说明 |
| --- | --- |
| [`agent-ui/`](agent-ui/) | 浏览器九步对话台（`agent-server` + `ui`）；需本机服务与 API Key |
| [`paperqa2-probe/`](paperqa2-probe/) | WF4 本地 RAG 探针；自备 PDF；`.venv` 勿提交 |

启动 Agent UI：

```bash
cp .env.example .env   # 仓库根，按需填 Key；勿提交
cd optional/agent-ui/agent-server && npm start
# http://127.0.0.1:8787
```

他人用 IDE Agent 写论文时：**不必**安装本目录。
