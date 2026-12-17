/* =====================================================================
   EDIT-SERVER.JS — runs the site on your own computer with editing on.
   Start it by double-clicking "Edit site.cmd" (or run: node edit-server.js).
   It only accepts connections from this computer. Nothing here runs on
   the live website: GitHub Pages just serves the files as they are.
   ===================================================================== */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8137;
const CONTENT = path.join(ROOT, "content.js");
const BACKUP = path.join(ROOT, "content.backup.js");
const URL_ = `http://localhost:${PORT}/`;

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".md": "text/plain; charset=utf-8",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".gif": "image/gif",
  ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".mp4": "video/mp4",
};

/* ---------- Turn the edited data back into a readable content.js ---------- */
const SECTION_NOTES = {
  name: "Who you are (used in the header, home page and tab title)",
  contacts: "Contact links (footer icons and the About page). Icons: https://fontawesome.com/icons",
  home: "Home page: slideshow images and The Pitch",
  categories: "Work categories, in the order they appear",
  projects: "Projects: one block per project, in the order they appear",
  about: "About page",
  gallery: "Gallery page (link = the project id an image opens)",
  footer: "Footer text ({year} becomes the current year)",
};
const ident = /^[A-Za-z_$][\w$]*$/;
const key = (k) => (ident.test(k) ? k : JSON.stringify(k));
const isObj = (x) => x !== null && typeof x === "object";
const inline = (o) => (Object.values(o).some(isObj) ? null
  : `{ ${Object.keys(o).map((k) => `${key(k)}: ${JSON.stringify(o[k])}`).join(", ")} }`);

function toJs(v, ind) {
  const in2 = ind + "  ";
  if (Array.isArray(v)) {
    if (!v.length) return "[]";
    const one = `[${v.map((x) => toJs(x, in2)).join(", ")}]`;
    if (!v.some(isObj) && one.length + ind.length < 90) return one;
    return `[\n${v.map((x) => {
      const o = isObj(x) && !Array.isArray(x) ? inline(x) : null;
      return in2 + (o && o.length + in2.length < 120 ? o : toJs(x, in2)) + ",";
    }).join("\n")}\n${ind}]`;
  }
  if (isObj(v)) {
    const keys = Object.keys(v);
    if (!keys.length) return "{}";
    const o = inline(v);
    if (o && o.length + ind.length < 100) return o;
    return `{\n${keys.map((k) => `${in2}${key(k)}: ${toJs(v[k], in2)},`).join("\n")}\n${ind}}`;
  }
  return JSON.stringify(v);
}

function buildContentJs(site) {
  const old = fs.readFileSync(CONTENT, "utf8");
  const at = old.indexOf("window.SITE");
  const header = at > 0 ? old.slice(0, at) : "";
  const body = Object.keys(site).map((k, n) => {
    const note = SECTION_NOTES[k] ? `${n ? "\n" : ""}  /* ---------- ${SECTION_NOTES[k]} ---------- */\n` : "";
    return `${note}  ${key(k)}: ${toJs(site[k], "  ")},`;
  }).join("\n");
  return `${header}window.SITE = {\n\n${body}\n};\n`;
}

/* ---------- Server ---------- */
function send(res, code, body, type = "text/plain; charset=utf-8") {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, URL_);

  if (url.pathname === "/__edit/ping") return send(res, 200, "site-editor");

  if (url.pathname === "/__edit/save" && req.method === "POST") {
    // Only accept saves from pages served by this server.
    const origin = req.headers.origin || "";
    if (origin && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return send(res, 403, "Forbidden");
    let data = "";
    req.on("data", (c) => { data += c; if (data.length > 5e6) req.destroy(); });
    req.on("end", () => {
      try {
        const site = JSON.parse(data);
        if (!isObj(site) || !Array.isArray(site.projects)) throw new Error("That doesn't look like site content.");
        const out = buildContentJs(site);
        // Make sure what we write loads back to exactly the same content.
        const check = {}; new Function("window", out)(check);
        if (JSON.stringify(check.SITE) !== JSON.stringify(site)) throw new Error("Check failed; nothing was saved.");
        fs.copyFileSync(CONTENT, BACKUP);
        fs.writeFileSync(CONTENT, out, "utf8");
        console.log(`Saved content.js at ${new Date().toLocaleTimeString()}`);
        send(res, 200, "saved");
      } catch (err) {
        console.error("Save failed:", err.message);
        send(res, 400, err.message);
      }
    });
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "Method not allowed");
  let file = path.normalize(path.join(ROOT, decodeURIComponent(url.pathname)));
  if (!file.startsWith(ROOT)) return send(res, 403, "Forbidden");
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, "Not found");
    send(res, 200, buf, TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
  });
});

const openBrowser = () => {
  if (!process.argv.includes("--open")) return;
  const cmd = process.platform === "win32" ? `start "" "${URL_}"` : process.platform === "darwin" ? `open "${URL_}"` : `xdg-open "${URL_}"`;
  exec(cmd);
};

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log(`Something is already running at ${URL_} (maybe the editor is already open).`);
    openBrowser();
  } else console.error(err);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Site editor running at ${URL_}`);
  console.log("Click 'Edit text' at the bottom right of the page. Keep this window open while you edit.");
  openBrowser();
});
