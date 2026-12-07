/**
 * OpenAI 兼容 Chat Completions（含 openai / custom / 多数代理）。
 * 流式：SSE data: {"choices":[{"delta":{"content":"..."}}]}
 */

function normalizeBase(url) {
  const u = (url || "https://api.openai.com/v1").replace(/\/+$/, "");
  return u.endsWith("/v1") ? u : `${u}/v1`;
}

export function createOpenAICompatProvider({ id = "openai", label = "OpenAI 兼容" } = {}) {
  return {
    id,
    label,
    async health(cfg) {
      const key =
        id === "custom"
          ? process.env.CUSTOM_API_KEY || process.env.OPENAI_API_KEY
          : process.env.OPENAI_API_KEY;
      const base = normalizeBase(cfg.baseUrl || process.env.OPENAI_BASE_URL);
      return {
        ok: Boolean(key && key.trim()),
        detail: key
          ? `就绪 · ${base}`
          : `缺少 API Key（${id === "custom" ? "CUSTOM_API_KEY 或 OPENAI_API_KEY" : "OPENAI_API_KEY"}）`,
        needs: {
          apiKey: !key,
          baseUrl: false,
        },
      };
    },
    async *sendMessage({ system, messages, model, baseUrl, signal }) {
      const key =
        id === "custom"
          ? process.env.CUSTOM_API_KEY || process.env.OPENAI_API_KEY
          : process.env.OPENAI_API_KEY;
      if (!key?.trim()) {
        throw Object.assign(new Error(`未配置 API Key（provider=${id}）`), {
          code: "MISSING_API_KEY",
        });
      }
      const base = normalizeBase(baseUrl || process.env.OPENAI_BASE_URL);
      const useModel =
        model ||
        process.env.AGENT_MODEL ||
        process.env.OPENAI_MODEL ||
        "gpt-4o-mini";

      const body = {
        model: useModel,
        stream: true,
        messages: [
          { role: "system", content: system },
          ...messages.map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: m.content,
          })),
        ],
      };

      const res = await fetch(`${base}/chat/completions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal,
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw Object.assign(
          new Error(`OpenAI 兼容接口错误 ${res.status}: ${errText.slice(0, 500)}`),
          { code: "PROVIDER_HTTP", status: res.status }
        );
      }

      yield { type: "status", status: "running", meta: { model: useModel, base } };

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
          if (data === "[DONE]") {
            yield { type: "status", status: "finished" };
            return;
          }
          try {
            const json = JSON.parse(data);
            const delta = json.choices?.[0]?.delta?.content;
            if (delta) yield { type: "text", text: delta };
            if (json.choices?.[0]?.finish_reason) {
              yield { type: "status", status: "finished" };
            }
          } catch {
            /* ignore partial */
          }
        }
      }
      yield { type: "status", status: "finished" };
    },
  };
}
