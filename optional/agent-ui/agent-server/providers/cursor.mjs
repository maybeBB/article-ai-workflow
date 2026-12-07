/**
 * Cursor SDK 可选 Provider。
 * 缺 @cursor/sdk 或 CURSOR_API_KEY 时 health 返回不可用，不阻塞其它 provider。
 * 说明：调用的是 Cursor SDK 本地 Agent 会话，不是 IDE 里当前正在聊的那个窗口。
 */

let AgentMod = null;
let loadError = null;

async function loadSdk() {
  if (AgentMod || loadError) return;
  try {
    AgentMod = await import("@cursor/sdk");
  } catch (err) {
    loadError = err;
  }
}

export const cursorProvider = {
  id: "cursor",
  label: "Cursor SDK（可选）",
  async health() {
    await loadSdk();
    if (loadError) {
      return {
        ok: false,
        detail: `未安装 @cursor/sdk：在 agent-server 执行 npm i @cursor/sdk（${loadError.message}）`,
        needs: { package: true },
      };
    }
    const key = process.env.CURSOR_API_KEY;
    return {
      ok: Boolean(key?.trim()),
      detail: key
        ? "就绪 · SDK 本地 Agent（非 IDE 当前聊天窗）"
        : "缺少 CURSOR_API_KEY（Dashboard → Integrations）",
      needs: { apiKey: !key },
    };
  },
  async *sendMessage({ system, messages, model, cwd, signal }) {
    await loadSdk();
    if (loadError) {
      throw Object.assign(
        new Error(`Cursor SDK 不可用：请 npm i @cursor/sdk — ${loadError.message}`),
        { code: "MISSING_PACKAGE" }
      );
    }
    const key = process.env.CURSOR_API_KEY;
    if (!key?.trim()) {
      throw Object.assign(new Error("未配置 CURSOR_API_KEY"), {
        code: "MISSING_API_KEY",
      });
    }

    const { Agent, CursorAgentError } = AgentMod;
    const useModel = model || process.env.CURSOR_MODEL || process.env.AGENT_MODEL || "composer-2.5";
    const workspace = cwd || process.cwd();

    // 将对话压成一次 send：SDK agent 自带多轮；此处用拼接保证协议上下文
    const history = messages
      .slice(0, -1)
      .map((m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`)
      .join("\n\n");
    const last = messages[messages.length - 1]?.content || "";
    const prompt = [
      history ? `先前对话摘要：\n${history}\n\n---` : "",
      last,
    ]
      .filter(Boolean)
      .join("\n");

    let agent;
    try {
      agent = await Agent.create({
        apiKey: key,
        model: { id: useModel },
        systemPrompt: system,
        local: { cwd: workspace },
      });
    } catch (err) {
      if (err instanceof CursorAgentError || err?.name === "CursorAgentError") {
        throw Object.assign(new Error(`Cursor 启动失败: ${err.message}`), {
          code: "CURSOR_START",
          retryable: err.isRetryable,
        });
      }
      throw err;
    }

    yield {
      type: "status",
      status: "running",
      meta: {
        model: useModel,
        agentId: agent.agentId,
        note: "Cursor SDK 本地会话（非 IDE 当前窗）",
      },
    };

    try {
      const run = await agent.send(prompt);
      if (signal) {
        signal.addEventListener("abort", () => {
          try {
            if (run.supports?.("cancel")) run.cancel();
          } catch {
            /* ignore */
          }
        });
      }

      for await (const event of run.stream()) {
        if (signal?.aborted) break;
        if (event.type === "assistant") {
          for (const block of event.message?.content || []) {
            if (block.type === "text" && block.text) {
              yield { type: "text", text: block.text };
            }
          }
        } else if (event.type === "tool_call") {
          yield {
            type: "tool",
            text: `[tool] ${event.name || "?"} · ${event.status || ""}`,
          };
        } else if (event.type === "status") {
          yield { type: "status", status: event.status || "running" };
        }
      }

      const result = await run.wait();
      if (result.status === "error") {
        yield {
          type: "error",
          message: result.error?.message || `Cursor run 失败: ${result.id}`,
        };
      } else {
        yield {
          type: "status",
          status: result.status === "finished" ? "finished" : result.status,
          meta: { agentId: agent.agentId, runId: result.id },
        };
      }
    } finally {
      try {
        await agent[Symbol.asyncDispose]?.();
      } catch {
        /* ignore */
      }
    }
  },
};
