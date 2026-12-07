import { createOpenAICompatProvider } from "./openai-compat.mjs";
import { anthropicProvider } from "./anthropic.mjs";
import { cursorProvider } from "./cursor.mjs";
import { codexProvider } from "./codex.mjs";

const openai = createOpenAICompatProvider({ id: "openai", label: "OpenAI" });
const custom = createOpenAICompatProvider({
  id: "custom",
  label: "Custom（OpenAI 兼容端点）",
});

export const providers = {
  openai,
  custom,
  anthropic: anthropicProvider,
  cursor: cursorProvider,
  codex: codexProvider,
};

export function getProvider(id) {
  const p = providers[id];
  if (!p) {
    throw Object.assign(new Error(`未知 provider: ${id}`), { code: "UNKNOWN_PROVIDER" });
  }
  return p;
}

export async function listProvidersHealth(cfg) {
  const out = [];
  for (const [id, p] of Object.entries(providers)) {
    try {
      const h = await p.health(cfg || {});
      out.push({ id, label: p.label, ...h });
    } catch (err) {
      out.push({
        id,
        label: p.label,
        ok: false,
        detail: err.message || String(err),
      });
    }
  }
  return out;
}
