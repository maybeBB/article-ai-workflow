# 如何迭代本项目（workflow-first）

本仓是**可复用论文工作流**。优化时以 [`workflows/`](workflows/) 为唯一演进源。

## 推荐循环

1. 用自己的课题按 WF0 / 某子 WF 跑一遍。  
2. 发现缺步骤、歧义、错误检查点。  
3. **直接修改**对应 `workflows/WF*.md`（必要时改 `workflows/README.md` 映射表一行）。  
4. 若重生 archify 图：覆盖 [`workflows/diagrams/nine-steps-cs-paper.html`](workflows/diagrams/nine-steps-cs-paper.html) 与/或 [`workflows/diagrams/nine-steps-tools-wf.html`](workflows/diagrams/nine-steps-tools-wf.html)，保持文件名稳定；可选同步 `docs/images/` 预览 PNG。  
5. （可选）薄更新 `README.md` / `AGENTS.md` / 总汇总 HTML 的**链接与一句话摘要**——不要再贴一份完整九步正文。

## 应改 / 不应改

| 应改（协议） | 不应改成「正式协议」 |
| --- | --- |
| `workflows/WF0-*.md`、`WF1`–`WF5` | `outputs/`、`paper_project/outputs/` 试跑与样稿 |
| `workflows/README.md` 映射表 | `archive/` 内历史材料 |
| `workflows/diagrams/` 稳定流程图 | 把优化只写进聊天记录或 HTML 长文而不改 WF |
| `templates/` 槽位字段（与 WF 输入对齐时） | 平行维护「UI 版九步」覆盖 WF |

## 可选组件

`optional/agent-ui/`、`optional/paperqa2-probe/`、`optional/prompts/` 是执行器/探针/短提示。主路径优化**不必**改它们；仅当路径或启动说明损坏时再修。  
借鉴外部项目的纪律（存在性、闸门、跟写≠证据等）应写入 `workflows/` / `templates/`；产品运行时与第三方 Skill **不进主路径**。  
陌生人冷启动勾选维护在 [`workflows/COLD_START_CHECKLIST.md`](workflows/COLD_START_CHECKLIST.md)（与 WF0/README 互链即可）。

## 不要做的事

- 不要把试跑数字写进 WF 当「标准结果」。  
- 不要提交 `.env`、密钥、`config.local.json`、`.venv`、`local/`、`.tools/`。  
- 不要另起一套与 `workflows/` 冲突的 Agent/UI 流程文档。

对外分享前见 [`SHARING.md`](SHARING.md)：槽位保持模板态；示范试跑只进 `archive/`。
