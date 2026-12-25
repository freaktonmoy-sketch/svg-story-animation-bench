// Fast zero-dependency renderer for videoia-styles scene.json -> PNG stills or 15s 16:9 MP4.
// Uses 4 parallel Chrome CDP workers and applies film grain in ffmpeg when anim.grain is true
// (keeping scene.json untouched while avoiding slow per-frame SVG feTurbulence software rasterization).

import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { frameSVG } from "../skill-repo/videoia-styles/scripts/frame.mjs";

const CHROME = process.env.CHROME_PATH || ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find(existsSync);
if (!CHROME) throw new Error("Chrome not found");

const mode = process.argv[2] || "stills";
const anim = JSON.parse(readFileSync("scene.json", "utf8"));
const renderAnim = mode === "full" && anim.grain ? { ...anim, grain: false } : anim;
const W = 1920, H = 1080, FPS = 30, WORKERS = mode === "full" ? 4 : 1;
mkdirSync("out", { recursive: true });

const CHROMES = new Set(), PROFS = new Set();
const cleanup = () => {
  for (const c of CHROMES) { try { c.kill("SIGKILL"); } catch {} }
  for (const p of PROFS) { try { rmSync(p, { recursive: true, force: true }); } catch {} }
};
process.on("exit", cleanup);

async function openWorker() {
  const prof = mkdtempSync(join(tmpdir(), "vid-chrome-"));
  const chrome = spawn(CHROME, [
    "--headless=new", "--use-mock-keychain", "--password-store=basic",
    "--remote-debugging-port=0", `--user-data-dir=${prof}`,
    "--no-first-run", "--no-default-browser-check", "--hide-scrollbars",
    `--window-size=${W},${H}`, "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"] });
  CHROMES.add(chrome); PROFS.add(prof);

  const wsUrl = await new Promise((res, rej) => {
    let buf = "";
    chrome.stderr.on("data", (d) => { buf += d; const m = /DevTools listening on (ws:\/\/\S+)/.exec(buf); if (m) res(m[1]); });
    chrome.on("exit", (c) => rej(new Error("chrome exited " + c)));
  });

  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
  });
  const send = (method, params = {}, sid) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, sessionId: sid })); });
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId: sid } = await send("Target.attachToTarget", { targetId, flatten: true });
  const S = (m, p) => send(m, p, sid);
  await S("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await S("Page.enable");
  await S("Runtime.evaluate", {
    expression: `document.body.style.cssText = 'margin:0;overflow:hidden;background:${anim.background}'; document.body.innerHTML = '<div id="s" style="width:${W}px;height:${H}px"></div>';`,
  });
  return {
    async shot(t) {
      const svgStr = frameSVG(renderAnim, "16:9", t);
      await S("Runtime.evaluate", { expression: `document.getElementById('s').innerHTML = ${JSON.stringify(svgStr)};` });
      const { data } = await S("Page.captureScreenshot", { format: "png" });
      return Buffer.from(data, "base64");
    },
    close() { ws.close(); try { chrome.kill(); } catch {} },
  };
}

if (mode === "stills") {
  const w = await openWorker();
  for (const [name, t] of [["look_home", 2.0], ["look_heist", 4.72], ["look_skid", 9.8], ["look_end", 13.0]]) {
    writeFileSync(`out/${name}.png`, await w.shot(t));
    console.log("wrote out/" + name + ".png (t=" + t + ")");
  }
  w.close();
} else {
  const totalFrames = Math.round(anim.duration * FPS);
  const t0 = Date.now();
  const workers = await Promise.all(Array.from({ length: WORKERS }, openWorker));
  const ffArgs = [
    "-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
    ...(anim.grain ? ["-vf", "noise=alls=7:allf=t+u"] : []),
    "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart", "-tune", "animation", resolve("out/film.mp4"),
  ];
  const ff = spawn("ffmpeg", ffArgs, { stdio: ["pipe", "inherit", "inherit"] });

  const ready = new Map(), AHEAD = WORKERS * 4;
  let next = 0, written = 0, wakeWriter = null, wakeWorkers = [];
  const ping = () => { const w = wakeWriter; wakeWriter = null; w?.(); };
  const runWorker = async (w) => {
    for (;;) {
      while (next - written >= AHEAD) await new Promise((r) => wakeWorkers.push(r));
      const f = next++;
      if (f >= totalFrames) return;
      ready.set(f, await w.shot(f / FPS));
      ping();
    }
  };
  const writer = async () => {
    while (written < totalFrames) {
      if (!ready.has(written)) { await new Promise((r) => { wakeWriter = r; }); continue; }
      const buf = ready.get(written); ready.delete(written);
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (written % 75 === 0) console.log(`frame ${written}/${totalFrames}  ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      written++;
      const ws = wakeWorkers; wakeWorkers = []; ws.forEach((r) => r());
    }
  };
  await Promise.all([writer(), ...workers.map(runWorker)]);
  ff.stdin.end();
  await new Promise((r) => ff.on("exit", r));
  workers.forEach((w) => w.close());
  console.log(`done out/film.mp4 (${totalFrames} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}

cleanup();
process.exit(0);
