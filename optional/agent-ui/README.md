# optional/agent-ui — 可选浏览器执行器

**非主路径。** 论文写作协议在仓库根 [`../../workflows/`](../../workflows/)。  
本目录仅在你需要「网页九步对话台」时使用。

```bash
# 仓库根
cp .env.example .env   # 按需填 Key；勿提交
cd optional/agent-ui/agent-server
npm start
# → http://127.0.0.1:8787
```

说明：[`agent-server/README.md`](agent-server/README.md)。UI 源码在 [`ui/`](ui/)。  
换 Provider 不换写作纪律；纪律以 `workflows/` + 根目录 `AGENTS.md` 为准。
