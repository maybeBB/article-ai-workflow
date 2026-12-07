#!/usr/bin/env node
/**
 * 九步论文 Agent 工作台后端：可插拔 Provider + SSE 流式回复。
 * 密钥只读仓库根 .env；UI 静态文件来自 ../ui
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import {
  loadDotEnv,
  getRuntimeConfig,
  writeLocalConfig,
  WORKSPACE_ROOT,
  SERVER_ROOT,
  UI_ROOT,
} from "./lib/config.mjs";
import { buildSystemPrompt, buildUserPayload } from "./lib/prompt.mjs";
import { getProvider, listProvidersHealth, providers } from "./providers/index.mjs";

loadDotEnv();

const cfg0 = getRuntimeConfig();
const PORT = Number(process.env.AGENT_SERVER_PORT || cfg0.port || 8787);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(Object.assign(new Error("无效 JSON 请求体"), { cause: err }));
      }
    });
    req.on("error", reject);
  });
}

function sseWrite(res, event, data) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function serveStatic(req, res, urlPath) {
  let rel = decodeURIComponent(urlPath.split("?")[0]);
  if (rel === "/" || rel === "") rel = "/index.html";
  if (rel.startsWith("/ui/")) rel = rel.slice(3);
  const filePath = path.normalize(path.join(UI_ROOT, rel));
  if (!filePath.startsWith(UI_ROOT)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404).end("Not Found");
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}

async function handleHealth(_req, res) {
  const cfg = getRuntimeConfig();
  const list = await listProvidersHealth(cfg);
  sendJson(res, 200, {
    ok: true,
    workspaceRoot: WORKSPACE_ROOT,
    config: {
      provider: cfg.provider,
      model: cfg.model || null,
      baseUrl: cfg.baseUrl || null,
    },
    providers: list,
    note:
      "密钥仅存在于本机 .env；本接口不返回密钥。Cursor/Codex 为可选依赖，缺包不阻塞 openai/custom。",
  });
}

async function handleConfigGet(_req, res) {
  const cfg = getRuntimeConfig();
  sendJson(res, 200, {
    provider: cfg.provider,
    model: cfg.model,
    baseUrl: cfg.baseUrl,
    providers: Object.keys(providers),
  });
}

async function handleConfigPost(req, res) {
  const body = await readBody(req);
  const next = writeLocalConfig({
    provider: body.provider,
    model: body.model,
    baseUrl: body.baseUrl,
  });
  sendJson(res, 200, { ok: true, config: next });
}

async function handleChat(req, res) {
  const body = await readBody(req);
  const cfg = getRuntimeConfig();
  const providerId = body.provider || cfg.provider || "openai";
  const model = body.model || cfg.model || "";
  const baseUrl = body.baseUrl || cfg.baseUrl || "";
  const step = body.step || null;
  const formSlots = body.formSlots || {};
  const history = Array.isArray(body.messages) ? body.messages : [];
  const userText = String(body.message || "").trim();

  if (!userText) {
    sendJson(res, 400, { error: "message 不能为空", code: "EMPTY_MESSAGE" });
    return;
  }

  let provider;
  try {
    provider = getProvider(providerId);
  } catch (err) {
    sendJson(res, 400, { error: err.message, code: err.code });
    return;
  }

  const system = buildSystemPrompt({ step, formSlots });
  const userContent = buildUserPayload(userText, { step, formSlots });
  const messages = [
    ...history
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && m.content)
      .map((m) => ({ role: m.role, content: String(m.content) })),
    { role: "user", content: userContent },
  ];

  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "Access-Control-Allow-Origin": "*",
  });
  res.write(":\n\n");

  const ac = new AbortController();
  req.on("close", () => ac.abort());

  sseWrite(res, "meta", {
    provider: providerId,
    model: model || null,
    workspaceRoot: WORKSPACE_ROOT,
  });

  try {
    for await (const ev of provider.sendMessage({
      system,
      messages,
      model,
      baseUrl,
      cwd: WORKSPACE_ROOT,
      signal: ac.signal,
    })) {
      if (ac.signal.aborted) break;
      if (ev.type === "text") sseWrite(res, "text", { text: ev.text });
      else if (ev.type === "tool") sseWrite(res, "tool", { text: ev.text });
      else if (ev.type === "status") sseWrite(res, "status", ev);
      else if (ev.type === "error") sseWrite(res, "error", { message: ev.message });
    }
    sseWrite(res, "done", { ok: true });
  } catch (err) {
    sseWrite(res, "error", {
      message: err.message || String(err),
      code: err.code || "PROVIDER_ERROR",
      status: err.status,
    });
    sseWrite(res, "done", { ok: false });
  }
  res.end();
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const { pathname } = url;

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  try {
    if (pathname === "/api/health" && req.method === "GET") {
      await handleHealth(req, res);
      return;
    }
    if (pathname === "/api/config" && req.method === "GET") {
      await handleConfigGet(req, res);
      return;
    }
    if (pathname === "/api/config" && req.method === "POST") {
      await handleConfigPost(req, res);
      return;
    }
    if (pathname === "/api/chat" && req.method === "POST") {
      await handleChat(req, res);
      return;
    }
    if (pathname.startsWith("/api/")) {
      sendJson(res, 404, { error: "unknown api" });
      return;
    }
    serveStatic(req, res, pathname);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) sendJson(res, 500, { error: err.message || String(err) });
  }
});

server.listen(PORT, () => {
  console.log(`[paper-agent] http://127.0.0.1:${PORT}`);
  console.log(`[paper-agent] UI  ${path.join(UI_ROOT, "index.html")}`);
  console.log(`[paper-agent] cwd ${WORKSPACE_ROOT}`);
  console.log(`[paper-agent] 默认 provider=${getRuntimeConfig().provider}`);
  console.log(`[paper-agent] 配置见仓库根 .env 与 ${path.join(SERVER_ROOT, "README.md")}`);
});
