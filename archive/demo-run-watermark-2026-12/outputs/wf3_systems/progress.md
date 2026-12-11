# WF3 输入检查与进度报告

> 审计日期：2026-12-08（全流程草稿 + 模拟数轮）  
> 协议：`workflows/WF0` + `workflows/WF3_工程系统论文.md` + `workflows/WF5_端到端投稿合并.md`  
> 工程：`/home/maybe/Work/agent-guard/AI-invisible-watermarking`  
> **状态：全流程草稿+模拟数；待实测替换+人终审。不可投。**

---

## 1. 输入检查

| 检查项 | 路径 | 结论 |
| --- | --- | --- |
| 课题简报 | `paper_project/docs/project_brief.md` | ✅ 已填；文体=系统/毕设；工程软链存在 |
| 主张清单 | `paper_project/docs/claims.md` | ✅ C1–C8、C10 人已批准；C9=已用模拟数填表，待实测替换；证据对齐仍 □未评 |
| 文献锁表 | `paper_project/literature/literature_lock.md` | ✅ L1/L3/L4 多源确认；L2/L5 未查/页码待终校；蕴含仅有 Agent 建议 `[待人确认]` |
| 实验日志 | `paper_project/experiments/logs/experiment_log.md` | ✅ E1–E5 已填 `[模拟]` +「模拟设定说明」；非正式实测 |
| 正文工作稿 | `paper_project/outputs/wf3_systems/manuscript.md` | ✅ 第 6 章表已用模拟数；摘要/结论带「模拟演示」措辞 |
| WF5 轻量 | `paper_project/outputs/wf5_submission/` | ✅ 合并说明 + 投稿向整理稿；**未声称可投** |
| LaTeX 骨架 | `paper_project/latex/` | ✅ 自 `overleaf_infosample/` 拷贝结构 + README（正文链 md） |
| `.env` / 示范仓 | — | ✅ 本轮未读 `.env`；未采用仓根 `outputs/` 示范数；未 commit/push |

**决策闸（步 3）：已过**（批准范围内可写系统正文）。  
**完整性闸（步 8 蕴含）：未过**（人须勾选 L1/L3/L4；Agent 建议不算过闸）。  
**步 6 结果诚实：演示过闸、实测未过**（有 `[模拟]`，无正式实测）。  
**步 9 定稿闸：未过**（不可投）。

---

## 2. 当前九步位置

| 步 | 状态 | 说明 |
| --- | --- | --- |
| 1 搜集 | 部分完成 | 种子已入锁表 |
| 2 精读 | 未闭环 | L2/L5 待 PDF 终校 |
| 3 定主张 | ✅ | C1–C8、C10 已批 |
| 4 写正文 | ✅ 草稿 | `manuscript.md` 全稿 |
| 5 图表 | ✅ 模拟表位 | 数字为 `[模拟]` |
| 6 结果诚实 | 🔄 模拟闭环 | 待实测替换 |
| 7 排版 | 🔄 轻量 | `latex/` 骨架 + md 链 |
| 8 验引 | 卡点 | 存在性有抽检；蕴含未勾 |
| 9 定稿 | 未过 | 等人终审；**不可投** |

---

## 3. 本轮 Agent 动作

1. `experiment_log.md`：E1–E5 填合理量级模拟数，每格 `[模拟]`，并写「模拟设定说明」。  
2. `manuscript.md`：第 6 章填表；摘要/结论定量处加「模拟演示」；封面「（模拟·待填）」。  
3. `claims.md` / `claim_trace.md`：C9 改为模拟填表待实测；证据对齐对模拟主张保持未评。  
4. `literature_lock.md`：抽检演示行；蕴含 Agent 建议 + `[待人确认]`。  
5. WF5：`outputs/wf5_submission/` 合并说明 + 整理稿；`latex/` 结构与 README。  
6. 更新本文件与 wf3 `README.md`。

**未做：** 伪造 DOI；删 `[模拟]` 冒充实测；读 `.env`；commit/push；声称可投。

---

## 4. 封面等人填项

- [ ] 学校 / 学院 / 专业（现「模拟·待填」）  
- [ ] 学生姓名 / 学号 / 指导教师 / 完成日期  
- [ ] 致谢正文  
- [ ] 独创性声明 / 目录页（Word 终稿）

---

## 5. 仍须人做（投稿前硬门槛）

1. **实测替换**：跑通 E1–E5，写入真实数字与「原始日志路径」，去掉全部 `[模拟]`。  
2. **蕴含终裁**：读 L1/L3/L4 原文，在锁表勾选（勿把 Agent 建议当已勾）。  
3. **证据对齐终裁**：`claims.md` 列由人勾；C9 仅在实测后可考虑 `ALIGNED`。  
4. 填写封面真实信息；学院格式终校。

---

## 6. 建议下一步（一句）

先在真实 vLLM + 验证台上跑 E1–E2，把模拟数整体替换为实测日志路径可回溯的结果。
