/* Smart School shared server. No installs needed: only Node.js.
   Serves the app and keeps every account and every saved record in data/store.json,
   so all laptops on the school network see the same data. */
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const DATA_FILE = path.join(DATA_DIR, "store.json");
const MAX_BODY = 25 * 1024 * 1024;
const HIDDEN = new Set(["server.js", "data", "start-server.bat", "start-server.sh"]);

/* ---------- storage ---------- */
let state = { version: 0, items: {}, tomb: {} };   /* items: key -> {v: value, ver: n}, tomb: key -> ver */
try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DATA_FILE)) {
    const p = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    if (p && typeof p === "object" && p.items) state = { version: p.version || 0, items: p.items, tomb: p.tomb || {} };
  }
} catch (e) { console.error("Could not read data/store.json, starting empty:", e.message); }

let saveTimer = null;
function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => { saveTimer = null; saveNow(); }, 300);
}
function saveNow() {
  try {
    const tmp = DATA_FILE + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(state));
    fs.renameSync(tmp, DATA_FILE);
    /* one rolling backup per day */
    const day = new Date().toISOString().slice(0, 10);
    const bak = path.join(DATA_DIR, "backup-" + day + ".json");
    if (!fs.existsSync(bak)) fs.copyFileSync(DATA_FILE, bak);
  } catch (e) { console.error("Save failed:", e.message); }
}
const okKey = k => typeof k === "string" && k.startsWith("ssa_") && k.length < 300;
function setKey(k, v) {
  if (!okKey(k) || typeof v !== "string") return;
  const cur = state.items[k];
  if (cur && cur.v === v) return;
  state.items[k] = { v, ver: ++state.version };
  delete state.tomb[k];
}
function removeKey(k) {
  if (!okKey(k) || !(k in state.items)) return;
  delete state.items[k];
  state.tomb[k] = ++state.version;
}

/* ---------- http ---------- */
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".webmanifest": "application/manifest+json", ".md": "text/plain; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon" };

function send(res, code, body, type) {
  res.writeHead(code, { "Content-Type": type || "application/json", "Cache-Control": "no-store" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function readBody(req, cb) {
  let size = 0; const chunks = [];
  req.on("data", c => { size += c.length; if (size > MAX_BODY) { req.destroy(); } else chunks.push(c); });
  req.on("end", () => { try { cb(null, JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}")); } catch (e) { cb(e); } });
  req.on("error", e => cb(e));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const p = url.pathname;

  if (p === "/api/store" && req.method === "GET") {
    const items = {}; Object.keys(state.items).forEach(k => items[k] = state.items[k].v);
    return send(res, 200, { version: state.version, empty: Object.keys(state.items).length === 0, items });
  }
  if (p === "/api/changes" && req.method === "GET") {
    const since = Number(url.searchParams.get("since")) || 0;
    const changed = {}, removed = [];
    Object.keys(state.items).forEach(k => { if (state.items[k].ver > since) changed[k] = state.items[k].v; });
    Object.keys(state.tomb).forEach(k => { if (state.tomb[k] > since) removed.push(k); });
    return send(res, 200, { version: state.version, changed, removed });
  }
  if (p === "/api/batch" && req.method === "POST") {
    return readBody(req, (err, b) => {
      if (err) return send(res, 400, { error: "bad request" });
      if (b.sets && typeof b.sets === "object") Object.keys(b.sets).forEach(k => setKey(k, b.sets[k]));
      if (Array.isArray(b.removes)) b.removes.forEach(removeKey);
      scheduleSave();
      send(res, 200, { ok: true, version: state.version });
    });
  }
  if (p === "/healthz") return send(res, 200, "ok", "text/plain");
  if (p.startsWith("/api/")) return send(res, 404, { error: "not found" });

  /* static files */
  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "Method not allowed", "text/plain");
  let rel = decodeURIComponent(p);
  if (rel === "/" ) rel = "/index.html";
  const file = path.normalize(path.join(ROOT, rel));
  const top = path.relative(ROOT, file).split(path.sep)[0];
  if (!file.startsWith(ROOT + path.sep) || HIDDEN.has(top)) return send(res, 404, "Not found", "text/plain");
  fs.readFile(file, (e, buf) => {
    if (e) return send(res, 404, "Not found", "text/plain");
    send(res, 200, buf, MIME[path.extname(file).toLowerCase()] || "application/octet-stream");
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("\nSmart School server is running.\n");
  console.log("  On this computer:   http://localhost:" + PORT + "/app.html");
  const nets = os.networkInterfaces();
  Object.keys(nets).forEach(n => (nets[n] || []).forEach(a => {
    if (a.family === "IPv4" && !a.internal) console.log("  On other laptops:   http://" + a.address + ":" + PORT + "/app.html");
  }));
  console.log("\nKeep this window open. Press Ctrl+C to stop.\nData is saved in the 'data' folder.\n");
});
process.on("SIGINT", () => { saveNow(); process.exit(0); });
process.on("SIGTERM", () => { saveNow(); process.exit(0); });
