/* 九步 Agent 工作台 · 可插拔 Provider（经 agent-server SSE） */

const STORAGE_KEY = "paper-agent-workbench-v2";
const API_BASE = (() => {
  if (location.protocol === "file:") return "http://127.0.0.1:8787";
  return "";
})();

const STEPS = [
  {
    id: 1,
    short: "搜集筛选",
    title: "搜集 · 筛选 · 入库",
    flowSub: "arXiv · OpenAlex",
    desc: "先用研究问题找候选，再锁「可写进稿」的文献表，PDF 统一入库。",
    rule: "不做医学式 PRISMA 全家桶；扩图不等于引用许可。",
    primary: [
      ["arXiv", "跟新预印本、按关键词扫近 1–2 年候选"],
      ["OpenAlex", "验真、补元数据、锁可写文献表"],
    ],
    out: "可写文献表 + Zotero 库",
    check: "只锁真存在、可写进稿的条目。",
    fields: [
      { key: "topic", label: "研究主题", type: "text", placeholder: "一句话研究问题" },
      { key: "keywords", label: "关键词", type: "text", placeholder: "英文关键词，逗号分隔" },
      { key: "litNotes", label: "文献锁表备注", type: "textarea", placeholder: "种子论文题名 / DOI / 待核备注" },
    ],
    quick: ["帮我把主题拆成检索式", "检查我的锁表备注缺什么", "下一步验收清单是什么"],
  },
  {
    id: 2,
    short: "精读证据",
    title: "精读 · 跨篇证据综合",
    flowSub: "NotebookLM · PaperQA2",
    desc: "只对已入库 PDF 做有据问答；产证据笔记，不直接成稿。",
    rule: "空库通用聊天不当事实源、不编文献细节。",
    primary: [["NotebookLM / PaperQA2", "跨篇问差异 / 协议 / 失败模式，答案点回段落"]],
    out: "带出处的证据笔记",
    check: "数字对且能指出处 → 可留用。",
    fields: [
      { key: "notes", label: "精读笔记要点", type: "textarea", placeholder: "方法差异 / 评测协议 / 失败模式（带来源）" },
    ],
    quick: ["根据笔记列证据缺口", "哪些结论还不能写进正文", "帮我整理成 WF4 提纲"],
  },
  {
    id: 3,
    short: "主张大纲",
    title: "定主张 · 落大纲",
    flowSub: "主张清单 · WF2",
    desc: "先划能写/不能写边界，再落贡献列表与章节大纲。",
    rule: "未批准 claim 不进正文。",
    primary: [
      ["主张清单", "可写 claim、禁写数字/对比、待测项"],
      ["WF2", "按清单落大纲与 related work 骨架"],
    ],
    out: "主张清单 + 会稿骨架",
    check: "存在 ≠ 蕴含；未批准 claim 不进正文。",
    fields: [
      { key: "claims", label: "主张清单条目", type: "textarea", placeholder: "C1…Cn；标注 [文献]/[工程]/[待核]" },
    ],
    quick: ["帮我把主张写成可勾选清单", "标出哪些不能写", "起草贡献句（不越界）"],
  },
  {
    id: 4,
    short: "写正文",
    title: "写正文各章",
    flowSub: "Cursor / Codex · WF3/WF1",
    desc: "按已批准主张与实验协议写章节；纪律比文采重要。",
    rule: "结果位未测一律 [待实测]。",
    primary: [["编辑器 Agent", "分节起草；对照仓库与主张清单"]],
    out: "章节 Markdown",
    check: "未批准数字/对比句不进正文。",
    fields: [
      { key: "draft", label: "章节草稿粘贴区", type: "textarea", placeholder: "粘贴方法/实验/讨论草稿…" },
    ],
    quick: ["对照主张检查越界句", "把草稿改成更像论文的语气", "标出需要 [待实测] 的位置"],
  },
  {
    id: 5,
    short: "做图",
    title: "做示意图 · 实测图",
    flowSub: "TikZ · OriginLab",
    desc: "示意与实测分轨；无日志不画结果图。",
    rule: "勿编未测曲线；示意勿冒充实测。",
    primary: [
      ["TikZ", "架构/数据流示意"],
      ["OriginLab", "实测曲线（数据来自日志）"],
    ],
    out: "示意图源 + 实测图",
    check: "示意与实测分轨。",
    fields: [
      { key: "captions", label: "图注 / 图表计划", type: "textarea", placeholder: "Fig.1 …；数据来源；未测标 [待实测]" },
    ],
    quick: ["帮我写图注骨架", "哪些图必须等实测", "TikZ 架构图要点"],
  },
  {
    id: 6,
    short: "表格实验",
    title: "表格 · 实验表述",
    flowSub: "只写有日志结果",
    desc: "表中数字必须来自实验日志或原文 Table。",
    rule: "聊天模型事后编基线 = 淘汰该段。",
    primary: [["实验日志", "配置、指标、种子与切分"]],
    out: "结果表 / 表述段",
    check: "说不出配置/种子/切分 → 删或降级 [待实测]。",
    fields: [
      { key: "expLog", label: "实验日志摘要", type: "textarea", placeholder: "E1…；结果未测写 [待实测]" },
    ],
    quick: ["把日志整理成结果表骨架", "检查有无编造风险", "生成 [待实测] 占位表"],
  },
  {
    id: 7,
    short: "排版",
    title: "模板 · 排版成 PDF",
    flowSub: "Overleaf / XeLaTeX",
    desc: "套会议/期刊模板 + BibTeX，输出可投稿 PDF。",
    rule: "排版工具不当检索器或验引器。",
    primary: [["Overleaf / XeLaTeX", "套模板、编译 PDF"]],
    out: "可投稿 PDF + 源文件",
    check: "能编译；bib 与已核文献一致。",
    fields: [
      { key: "venue", label: "投稿目标 / 模板", type: "text", placeholder: "会议/期刊名或模板路径" },
      { key: "layoutNotes", label: "排版备注", type: "textarea", placeholder: "作者栏、中文编译、待改项" },
    ],
    quick: ["列排版检查清单", "XeLaTeX 常见坑", "bib 与锁表如何对齐"],
  },
  {
    id: 8,
    short: "验引",
    title: "验存在性 · 验蕴含",
    flowSub: "OpenAlex ≠ 人工蕴含",
    desc: "层一存在性；层二蕴含。存在性通过 ≠ 论断被支撑。",
    rule: "工具标「存在」≠ 你的 claim 被支撑。",
    primary: [
      ["OpenAlex", "层一存在性"],
      ["人工回 PDF", "层二蕴含"],
    ],
    out: "存在性抽检记录 + 蕴含笔记",
    check: "假引用靠 OpenAlex，错引用靠人。",
    fields: [
      { key: "citeCheck", label: "验引勾选 / 笔记", type: "textarea", placeholder: "条目 | 存在? | 蕴含句页码 | 状态" },
    ],
    quick: ["给我双层验引检查表", "如何抽检 30%", "哪些句子必须 100% 手核"],
  },
  {
    id: 9,
    short: "修订投稿",
    title: "修订 · 合并 · 投稿",
    flowSub: "WF5",
    desc: "合并对的约束：锁引用、嵌系统章、润色 → 排版 → 再跑步 8。",
    rule: "按缺哪块选 WF；合并后必再验引。",
    primary: [["WF5", "端到端定稿合并"]],
    out: "投稿包 → paper_project/outputs/wf5_submission/",
    check: "人终审主张、数字、蕴含。",
    fields: [
      { key: "submitTarget", label: "投稿目标", type: "text", placeholder: "期刊/会议 + deadline" },
      { key: "finalChecklist", label: "定稿检查笔记", type: "textarea", placeholder: "主张 / 数字 / 蕴含 / 编译" },
    ],
    quick: ["生成投稿前检查清单", "WF5 合并顺序", "还缺哪块材料"],
  },
];

const state = {
  view: "landing",
  step: 1,
  forms: {},
  messages: {},
  settings: { provider: "openai", model: "", baseUrl: "" },
  health: null,
  busy: false,
  abort: null,
};

function $(sel, root = document) {
  return root.querySelector(sel);
}
function $all(sel, root = document) {
  return [...root.querySelectorAll(sel)];
}

function emptyForms() {
  const o = {};
  for (const s of STEPS) {
    o[s.id] = {};
    for (const f of s.fields) o[s.id][f.key] = "";
  }
  return o;
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      state.forms = emptyForms();
      state.messages = {};
      return;
    }
    const data = JSON.parse(raw);
    state.forms = { ...emptyForms(), ...(data.forms || {}) };
    state.messages = data.messages || {};
    state.settings = { ...state.settings, ...(data.settings || {}) };
    if (data.step) state.step = clampStep(data.step);
  } catch {
    state.forms = emptyForms();
    state.messages = {};
  }
}

function saveStore() {
  const payload = {
    step: state.step,
    forms: state.forms,
    messages: state.messages,
    settings: state.settings,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  const el = $("#save-status");
  if (el) {
    el.textContent = "已保存";
    el.classList.remove("is-dirty");
  }
}

function markDirty() {
  const el = $("#save-status");
  if (el) {
    el.textContent = "未保存…";
    el.classList.add("is-dirty");
  }
  clearTimeout(markDirty._t);
  markDirty._t = setTimeout(saveStore, 350);
}

function clampStep(n) {
  return Math.min(9, Math.max(1, Number(n) || 1));
}

function stepOf(id) {
  return STEPS.find((s) => s.id === id) || STEPS[0];
}

function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.hidden = false;
  el.textContent = msg;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    el.hidden = true;
  }, 2400);
}

function setRunStatus(kind, text) {
  const el = $("#run-status");
  if (!el) return;
  el.dataset.state = kind;
  el.textContent = text;
}

function showView(name) {
  state.view = name;
  $all(".view").forEach((el) => el.classList.toggle("is-active", el.dataset.view === name));
  document.body.dataset.mode = name === "workspace" ? "workspace" : "landing";
  if (name === "workspace") {
    renderWorkspace();
    history.replaceState(null, "", `#step-${state.step}`);
  } else {
    history.replaceState(null, "", "#");
  }
}

function enterWorkspace(stepId = 1) {
  state.step = clampStep(stepId);
  showView("workspace");
  ensureWelcome();
}

function goHome() {
  showView("landing");
}

function formFilled(stepId) {
  const f = state.forms[stepId] || {};
  return Object.values(f).some((v) => String(v || "").trim());
}

function buildChrome() {
  const nav = $(".step-nav");
  const mobile = $(".mobile-bar");
  const flowGrid = $(".flow-grid");
  STEPS.forEach((s) => {
    if (nav) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.step = String(s.id);
      btn.innerHTML = `<span class="sd"></span><span class="sn">${String(s.id).padStart(2, "0")}</span><span class="st">${s.short}</span>`;
      btn.addEventListener("click", () => setStep(s.id));
      nav.appendChild(btn);
    }
    if (mobile) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.step = String(s.id);
      btn.textContent = String(s.id);
      btn.title = s.short;
      btn.addEventListener("click", () => setStep(s.id));
      mobile.appendChild(btn);
    }
    if (flowGrid) {
      const node = document.createElement("button");
      node.type = "button";
      node.className = "flow-node";
      node.innerHTML = `<span class="fn">0${s.id}</span><span class="ft">${s.short}</span><span class="fs">${s.flowSub}</span>`;
      node.addEventListener("click", () => enterWorkspace(s.id));
      flowGrid.appendChild(node);
    }
  });
}

function setStep(n) {
  state.step = clampStep(n);
  saveStore();
  renderWorkspace();
  history.replaceState(null, "", `#step-${state.step}`);
  ensureWelcome();
}

function renderWorkspace() {
  const step = stepOf(state.step);
  $("#bench-pill").textContent = `STEP ${String(step.id).padStart(2, "0")}`;
  $("#bench-title").textContent = step.title;
  $("#bench-sub").textContent = `${step.desc} · 纪律：${step.rule}`;

  $all(".step-nav button, .mobile-bar [data-step]").forEach((btn) => {
    const n = Number(btn.dataset.step);
    btn.classList.toggle("is-active", n === state.step);
    btn.classList.toggle("is-filled", formFilled(n));
  });

  renderForm(step);
  renderChat(step);
  renderQuick(step);
  updateProviderChip();
}

function renderForm(step) {
  const box = $("#form-fields");
  if (!box) return;
  const vals = state.forms[step.id] || {};
  box.innerHTML = step.fields
    .map((f) => {
      const v = vals[f.key] || "";
      if (f.type === "textarea") {
        return `<div class="field"><label for="f-${f.key}">${f.label}</label><textarea id="f-${f.key}" data-key="${f.key}" placeholder="${f.placeholder || ""}">${escapeHtml(v)}</textarea></div>`;
      }
      return `<div class="field"><label for="f-${f.key}">${f.label}</label><input id="f-${f.key}" data-key="${f.key}" value="${escapeAttr(v)}" placeholder="${f.placeholder || ""}" /></div>`;
    })
    .join("");
  box.querySelectorAll("[data-key]").forEach((el) => {
    el.addEventListener("input", () => {
      if (!state.forms[step.id]) state.forms[step.id] = {};
      state.forms[step.id][el.dataset.key] = el.value;
      markDirty();
      $all(`.step-nav button[data-step="${step.id}"]`).forEach((b) =>
        b.classList.toggle("is-filled", formFilled(step.id))
      );
    });
  });
}

function renderQuick(step) {
  const box = $("#quick-replies");
  if (!box) return;
  box.innerHTML = (step.quick || [])
    .map((q) => `<button type="button" data-q="${escapeAttr(q)}">${escapeHtml(q)}</button>`)
    .join("");
  box.querySelectorAll("[data-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("#composer-input").value = btn.dataset.q;
      $("#composer-input").focus();
    });
  });
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function escapeAttr(s) {
  return escapeHtml(s).replace(/'/g, "&#39;");
}

function getMessages(stepId) {
  if (!state.messages[stepId]) state.messages[stepId] = [];
  return state.messages[stepId];
}

function renderChat(step) {
  const stream = $("#chat-stream");
  if (!stream) return;
  const msgs = getMessages(step.id);
  stream.innerHTML = msgs
    .map((m) => {
      const cls = m.role === "user" ? "user" : m.role === "system" ? "system" : "agent";
      const who = m.role === "user" ? "你" : m.role === "system" ? "系统" : "Agent";
      return `<div class="msg ${cls}"><span class="who">${who}</span><div class="bubble-body">${escapeHtml(m.content)}</div></div>`;
    })
    .join("");
  stream.scrollTop = stream.scrollHeight;
}

function ensureWelcome() {
  const step = stepOf(state.step);
  const msgs = getMessages(step.id);
  if (msgs.length) return;
  msgs.push({
    role: "system",
    content: `第 ${step.id} 步已就绪。发送消息将调用服务端 Provider（当前：${state.settings.provider}）。写作协议恒为 AGENTS.md。若服务未启动，请先 cd agent-server && npm start。`,
  });
  saveStore();
  renderChat(step);
}

function appendMsg(role, content) {
  const msgs = getMessages(state.step);
  msgs.push({ role, content, ts: Date.now() });
  saveStore();
  renderChat(stepOf(state.step));
}

function buildCopyPrompt() {
  const step = stepOf(state.step);
  const slots = state.forms[step.id] || {};
  const slotText = Object.entries(slots)
    .filter(([, v]) => String(v || "").trim())
    .map(([k, v]) => `### ${k}\n${v}`)
    .join("\n\n");
  return [
    "请先阅读仓库根目录 AGENTS.md 与 README.md。",
    "不要使用 outputs/ 里水印示范数据当作我的实验结果。",
    "禁止编造文献与实验数字；未测一律 [待实测]。",
    `请从步骤 ${step.id}（${step.title}）协助我。`,
    `纪律：${step.rule}`,
    `验收：${step.check}`,
    slotText ? `\n我的槽位：\n${slotText}` : "",
    "\n每步给出：输入检查 → 动作 → 写入路径 → 验收清单。",
  ]
    .filter(Boolean)
    .join("\n");
}

async function copyPrompt() {
  const text = buildCopyPrompt();
  try {
    await navigator.clipboard.writeText(text);
    toast("已复制给 IDE Agent 的提示词");
  } catch {
    prompt("复制以下内容：", text);
  }
}

function download(filename, text, mime) {
  const blob = new Blob([text], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function exportJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    settings: { ...state.settings, note: "不含 API Key" },
    step: state.step,
    forms: state.forms,
    messages: state.messages,
  };
  download(`paper-agent-${Date.now()}.json`, JSON.stringify(payload, null, 2), "application/json");
  toast("已导出 JSON");
}

function exportMd() {
  const lines = [`# 九步论文 Agent 导出`, ``, `导出时间：${new Date().toISOString()}`, ``];
  for (const s of STEPS) {
    lines.push(`## 步骤 ${s.id} · ${s.title}`, ``);
    const form = state.forms[s.id] || {};
    for (const f of s.fields) {
      lines.push(`### ${f.label}`, form[f.key] || "（空）", ``);
    }
    const msgs = state.messages[s.id] || [];
    if (msgs.length) {
      lines.push(`### 对话`);
      for (const m of msgs) lines.push(`- **${m.role}**: ${m.content}`);
      lines.push(``);
    }
  }
  download(`paper-agent-${Date.now()}.md`, lines.join("\n"), "text/markdown");
  toast("已导出 Markdown");
}

async function api(path, opts = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...opts,
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
  });
  return res;
}

async function refreshHealth() {
  const chip = $("#provider-chip");
  const box = $("#health-box");
  try {
    const res = await api("/api/health");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.health = data;
    if (data.config?.provider && !state.settings.provider) {
      state.settings.provider = data.config.provider;
    }
    const mine = (data.providers || []).find((p) => p.id === state.settings.provider);
    updateProviderChip(mine);
    if (box) {
      box.textContent = (data.providers || [])
        .map((p) => `${p.ok ? "✓" : "✗"} ${p.id}: ${p.detail}`)
        .join("\n");
    }
    $("#side-runtime").textContent = `Agent · ${state.settings.provider} · 真调用`;
    return data;
  } catch (err) {
    state.health = null;
    if (chip) {
      chip.classList.remove("is-ok");
      chip.classList.add("is-bad");
      $("#provider-label").textContent = "服务未连接";
    }
    if (box) {
      box.textContent =
        `无法连接 agent-server（${err.message}）。\n` +
        `请在仓库执行：\n  cd agent-server && npm start\n` +
        `然后用 http://127.0.0.1:8787 打开本页（勿仅用 file:// 若遇 CORS）。\n` +
        `file:// 模式下前端会请求 http://127.0.0.1:8787。`;
    }
    $("#side-runtime").textContent = "Agent · 服务未连接";
    return null;
  }
}

function updateProviderChip(mine) {
  const chip = $("#provider-chip");
  if (!chip) return;
  const p = mine || (state.health?.providers || []).find((x) => x.id === state.settings.provider);
  $("#provider-label").textContent = p
    ? `${state.settings.provider}${p.ok ? "" : " · 未就绪"}`
    : state.settings.provider;
  chip.classList.toggle("is-ok", Boolean(p?.ok));
  chip.classList.toggle("is-bad", Boolean(p && !p.ok));
}

function openSettings() {
  const modal = $("#settings-modal");
  modal.hidden = false;
  $("#set-provider").value = state.settings.provider || "openai";
  $("#set-model").value = state.settings.model || "";
  $("#set-base").value = state.settings.baseUrl || "";
  refreshHealth();
}

function closeSettings() {
  $("#settings-modal").hidden = true;
}

async function saveSettings(ev) {
  ev?.preventDefault();
  state.settings.provider = $("#set-provider").value;
  state.settings.model = $("#set-model").value.trim();
  state.settings.baseUrl = $("#set-base").value.trim();
  saveStore();
  try {
    await api("/api/config", {
      method: "POST",
      body: JSON.stringify(state.settings),
    });
  } catch {
    /* 服务未开时仍保存本地偏好 */
  }
  updateProviderChip();
  toast("已保存 Provider 偏好（Key 仍只在 .env）");
  await refreshHealth();
  closeSettings();
}

async function sendChat(text) {
  const content = String(text || "").trim();
  if (!content || state.busy) return;

  const step = stepOf(state.step);
  appendMsg("user", content);
  $("#composer-input").value = "";

  state.busy = true;
  $("#btn-send").disabled = true;
  setRunStatus("running", "进行中");

  const stream = $("#chat-stream");
  const bubble = document.createElement("div");
  bubble.className = "msg agent typing";
  bubble.innerHTML = `<span class="who">Agent · ${escapeHtml(state.settings.provider)}</span><div class="bubble-body"></div>`;
  stream.appendChild(bubble);
  const bodyEl = bubble.querySelector(".bubble-body");
  stream.scrollTop = stream.scrollHeight;

  const history = getMessages(step.id)
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(0, -1)
    .slice(-12)
    .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content }));

  const ac = new AbortController();
  state.abort = ac;
  let full = "";
  let hadError = false;

  try {
    const res = await api("/api/chat", {
      method: "POST",
      body: JSON.stringify({
        provider: state.settings.provider,
        model: state.settings.model,
        baseUrl: state.settings.baseUrl,
        message: content,
        step: {
          id: step.id,
          title: step.title,
          desc: step.desc,
          rule: step.rule,
          primary: step.primary,
          out: step.out,
          check: step.check,
        },
        formSlots: state.forms[step.id] || {},
        messages: history,
      }),
      signal: ac.signal,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
      throw new Error(err.error || `HTTP ${res.status}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const parts = buf.split("\n\n");
      buf = parts.pop() || "";
      for (const part of parts) {
        const lines = part.split("\n");
        let event = "message";
        let data = "";
        for (const line of lines) {
          if (line.startsWith("event:")) event = line.slice(6).trim();
          if (line.startsWith("data:")) data += line.slice(5).trim();
        }
        if (!data) continue;
        let json;
        try {
          json = JSON.parse(data);
        } catch {
          continue;
        }
        if (event === "text" && json.text) {
          full += json.text;
          bodyEl.textContent = full;
          stream.scrollTop = stream.scrollHeight;
        } else if (event === "tool" && json.text) {
          full += (full ? "\n" : "") + json.text;
          bodyEl.textContent = full;
        } else if (event === "error") {
          hadError = true;
          const msg = json.message || "未知错误";
          full += (full ? "\n\n" : "") + `⚠ ${msg}`;
          bodyEl.textContent = full;
          setRunStatus("error", "失败");
        } else if (event === "status" && json.status === "running") {
          setRunStatus("running", "进行中");
        } else if (event === "done") {
          if (!hadError && json.ok !== false) setRunStatus("done", "完成");
        }
      }
    }

    bubble.classList.remove("typing");
    if (!full.trim()) {
      full = hadError
        ? full
        : "（空回复）请检查 Provider Key / 模型是否可用。";
      bodyEl.textContent = full;
    }
    getMessages(step.id).push({ role: "assistant", content: full, ts: Date.now() });
    saveStore();
    if (!hadError) setRunStatus("done", "完成");
  } catch (err) {
    bubble.classList.remove("typing");
    const tip =
      err.name === "AbortError"
        ? "已取消"
        : `${err.message}\n\n常见原因：未启动 agent-server、缺少 .env 中的 API Key、或所选 provider 未安装可选依赖。\n降级：点「复制给 IDE Agent」粘贴到 Cursor/Codex/Claude Code。`;
    bodyEl.textContent = tip;
    getMessages(step.id).push({ role: "assistant", content: tip, ts: Date.now() });
    saveStore();
    setRunStatus("error", "失败");
  } finally {
    state.busy = false;
    state.abort = null;
    $("#btn-send").disabled = false;
  }
}

function parseHash() {
  const h = location.hash || "";
  const m = h.match(/^#step-(\d)$/);
  if (m) {
    enterWorkspace(Number(m[1]));
    return;
  }
  if (h === "#workspace" || h === "#bench") {
    enterWorkspace(1);
    return;
  }
  showView("landing");
}

function init() {
  loadStore();
  buildChrome();

  $("#btn-enter")?.addEventListener("click", () => enterWorkspace(1));
  $all("[data-home]").forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      goHome();
    })
  );

  $("#composer")?.addEventListener("submit", (e) => {
    e.preventDefault();
    sendChat($("#composer-input").value);
  });
  $("#composer-input")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendChat($("#composer-input").value);
    }
  });

  $("#btn-toggle-form")?.addEventListener("click", () => {
    const body = $(".bench-body");
    const collapsed = body.classList.toggle("form-collapsed");
    $("#btn-toggle-form").setAttribute("aria-expanded", String(!collapsed));
  });
  $("#btn-clear-chat")?.addEventListener("click", () => {
    state.messages[state.step] = [];
    saveStore();
    ensureWelcome();
    renderChat(stepOf(state.step));
  });
  $("#btn-ask-check")?.addEventListener("click", () => {
    sendChat("请根据当前步骤纪律与我的槽位内容，做输入检查，并给出动作 / 写入路径 / 验收清单。未测项标 [待实测]。");
  });
  $("#btn-copy-prompt")?.addEventListener("click", copyPrompt);
  $("#btn-export-json")?.addEventListener("click", exportJson);
  $("#btn-export-md")?.addEventListener("click", exportMd);
  ["#btn-settings", "#btn-settings-top"].forEach((sel) => {
    $(sel)?.addEventListener("click", openSettings);
  });
  $all("[data-close-settings]").forEach((el) => el.addEventListener("click", closeSettings));
  $("#settings-form")?.addEventListener("submit", saveSettings);
  $("#btn-refresh-health")?.addEventListener("click", refreshHealth);

  window.addEventListener("hashchange", parseHash);
  parseHash();
  refreshHealth();
}

document.addEventListener("DOMContentLoaded", init);
