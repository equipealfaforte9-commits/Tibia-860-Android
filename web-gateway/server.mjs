import http from "node:http";
import net from "node:net";
import path from "node:path";
import { createReadStream, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { WebSocketServer } from "ws";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../browser-dist");
const host = process.env.CANARY_HOST || "127.0.0.1";
const loginPort = Number(process.env.CANARY_LOGIN_PORT || 7171);
const gamePort = Number(process.env.CANARY_GAME_PORT || 7175);
const port = Number(process.env.PORT || 10000);
const allowedOrigins = new Set((process.env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean));
const maxPayload = 2 * 1024 * 1024;

const server = http.createServer((req, res) => {
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.url === "/healthz") {
    res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
    res.end(JSON.stringify({ ok: true, service: "tibia-web-gateway", loginPort, gamePort }));
    return;
  }
  const pathname = new URL(req.url || "/", "http://localhost").pathname;
  const relative = pathname === "/" ? "astraclient.html" : decodeURIComponent(pathname).replace(/^\/+/, "");
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep) || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404); res.end("Not found"); return;
  }
  const ext = path.extname(file);
  const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8", ".wasm":"application/wasm", ".data":"application/octet-stream", ".json":"application/json" };
  res.setHeader("content-type", types[ext] || "application/octet-stream");
  res.setHeader("cache-control", ext === ".html" || ext === ".js" ? "no-cache" : "public, max-age=31536000, immutable");
  createReadStream(file).pipe(res);
});

const wss = new WebSocketServer({ noServer: true, maxPayload, perMessageDeflate: false });
server.on("upgrade", (req, socket, head) => {
  const pathname = new URL(req.url || "/", "http://localhost").pathname;
  const targetPort = pathname === "/login" ? loginPort : pathname === "/game" ? gamePort : 0;
  const origin = req.headers.origin || "";
  if (!targetPort || (allowedOrigins.size && !allowedOrigins.has(origin))) {
    socket.write("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n");
    socket.destroy();
    return;
  }
  wss.handleUpgrade(req, socket, head, ws => {
    const tcp = net.createConnection({ host, port: targetPort });
    tcp.setNoDelay(true);
    let closed = false;
    const closeBoth = () => {
      if (closed) return;
      closed = true;
      if (ws.readyState === ws.OPEN) ws.close();
      tcp.destroy();
    };
    ws.on("message", (data, isBinary) => {
      if (!isBinary) { closeBoth(); return; }
      if (!tcp.destroyed && tcp.writable) tcp.write(data);
    });
    tcp.on("data", chunk => {
      if (ws.readyState === ws.OPEN) ws.send(chunk, { binary: true });
    });
    tcp.on("error", closeBoth);
    tcp.on("close", closeBoth);
    ws.on("close", () => { if (!tcp.destroyed) tcp.end(); });
    ws.on("error", closeBoth);
    wss.emit("connection", ws, req);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Tibia browser gateway listening on :${port}; Canary login=${host}:${loginPort}, game=${host}:${gamePort}`);
});
