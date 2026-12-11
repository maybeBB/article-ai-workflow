# 课题简报（最小配置）

> 复制到 `paper_project/docs/project_brief.md` 后填写。Agent 以此为准，勿默认沿用仓库示范课题。

## 基本信息

- **工作标题（中/英）：** 面向生成式大模型的文本水印系统设计与实现 / Design and Implementation of a Text Watermarking System for Generative LLMs
- **目标文体：** □ 开题/组会综述（偏 WF1） □ 会议短文（偏 WF2） ☑ 系统/毕设（偏 WF3） ☑ 投稿合并（WF5）
- **领域关键词（3–8 个）：** 大语言模型；隐性水印；私有化部署；文本溯源；信息化采样；vLLM；验证台
- **一句话贡献：** 在私有化 vLLM 推理链路上，将生成式水印从「是否含水印」扩展为「可认证短 ID + 知识库」业务溯源闭环，并落地验证台与保护规则。
- **明确不声称（不能写）：**
  - 未实测端到端检出率/鲁棒性数字（本稿表内仅 `[模拟]` 或 `[待实测]`）
  - 对抗强改写/回译的完备安全保证
  - AgentDetection 检测框架为本论文主贡献（仅同父仓兄弟项目，不写入本文系统边界）
  - 锁表外文献细节与编造 DOI

## 材料位置

- 代码/工程仓库路径（可选）：`/home/maybe/Work/agent-guard/AI-invisible-watermarking`（主工程）；兄弟仓 `/home/maybe/Work/agent-guard/vllm`（推理引擎，仅 HTTP 对接，非本文实现主体）
- **边界说明：** `agent-guard` 下另有 `AgentDetection/`（检测侧）、`offline-dist/`（离线打包）。本课题**选定** `AI-invisible-watermarking` 作为系统/毕设主工程：含 MarkLLM 复刻、InfoSample、验证台 `server/`、种印代理 `deploy/watermark/`、控制台 `deploy/console/`。
- PDF / 笔记库：工程内 `docs/info-sampling.md`、`docs/server-verify.md`、`docs/protect-rules.md`、`docs/references-for-thesis.md`；工程毕设草稿 `docs/本科毕业论文-面向生成式大模型的文本水印系统设计与实现.md`（结构参考，数字与主张须按本槽位纪律重对齐）
- 已有大纲或旧稿：同上工程草稿；**禁止**把 `archive/demo-run-*` 或仓根示范数当本课题实测

## 智能体约束（可留给 Agent）

- 禁止编造实验数字与未核文献。
- 定量结果未测一律 `[待实测]`；为跑通 PDF 填表须标 `[模拟]` 并声明非正式实测。
- 示范目录 `outputs/`（仓根）与水印样稿**不是**本课题数据源。
- 本次为演示稿：主张「待批/演示范围可写」；步 8 蕴含与步 9 终审由人完成；**不可投**。
- 不要读/复述 `.env`；不要 commit/push。
