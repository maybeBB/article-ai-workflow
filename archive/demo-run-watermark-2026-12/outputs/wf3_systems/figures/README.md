# 第 6 章模拟图（Origin 风格对照）

> **诚实说明：** 本目录 PNG/PDF **不是** OriginLab 本体导出。本机未安装可调用的 Origin / OriginLab，图由 `plot_origin_like_sim.py`（matplotlib）按 Origin 默认论文观感近似绘制。数据全部为 `[模拟]`，非正式实测。

## 生成的图

| 文件 | 内容 |
| --- | --- |
| `origin-like-sim-e2-confidence.png/.pdf` | E2 原件再溯源置信度柱状图 |
| `origin-like-sim-e3-edit-ncheck.png/.pdf` | E3 编辑前后 \(N_{\text{检}}\) / 置信度分组柱（带误差棒） |
| `origin-like-sim-e5-protect-rules.png/.pdf` | E5 保护规则保持率 / 通顺度 / 溯源对比 |

## 打开方式

- 文件管理器进入本目录，双击 `.png` 预览；或用任意图片查看器 / PDF 阅读器打开对应文件。
- 绝对路径前缀：`/home/maybe/桌面/ai论文工具/paper_project/outputs/wf3_systems/figures/`

## 若在 Windows OriginLab 中出图（可选）

1. 打开 Origin，**File → Import → Single ASCII**（或拖入工作表）。
2. 分别导入同目录 CSV：
   - `sim_e2_confidence.csv`
   - `sim_e3_edit_ncheck.csv`
   - `sim_e5_protect_rules.csv`
3. 选中数据列 → **Plot → Column / Bar**（需要误差棒时勾选 Y Err）。
4. 在 **Plot Details** 中：白底、四边坐标框、图例框、刻度朝内，接近默认论文风格。
5. **File → Export Graphs** 导出 PNG/PDF；文件名建议带 `originlab` / `sim`，图注保留 `[模拟]`。

## 重新生成近似样张

```bash
cd "/home/maybe/桌面/ai论文工具/paper_project/outputs/wf3_systems/figures"
uv venv .venv-plot && uv pip install --python .venv-plot/bin/python matplotlib numpy
.venv-plot/bin/python plot_origin_like_sim.py
```

数据来源：`paper_project/experiments/logs/experiment_log.md` 与稿件第 6 章。
