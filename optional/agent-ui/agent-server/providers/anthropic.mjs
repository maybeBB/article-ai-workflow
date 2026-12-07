/**
 * Anthropic Messages API（流式 SSE）。
 */

export const anthropicProvider = {
  id: "anthropic",
  label: "Anthropic Claude",
  async health() {
    const key = process.env.ANTHROPIC_API_KEY;
    return {
      ok: Boolean(key?.trim()),
      detail: key ? "就绪" : "缺少 ANTHROPIC_API_KEY",
      needs: { apiKey: !key },
    };
  },
  async *sendMessage({ system, messages, model, signal }) {
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key?.trim()) {
      throw Object.assign(new Error("未配置 ANTHROPIC_API_KEY"), {
        code: "MISSING_API_KEY",
      });
    }
    const useModel =
      model || process.env.ANTHROPIC_MODEL || process.env.AGENT_MODEL || "claude-sonnet-4-5";
    const base = (process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com").replace(
      /\/+$/,
      ""
    );

    const res = await fetch(`${base}/v1/messages`, {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: useModel,
        max_tokens: 8192,
        system,
        stream: true,
        messages: messages.map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content,
        })),
      }),
      signal,
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw Object.assign(
        new Error(`Anthropic 错误 ${res.status}: ${errText.slice(0, 500)}`),
        { code: "PROVIDER_HTTP", status: res.status }
      );
    }

    yield { type: "status", status: "running", meta: { model: useModel } };

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split(/\n/);
      buf = lines.pop() || "";
      for (const line of lines) {
        const t = line.trim();
        if (!t.startsWith("data:")) continue;
        const data = t.slice(5).trim();
        if (!data || data === "[DONE]") continue;
        try {
          const json = JSON.parse(data);
          if (json.type === "content_block_delta" && json.delta?.text) {
            yield { type: "text", text: json.delta.text };
          }
          if (json.type === "message_stop") {
            yield { type: "status", status: "finished" };
          }
        } catch {
          /* ignore */
        }
      }
    }
    yield { type: "status", status: "finished" };
  },
};
