#!/usr/bin/env python3
"""Origin-like style demo plots from [模拟] experiment data. Not OriginLab itself."""

from __future__ import annotations

from pathlib import Path

import matplotlib.pyplot as plt
import matplotlib as mpl
from matplotlib import font_manager
import numpy as np

OUT = Path(__file__).resolve().parent

# Prefer CJK fonts so Chinese labels render (Noto / Droid on this machine)
_CJK_CANDIDATES = [
    "Noto Sans CJK SC",
    "Noto Serif CJK SC",
    "Noto Sans CJK JP",
    "Droid Sans Fallback",
    "WenQuanYi Micro Hei",
]
_available = {f.name for f in font_manager.fontManager.ttflist}
_cjk = next((n for n in _CJK_CANDIDATES if n in _available), None)
if _cjk is None:
    for path in (
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
        "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf",
    ):
        if Path(path).exists():
            font_manager.fontManager.addfont(path)
            _cjk = font_manager.FontProperties(fname=path).get_name()
            break
_font_family = [_cjk, "DejaVu Sans"] if _cjk else ["DejaVu Sans"]

# Approximate Origin default paper look: white bg, full axes box, inward ticks
mpl.rcParams.update(
    {
        "figure.facecolor": "white",
        "axes.facecolor": "white",
        "axes.edgecolor": "black",
        "axes.linewidth": 1.0,
        "axes.grid": False,
        "axes.spines.top": True,
        "axes.spines.right": True,
        "axes.spines.bottom": True,
        "axes.spines.left": True,
        "xtick.direction": "in",
        "ytick.direction": "in",
        "xtick.top": True,
        "ytick.right": True,
        "font.family": "sans-serif",
        "font.sans-serif": _font_family,
        "axes.unicode_minus": False,
        "font.size": 11,
        "axes.labelsize": 12,
        "axes.titlesize": 12,
        "legend.fontsize": 10,
        "legend.frameon": True,
        "legend.edgecolor": "black",
        "legend.fancybox": False,
        "pdf.fonttype": 42,
        "ps.fonttype": 42,
        "savefig.dpi": 300,
        "savefig.bbox": "tight",
        "savefig.facecolor": "white",
    }
)

# Origin-ish categorical colors (print-friendly)
C_BLACK = "#1a1a1a"
C_GRAY = "#7a7a7a"
C_BLUE = "#2F5B9A"
C_RED = "#C44E52"
C_GREEN = "#4C8C4A"


def _caption(ax, text: str) -> None:
    ax.text(
        0.0,
        -0.18,
        text,
        transform=ax.transAxes,
        ha="left",
        va="top",
        fontsize=9,
        color="#333333",
        wrap=True,
    )


def fig_e2_confidence() -> None:
    # Per-sample confidence [模拟] consistent with mean≈0.93, range 0.86–0.98
    conf = np.array(
        [0.96, 0.91, 0.94, 0.88, 0.97, 0.92, 0.86, 0.95, 0.93, 0.98, 0.90, 0.94]
    )
    x = np.arange(1, len(conf) + 1)
    mean = conf.mean()
    fig, ax = plt.subplots(figsize=(6.2, 3.8))
    ax.bar(x, conf, width=0.72, color=C_BLUE, edgecolor="black", linewidth=0.6, label="样本置信度")
    ax.axhline(mean, color=C_RED, linestyle="--", linewidth=1.2, label=f"均值 {mean:.2f}")
    ax.axhline(0.5, color=C_GRAY, linestyle=":", linewidth=1.0, label="阈值 0.5")
    ax.set_xlabel("样本编号 (n=12)")
    ax.set_ylabel(r"置信度 $N_{\mathrm{检}}/N_{\mathrm{种}}$")
    ax.set_title("E2 原件再溯源置信度 [模拟]")
    ax.set_ylim(0, 1.05)
    ax.set_xticks(x)
    ax.legend(loc="lower right")
    _caption(ax, "图注：[模拟] 非实测；均值≈0.93，范围 0.86–0.98；检出与短 ID 一致均为 12/12。")
    fig.subplots_adjust(bottom=0.28)
    for ext in ("png", "pdf"):
        fig.savefig(OUT / f"origin-like-sim-e2-confidence.{ext}")
    plt.close(fig)


def fig_e3_ncheck() -> None:
    labels = ["原件\n(E2基线)", "删句后", "同义替换后"]
    n_mean = np.array([8.7, 4.2, 3.1])
    n_sem = np.array([0.35, 0.40, 0.38])  # 演示用 SEM，非实测
    conf_mean = np.array([0.93, 0.46, 0.35])
    conf_sem = np.array([0.01, 0.04, 0.05])

    x = np.arange(len(labels))
    w = 0.36
    fig, ax1 = plt.subplots(figsize=(6.2, 3.8))
    bars1 = ax1.bar(
        x - w / 2,
        n_mean,
        w,
        yerr=n_sem,
        color=C_BLUE,
        edgecolor="black",
        linewidth=0.6,
        capsize=3,
        error_kw={"elinewidth": 0.9, "ecolor": "black"},
        label=r"$N_{\mathrm{检}}$ 均值",
    )
    ax1.set_ylabel(r"$N_{\mathrm{检}}$（有效帧数）")
    ax1.set_ylim(0, 11)

    ax2 = ax1.twinx()
    bars2 = ax2.bar(
        x + w / 2,
        conf_mean,
        w,
        yerr=conf_sem,
        color=C_RED,
        edgecolor="black",
        linewidth=0.6,
        capsize=3,
        error_kw={"elinewidth": 0.9, "ecolor": "black"},
        label="置信度均值",
    )
    ax2.set_ylabel("置信度")
    ax2.set_ylim(0, 1.05)
    # twin axis: keep Origin-like box feel
    for side in ("top", "right"):
        ax2.spines[side].set_visible(True)

    ax1.set_xticks(x)
    ax1.set_xticklabels(labels)
    ax1.set_title("E3 编辑前后 $N_{\\mathrm{检}}$ / 置信度对比 [模拟]")
    # Combined legend
    handles = [bars1, bars2]
    labels_l = [h.get_label() for h in handles]
    ax1.legend(handles, labels_l, loc="upper right")
    _caption(
        ax1,
        "图注：[模拟] 非实测；删句 $N_{检}$=4.2 / 置信度 0.46；同义替换 $N_{检}$=3.1 / 置信度 0.35。",
    )
    fig.subplots_adjust(bottom=0.28)
    for ext in ("png", "pdf"):
        fig.savefig(OUT / f"origin-like-sim-e3-edit-ncheck.{ext}")
    plt.close(fig)


def fig_e5_protect() -> None:
    labels = ["无保护\n整篇改写", "改写+\n规则写回", "分段硬保护"]
    keep = np.array([62, 94, 98])
    fluency = np.array([3.9, 3.6, 3.2])
    trace = np.array([83, 83, 75])
    # 演示用误差棒（非实测）
    keep_err = np.array([4.0, 2.5, 1.5])
    flu_err = np.array([0.2, 0.2, 0.25])
    tr_err = np.array([8.0, 8.0, 10.0])

    x = np.arange(len(labels))
    w = 0.25
    fig, ax1 = plt.subplots(figsize=(6.8, 3.9))
    b1 = ax1.bar(
        x - w,
        keep,
        w,
        yerr=keep_err,
        color=C_BLUE,
        edgecolor="black",
        linewidth=0.6,
        capsize=3,
        error_kw={"elinewidth": 0.9, "ecolor": "black"},
        label="专名/数字保持率 (%)",
    )
    b2 = ax1.bar(
        x,
        trace,
        w,
        yerr=tr_err,
        color=C_GREEN,
        edgecolor="black",
        linewidth=0.6,
        capsize=3,
        error_kw={"elinewidth": 0.9, "ecolor": "black"},
        label="溯源成功率 (%)",
    )
    ax1.set_ylabel("百分比 (%)")
    ax1.set_ylim(0, 115)

    ax2 = ax1.twinx()
    b3 = ax2.bar(
        x + w,
        fluency,
        w,
        yerr=flu_err,
        color=C_RED,
        edgecolor="black",
        linewidth=0.6,
        capsize=3,
        error_kw={"elinewidth": 0.9, "ecolor": "black"},
        label="通顺度 Likert (1–5)",
    )
    ax2.set_ylabel("Likert (1–5)")
    ax2.set_ylim(0, 5.5)

    ax1.set_xticks(x)
    ax1.set_xticklabels(labels)
    ax1.set_title("E5 保护规则保持率 / 通顺度 / 溯源对比 [模拟]")
    handles = [b1, b2, b3]
    ax1.legend(handles, [h.get_label() for h in handles], loc="upper left", ncol=1)
    _caption(
        ax1,
        "图注：[模拟] 非实测；规则写回保持率优于无保护；分段硬保护保持率最高但通顺度/溯源略降。",
    )
    fig.subplots_adjust(bottom=0.28)
    for ext in ("png", "pdf"):
        fig.savefig(OUT / f"origin-like-sim-e5-protect-rules.{ext}")
    plt.close(fig)


def main() -> None:
    fig_e2_confidence()
    fig_e3_ncheck()
    fig_e5_protect()
    print("Wrote Origin-like [模拟] figures to", OUT)


if __name__ == "__main__":
    main()
