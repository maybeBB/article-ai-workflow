# 九步论文 Agent 服务（可插拔 Provider）

写作协议在仓库根 [`AGENTS.md`](../AGENTS.md)；本目录只负责**执行器**。  
换 Cursor / Codex / Claude / 代理 API，只换 Provider，不换九步纪律。

## 架构

```text
浏览器 ui/  --SSE/JSON-->  agent-server  --Provider-->  OpenAI / Custom / Anthropic / Codex / Cursor
                              │
                              └─ 系统提示 = AGENTS.md + 当前九步 + 表单槽位
```

- **不是**接管 IDE 里正在聊的那个窗口。
- Cursor / Codex 为**可选依赖**；缺包时不影响 `openai` / `custom`。
- API Key **只**写仓库根 `.env`，永不进前端打包或 git。

## 最短启动

```bash
# 1. 配置密钥（任选其一通路）
cp .env.example .env   # 在仓库根
# 编辑 .env：至少填 OPENAI_API_KEY（P0 推荐）

# 2. 启动服务
cd agent-server
npm start
# → http://127.0.0.1:8787

# 3. 浏览器打开
# http://127.0.0.1:8787/   （推荐，同源）
# 或 file:// …/ui/index.html（会请求 127.0.0.1:8787）
```

UI 内「Provider 设置」选择执行器；左侧九步 + 底部输入框发送后走 `/api/chat` 真调用。

## Provider 一览

| ID | 说明 | 配置 | 依赖 |
| --- | --- | --- | --- |
| `openai` | OpenAI Chat Completions（流式） | `OPENAI_API_KEY`；可选 `OPENAI_BASE_URL`、`AGENT_MODEL` | 无（Node 内置 fetch） |
| `custom` | 任意 OpenAI 兼容端点 | `CUSTOM_API_KEY` 或复用 `OPENAI_API_KEY` + Base URL | 无 |
| `anthropic` | Claude Messages API（流式） | `ANTHROPIC_API_KEY`；可选 `ANTHROPIC_MODEL` | 无 |
| `codex` | Codex SDK 或本机 `codex` CLI | 本机 Codex 登录 / 凭据 | 可选 `npm i @openai/codex-sdk` |
| `cursor` | Cursor SDK 本地 Agent | `CURSOR_API_KEY` | 可选 `npm i @cursor/sdk`（Node ≥ 22.13） |

默认 Provider：`AGENT_PROVIDER=openai` 或 UI 保存的 `config.local.json`（已 gitignore）。

## 他人用 Codex（非 Cursor）

1. Clone 本仓；复制 `.env.example` → `.env`（Codex CLI 登录通常不必填 OpenAI Key，但也可改用 `openai`）。
2. （可选）`cd agent-server && npm i @openai/codex-sdk`，或确保 `codex` 在 PATH。
3. `npm start` → 打开 UI → 设置选 **codex**（或直接用 **openai** 更稳）。
4. 对话协议仍注入 `AGENTS.md`；课题材料放 `paper_project/`。

## 他人只用代理 / DeepSeek 等

1. `.env` 填 `OPENAI_API_KEY` + `OPENAI_BASE_URL=https://你的代理/v1`
2. UI 选 `openai` 或 `custom`，填模型 ID
3. `npm start`

## API

| 方法 | 路径 | 作用 |
| --- | --- | --- |
| GET | `/api/health` | Provider 健康检查（不含密钥） |
| GET/POST | `/api/config` | 读写非密钥偏好（provider/model/baseUrl） |
| POST | `/api/chat` | SSE 流式：`text` / `status` / `error` / `done` |

## 降级

服务未开或 Provider 失败时：UI「复制给 IDE Agent」把当前步上下文拼成提示词，粘贴到 Cursor / Codex / Claude Code 等。

## 限制

- IDE 当前聊天窗无法被网页直接接管。
- Cursor/Codex 可选包未装时，对应 Provider 显示未就绪，其它通路仍可用。
- 本地 Agent（Cursor SDK / Codex）可能改仓库文件；请先提交或备份 `paper_project/`。
- 本服务不代替人工验引蕴含与实测数字。
