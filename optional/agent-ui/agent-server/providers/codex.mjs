/**
 * Codex Provider：优先 @openai/codex-sdk；否则尝试本机 `codex` CLI。
 * 未安装时 health 标明骨架状态，不阻塞 openai/custom。
 */

import { spawn } from "node:child_process";
import { promisify } from "node:util";
import { access } from "node:fs/promises";
import { constants as fsConstants } from "node:fs";

let CodexMod = null;
let loadError = null;

async function loadSdk() {
  if (CodexMod || loadError) return;
  try {
    CodexMod = await import("@openai/codex-sdk");
  } catch (err) {
    loadError = err;
  }
}

async function whichCodex() {
  const candidates = [
    process.env.CODEX_BIN,
    "codex",
  ].filter(Boolean);
  // PATH lookup via `command -v`
  return await new Promise((resolve) => {
    const p = spawn("bash", ["-lc", "command -v codex"], { stdio: ["ignore", "pipe", "ignore"] });
    let out = "";
    p.stdout.on("data", (d) => (out += d));
    p.on("close", (code) => resolve(code === 0 ? out.trim() : null));
  }).then(async (found) => {
    if (found) return found;
    for (const c of candidates) {
      if (!c || c === "codex") continue;
      try {
        await access(c, fsConstants.X_OK);
        return c;
      } catch {
        /* continue */
      }
    }
    return null;
  });
}

export const codexProvider = {
  id: "codex",
  label: "OpenAI Codex（SDK / CLI）",
  async health() {
    await loadSdk();
    const cli = await whichCodex();
    if (!loadError && CodexMod) {
      return {
        ok: true,
        detail: "就绪 · @openai/codex-sdk（需本机已登录 Codex / 有效凭据）",
        needs: {},
      };
    }
    if (cli) {
      return {
        ok: true,
        detail: `就绪 · CLI ${cli}（非流式完整输出）`,
        needs: {},
      };
    }
    return {
      ok: false,
      detail:
        "未安装：npm i @openai/codex-sdk，或安装 Codex CLI 并登录。亦可改用 openai/custom provider。",
      needs: { package: true },
    };
  },
  async *sendMessage({ system, messages, model, cwd, signal }) {
    await loadSdk();
    const last = messages[messages.length - 1]?.content || "";
    const prompt = `${system}\n\n-----\n\n${messages
      .map((m) => `${m.role}: ${m.content}`)
      .join("\n\n")}\n\n请针对最后一条 user 消息回复。`;

    if (!loadError && CodexMod?.Codex) {
      yield* streamViaSdk({ Codex: CodexMod.Codex, prompt: last, system, cwd, model, signal });
      return;
    }

    const cli = await whichCodex();
    if (cli) {
      yield* streamViaCli({ bin: cli, prompt, cwd, signal });
      return;
    }

    throw Object.assign(
      new Error(
        "Codex 不可用：请 npm i @openai/codex-sdk 或安装 codex CLI；或改选 openai / custom provider。"
      ),
      { code: "MISSING_PACKAGE" }
    );
  },
};

async function* streamViaSdk({ Codex, prompt, system, cwd, model, signal }) {
  const codex = new Codex();
  const thread = codex.startThread({
    workingDirectory: cwd,
  });
  yield { type: "status", status: "running", meta: { via: "codex-sdk", model: model || null } };

  // SDK 无独立 system；拼进首条
  const input = `${system}\n\n-----\n用户：\n${prompt}`;
  const { events } = await thread.runStreamed(input);

  for await (const event of events) {
    if (signal?.aborted) break;
    if (event.type === "item.completed" && event.item) {
      const item = event.item;
      if (item.type === "agent_message" && item.text) {
        yield { type: "text", text: item.text };
      } else if (typeof item.text === "string") {
        yield { type: "text", text: item.text };
      } else if (item.type) {
        yield { type: "tool", text: `[codex:${item.type}]` };
      }
    }
    if (event.type === "turn.completed") {
      yield { type: "status", status: "finished", meta: { usage: event.usage } };
    }
  }
  yield { type: "status", status: "finished" };
}

async function* streamViaCli({ bin, prompt, cwd, signal }) {
  yield { type: "status", status: "running", meta: { via: "codex-cli" } };
  const args = ["exec", "--skip-git-repo-check", prompt];
  // 兼容不同 CLI 版本：失败时再试无子命令
  const child = spawn(bin, args, {
    cwd,
    env: process.env,
    stdio: ["ignore", "pipe", "pipe"],
  });

  let stderr = "";
  child.stderr.on("data", (d) => (stderr += d.toString()));

  if (signal) {
    signal.addEventListener("abort", () => child.kill("SIGTERM"));
  }

  const decoder = new TextDecoder();
  for await (const chunk of child.stdout) {
    if (signal?.aborted) break;
    const text = typeof chunk === "string" ? chunk : decoder.decode(chunk);
    if (text) yield { type: "text", text };
  }

  const code = await new Promise((resolve) => child.on("close", resolve));
  if (code !== 0) {
    // 回退：部分 CLI 直接 `codex "prompt"`
    if (/unknown|invalid|usage/i.test(stderr)) {
      yield* streamViaCliPlain({ bin, prompt, cwd, signal });
      return;
    }
    throw Object.assign(
      new Error(`codex CLI 退出码 ${code}: ${stderr.slice(0, 400)}`),
      { code: "CODEX_CLI" }
    );
  }
  yield { type: "status", status: "finished" };
}

async function* streamViaCliPlain({ bin, prompt, cwd, signal }) {
  const child = spawn(bin, [prompt], {
    cwd,
    env: process.env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stderr = "";
  child.stderr.on("data", (d) => (stderr += d.toString()));
  if (signal) signal.addEventListener("abort", () => child.kill("SIGTERM"));
  const decoder = new TextDecoder();
  for await (const chunk of child.stdout) {
    const text = typeof chunk === "string" ? chunk : decoder.decode(chunk);
    if (text) yield { type: "text", text };
  }
  const code = await new Promise((resolve) => child.on("close", resolve));
  if (code !== 0) {
    throw Object.assign(
      new Error(`codex CLI 失败: ${stderr.slice(0, 400)}`),
      { code: "CODEX_CLI" }
    );
  }
  yield { type: "status", status: "finished" };
}

// silence unused import lint in some tooling
void promisify;
