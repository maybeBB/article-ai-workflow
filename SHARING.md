# 分享本工作流给他人

本仓是 **workflow-first** 的论文写作协议，不是装好即用的 Agent 产品。接收方用自己的 IDE Agent（Cursor / Claude Code / Codex 等）读协议即可开跑。

## 你分享前（维护者）

1. **不要推送** `.env`、密钥、`local/`、`.tools/`、本机 venv。  
2. 确认 `paper_project/` 是**空白模板**（或接收方自己的课题），不是你的私稿。  
3. 试跑示范只放在 `archive/`（如 `demo-run-watermark-2026-12/`），并写明「不可当他人事实」。  
4. 推送前扫一眼：`git status`，无意外大文件 / 学校 Word 原件 / 个人路径软链。

可选自检：

```bash
# 不应出现在待提交列表
test ! -f .env || echo "WARN: .env present (should be ignored)"
git check-ignore -v .env local/ .tools/ .venv-docx/ >/dev/null

# 槽位应为模板态（无工程软链、outputs 仅占位）
ls paper_project/docs/ paper_project/outputs/
```

## 接收方怎么用（最短）

1. Clone 后打开工作区，读 [`README.md`](README.md) → [`workflows/WF0-九步总流程.md`](workflows/WF0-九步总流程.md)。  
2. 复制模板到 `paper_project/`（见 README「最短复用」）。  
3. **人**填简报 / 主张 / 锁表 / 实验计划。  
4. 粘贴 [`AGENTS.md`](AGENTS.md) 第 4 节开场词，指定从步骤 N 或 WFx 开始。  
5. 用 [`workflows/COLD_START_CHECKLIST.md`](workflows/COLD_START_CHECKLIST.md) 抽检 Agent 是否守闸门。

**主路径不需要** `optional/`、`.env`、学校 Word 模板。只有要跑 PaperQA / Agent UI 时才看 [`SETUP.md`](SETUP.md)。

## 建议对外说清的边界

| 可以 | 必须人做 / 禁止 |
| --- | --- |
| 按 WF 起草大纲与清单内正文 | 编造实验数字或清单外文献 |
| 存在性抽检辅助 | 用存在性代替蕴含；代勾终审 |
| 参考 `archive/` 示范结构 | 把示范 `[模拟]` 数写成自己的结果 |

## 推荐分发方式

- **Git 远程**（GitHub / 内网 Git）：只含协议 + 模板 + 文档图。  
- **压缩包**：先确认已忽略 `local/`、`.tools/`、`.venv*`、`.env` 后再打包。  
- 需要「长什么样」：指向 `archive/demo-run-watermark-2026-12/outputs/wf5_submission/`，并强调模拟标注。
