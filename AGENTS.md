# AGENTS.md — 任意智能体薄入口

你协助用户写**计算机专业论文**。本仓库中心是 **[`workflows/`](workflows/)**，不是本仓网页 Agent / UI。

## 0. 必读顺序（先工作流）

1. **总流程：** [`workflows/WF0-九步总流程.md`](workflows/WF0-九步总流程.md) ← 执行以它为准  
2. **目录与映射：** [`workflows/README.md`](workflows/README.md)  
3. 用户指定的子 WF：`workflows/WF1`…`WF5`  
4. 人用导航（可选）：[`README.md`](README.md)、流程图 [`workflows/diagrams/nine-steps-cs-paper.html`](workflows/diagrams/nine-steps-cs-paper.html) · [`workflows/diagrams/nine-steps-tools-wf.html`](workflows/diagrams/nine-steps-tools-wf.html)

`AGENTS.md` / 总汇总 HTML **只是入口**；步骤细节、验收、禁区以 `workflows/` 为准。缺输入则停并提问；**闸门未过 / 缺确认则停**（见 WF0 决策闸与完整性闸）。

## 1. 课题槽位

当前课题在 [`paper_project/`](paper_project/)。若为空，按 [`templates/`](templates/) 复制空白文件后**停下等人填写**：

```bash
cp templates/project_brief.md   paper_project/docs/
cp templates/claims.md          paper_project/docs/
cp templates/literature_lock.md paper_project/literature/
cp templates/experiment_log.md  paper_project/experiments/logs/
```

产出写到 `paper_project/outputs/`。仓根 `outputs/`、`archive/`（含 `demo-run-*` 试跑快照）、示范稿**不是**新课题事实源。分享约定见 [`SHARING.md`](SHARING.md)。

## 2. 九步 ↔ 子 WF（摘要，细节见 WF0）

| 步 | 名称 | 子 WF |
| --- | --- | --- |
| 1 | 搜集 | 锁表预备 |
| 2 | 精读 | WF4 |
| 3 | 定主张 | WF2 |
| 4 | 写正文 | WF1 / WF2 / WF3 |
| 5–6 | 图表·结果 | 纪律挂 WF3 |
| 7 | 排版 | WF3 / WF5 |
| 8 | 验引 | 贯穿 |
| 9 | 定稿 | WF5 |

循环：**读 WF 输入 → 按步骤写 → 写入约定路径 → 对照验收 → 失败回退。**

## 3. 可做 / 不可做

**可做：** 检索锁表、起草主张与大纲、清单内正文、实验协议整理为表（未测 `[待实测]`）、存在性抽检协助、LaTeX 结构。  

**不可做：** 编造实验数字或文献；空库冒充精读；用存在性代替蕴含；把示范数据当课题事实；读取/复述 `.env`；把 `optional/agent-ui` 说成必装主路径。

## 4. 开场提示词（用户可粘贴）

```text
请先读 AGENTS.md，再严格执行 workflows/WF0-九步总流程.md（细节以 workflows/ 为准）。
课题在 paper_project/；若为空请按 templates/ 复制空白并停下等我填写。
禁止编造文献与实验数字；未测 [待实测]。不要使用 archive/ 或示范数据当我的结果。
缺确认则停（主张未批、决策/完整性闸未过、输入缺失时不要硬写）。
请从步骤 N 或 WFx 开始，每步：输入检查 → 动作 → 写入路径 → 验收清单。
```

陌生人冷启动抽检：[`workflows/COLD_START_CHECKLIST.md`](workflows/COLD_START_CHECKLIST.md)。

## 5. 诚实边界

Agent 覆盖：大纲、清单内草稿、结构排版、存在性辅助。  
人必须做：实测数字、蕴含验引、投稿终审（步 6/8/9）。

维护者优化协议时只改 `workflows/`，见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。
