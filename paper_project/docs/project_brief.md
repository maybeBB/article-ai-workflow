# 课题简报（最小配置）

> 依据工程：`/home/maybe/Work/agent-guard/AI-invisible-watermarking`  
> 本课题槽位：`paper_project/` · 执行子 WF：**WF3**（系统/毕设）挂九步 4–7

## 基本信息

- **工作标题（中/英）：**  
  - 中：面向生成式大模型的文本水印系统设计与实现  
  - 英：Design and Implementation of a Text Watermarking System for Generative Large Language Models
- **目标文体：** □ 开题/组会综述（偏 WF1） □ 会议短文（偏 WF2） ☑ 系统/毕设（偏 WF3） □ 投稿合并（WF5）
- **领域关键词（3–8 个）：** 大语言模型；隐性水印；私有化部署；文本溯源；信息化采样；vLLM；验证系统
- **一句话贡献：** 在私有化 vLLM 链路上，用可认证短帧（InfoSample）+ 知识库 + FastAPI 验证台，把生成式水印从「是否检出」做成可查询的业务溯源闭环，并提供保护规则写回以缓解改写式种印的字面损伤。
- **明确不声称（不能写）：**  
  - 未跑通的端到端检出率 / 通顺度分数 / 与 KGW·SynthID 的同条件定量对比数字  
  - 强对抗改写下仍稳健（稿中仅作展望）  
  - 清单外文献细节；仓根示范/水印样稿数字

## 材料位置

- 代码/工程仓库路径：`/home/maybe/Work/agent-guard/AI-invisible-watermarking`（槽位内软链：`paper_project/docs/engineering_repo`）
- PDF / 笔记库：`docs/info-sampling.md`、`docs/server-verify.md`、`docs/protect-rules.md`、`docs/vllm-standalone.md`
- 已有大纲或旧稿：`docs/本科毕业论文-面向生成式大模型的文本水印系统设计与实现.md` → 已导入 `paper_project/outputs/wf3_systems/manuscript.md`

## 智能体约束（可留给 Agent）

- 禁止编造实验数字与未核文献。
- 定量结果未测一律 `[待实测]`。
- 示范目录 `outputs/`（仓根）与水印样稿**不是**本课题数据源。
- 系统主张须能在 `server/`、`MarkLLM/`、`docs/`、`tests/` 核对。
