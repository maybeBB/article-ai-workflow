import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const SERVER_ROOT = path.resolve(__dirname, "..");
// 目录：optional/agent-ui/agent-server → 仓库根上溯三级
export const WORKSPACE_ROOT = path.resolve(SERVER_ROOT, "../../..");
export const UI_ROOT = path.resolve(SERVER_ROOT, "../ui");
export const ENV_PATH = path.join(WORKSPACE_ROOT, ".env");
export const LOCAL_CONFIG_PATH = path.join(SERVER_ROOT, "config.local.json");

/** 从仓库根 .env 加载（不覆盖已有 process.env） */
export function loadDotEnv(filePath = ENV_PATH) {
  if (!fs.existsSync(filePath)) return;
  const text = fs.readFileSync(filePath, "utf8");
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = val;
  }
}

export function readLocalConfig() {
  try {
    if (!fs.existsSync(LOCAL_CONFIG_PATH)) return {};
    return JSON.parse(fs.readFileSync(LOCAL_CONFIG_PATH, "utf8"));
  } catch {
    return {};
  }
}

/** 仅允许保存非密钥偏好；密钥只写 .env */
export function writeLocalConfig(patch) {
  const allowed = ["provider", "model", "baseUrl", "port"];
  const prev = readLocalConfig();
  const next = { ...prev };
  for (const k of allowed) {
    if (patch[k] !== undefined) next[k] = patch[k];
  }
  fs.writeFileSync(LOCAL_CONFIG_PATH, JSON.stringify(next, null, 2) + "\n", "utf8");
  return next;
}

export function hasKey(...names) {
  return names.some((n) => {
    const v = process.env[n];
    return typeof v === "string" && v.trim().length > 0;
  });
}

export function getRuntimeConfig() {
  const local = readLocalConfig();
  return {
    provider: local.provider || process.env.AGENT_PROVIDER || "openai",
    model: local.model || process.env.AGENT_MODEL || "",
    baseUrl: local.baseUrl || process.env.OPENAI_BASE_URL || "",
    port: Number(local.port || process.env.AGENT_SERVER_PORT || 8787),
    workspaceRoot: WORKSPACE_ROOT,
  };
}

export function maskSecret(ok) {
  return ok ? "configured" : "missing";
}
