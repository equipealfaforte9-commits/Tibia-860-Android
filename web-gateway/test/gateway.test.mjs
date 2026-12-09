import test from "node:test";
import assert from "node:assert/strict";
import net from "node:net";
import http from "node:http";
import { spawn } from "node:child_process";
import { once } from "node:events";
import WebSocket from "ws";

test("gateway exposes health and bridges binary WebSocket data to the configured TCP port", async () => {
  const tcp = net.createServer(socket => socket.on("data", data => socket.write(data)));
  tcp.listen(0, "127.0.0.1");
  await once(tcp, "listening");
  const targetPort = tcp.address().port;
  const gatewayPort = await new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.listen(0, "127.0.0.1", () => { const p = probe.address().port; probe.close(() => resolve(p)); });
    probe.on("error", reject);
  });
  const child = spawn(process.execPath, ["server.mjs"], {
    cwd: new URL(".", import.meta.url),
    env: { ...process.env, PORT: String(gatewayPort), CANARY_HOST: "127.0.0.1", CANARY_LOGIN_PORT: String(targetPort), CANARY_GAME_PORT: String(targetPort), ALLOWED_ORIGINS: "http://127.0.0.1" },
    stdio: "ignore"
  });
  try {
    await new Promise((resolve, reject) => {
      const started = Date.now();
      const poll = () => {
        http.get(`http://127.0.0.1:${gatewayPort}/healthz`, res => {
          res.resume();
          if (res.statusCode === 200) resolve();
          else setTimeout(poll, 100);
        }).on("error", () => {
          if (Date.now() - started > 10000) reject(new Error("gateway did not start"));
          else setTimeout(poll, 100);
        });
      };
      poll();
    });
    const ws = new WebSocket(`ws://127.0.0.1:${gatewayPort}/login`, { headers: { Origin: "http://127.0.0.1" } });
    await once(ws, "open");
    const payload = Buffer.from([0, 1, 2, 255, 10, 13]);
    const echoed = once(ws, "message");
    ws.send(payload, { binary: true });
    const [received, isBinary] = await echoed;
    assert.equal(isBinary, true);
    assert.deepEqual(Buffer.from(received), payload);
    ws.close();
  } finally {
    child.kill("SIGTERM");
    tcp.close();
  }
});
