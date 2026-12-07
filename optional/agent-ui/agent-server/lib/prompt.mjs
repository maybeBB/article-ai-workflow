import fs from "node:fs";
import path from "node:path";
import { WORKSPACE_ROOT } from "./config.mjs";

const AGENTS_PATH = path.join(WORKSPACE_ROOT, "AGENTS.md");

export function readAgentsMd(maxChars = 12000) {
  try {
    const text = fs.readFileSync(AGENTS_PATH, "utf8");
    if (text.length <= maxChars) return text;
    return text.slice(0, maxChars) + "\n\n…（AGENTS.md 已截断）";
  } catch {
    return "（未能读取 AGENTS.md，请按仓库协议：禁止编造文献与实验数字；未测标 [待实测]。）";
  }
}

/**
 * 统一写作协议系统提示：换智能体只换执行器，不换协议。
 */
export function buildSystemPrompt({ step, formSlots = {}, extra = "" } = {}) {
  const agents = readAgentsMd();
  const stepBlock = step
    ? [
        `## 当前九步位置：第 ${step.id} 步 · ${step.title}`,
        step.desc || "",
        step.rule ? `纪律：${step.rule}` : "",
        step.primary?.length
          ? `主推：\n${step.primary.map(([n, t]) => `- ${n} — ${t}`).join("\n")}`
          : "",
        step.out ? `产出：${step.out}` : "",
        step.check ? `验收：${step.check}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    : "（用户尚未选定步骤）";

  const slots = Object.entries(formSlots || {})
    .filter(([, v]) => String(v || "").trim())
    .map(([k, v]) => `### ${k}\n${String(v).trim()}`)
    .join("\n\n");

  return [
    "你是协助用户写计算机/工科论文的智能体执行器。",
    "写作纪律以本仓库 AGENTS.md 为准；换 Cursor / Codex / Claude / 其它模型时协议不变。",
    "",
    "硬约束：",
    "1. 禁止编造实验数字、检出率、消融、未跑通曲线。",
    "2. 禁止编造文献、DOI、会议名；清单外论文不进 related work。",
    "3. 未测结果一律写 [待实测]。",
    "4. 存在性探针 ≠ 蕴含；蕴含须人工读原文。",
    "5. 不要把仓根 outputs/ 水印示范数据当作用户课题事实。",
    "6. 缺输入则停并提问；每步尽量给出：输入检查 → 动作 → 写入路径 → 验收清单。",
    "",
    "课题材料约定目录：paper_project/docs/、literature/、experiments/logs/、outputs/、latex/。",
    "",
    "----- AGENTS.md -----",
    agents,
    "----- 当前步骤 -----",
    stepBlock,
    slots ? `----- 用户本步槽位 -----\n${slots}` : "----- 用户本步槽位 -----\n（空）",
    extra ? `----- 附加 -----\n${extra}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildUserPayload(message, { step, formSlots } = {}) {
  const parts = [String(message || "").trim()];
  if (step) {
    parts.push(`\n[上下文] 当前步骤 ${step.id}/${step.title || ""}`);
  }
  const filled = Object.entries(formSlots || {}).filter(([, v]) => String(v || "").trim());
  if (filled.length) {
    parts.push("[槽位摘要]");
    for (const [k, v] of filled) {
      const t = String(v).trim();
      parts.push(`- ${k}: ${t.length > 400 ? t.slice(0, 400) + "…" : t}`);
    }
  }
  return parts.join("\n");
}
