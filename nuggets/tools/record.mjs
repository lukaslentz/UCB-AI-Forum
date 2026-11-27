#!/usr/bin/env node
/**
 * Nimmt Klick-für-Klick-Videos im Browser auf (Playwright + installiertes Microsoft Edge).
 *
 *   node tools/record.mjs --login [url]        # einmalig: Browserfenster öffnen, selbst anmelden, Fenster schließen
 *   node tools/record.mjs <clip-id> [...]      # Clip(s) aus nuggets/clips/<clip-id>.mjs aufnehmen
 *   node tools/record.mjs --all                # alle Clips
 *   node tools/record.mjs --serve              # Edge im Hintergrund offen halten (Sitzung bleibt wach); Aufnahmen nutzen es
 *   Optionen: --headed (Fenster sichtbar), --keep (Rohvideo behalten)
 *
 * Ergebnis je Clip in docs/media/klick/: <name>.mp4 (H.264, 1280x720, ohne Ton), <name>.png (Vorschaubild),
 * <name>.json (Zeitmarken der Schritte – build.py legt den Sprechertext daran an).
 * Anmeldedaten bleiben im lokalen Profil tools/profile/ (nicht im Repository).
 */
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";

const TOOLS = path.dirname(fileURLToPath(import.meta.url));
const NUGGETS = path.dirname(TOOLS);
const CLIPS = path.join(NUGGETS, "clips");
const OUT = path.join(NUGGETS, "..", "docs", "media", "klick");
const PROFILE = path.join(TOOLS, "profile");
const STATE = path.join(PROFILE, "state.json"); // Sitzungs-Cookies (gehen sonst beim Schließen verloren)
const W = 1280, H = 720;

const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const ids = args.filter((a) => !a.startsWith("--"));

const CDP_PORT = 9333;   // „node tools/record.mjs --serve“ hält Edge offen; Aufnahmen hängen sich dann an

async function attach() {
  try {
    const browser = await chromium.connectOverCDP(`http://127.0.0.1:${CDP_PORT}`, { timeout: 3000 });
    return { ctx: browser.contexts()[0], shared: true, browser };
  } catch { return null; }
}

async function launch({ headed, port }) {
  const ctx = await chromium.launchPersistentContext(PROFILE, {
    channel: "msedge",
    headless: !headed,
    viewport: { width: W, height: H },
    deviceScaleFactor: 1,
    locale: "de-DE",
    colorScheme: "light",
    args: ["--hide-scrollbars", "--disable-features=Translate", ...(port ? [`--remote-debugging-port=${port}`] : [])],
  });
  if (fs.existsSync(STATE)) {
    try { await ctx.addCookies(JSON.parse(fs.readFileSync(STATE, "utf8")).cookies || []); } catch {}
  }
  return ctx;
}

/* ---------- Overlay im Browser: Mauszeiger, Klick-Welle, Schrittanzeige, Anonymisierung ---------- */
function overlayScript({ replace }) {
  const install = () => {
    document.documentElement.spellcheck = false;   // keine roten Rechtschreib-Wellen in Formularfeldern
    if (window.top !== window) return;              // Overlay nur im Hauptfenster (iframes: nur Anonymisierung)
    if (document.getElementById("__rec")) return;
    const root = document.createElement("div");
    root.id = "__rec";
    root.innerHTML = `
      <style>
        #__rec{position:fixed;inset:0;pointer-events:none;z-index:2147483647;font-family:-apple-system,"Segoe UI",Roboto,sans-serif}
        #__cur{position:absolute;left:0;top:0;width:26px;height:26px;transform:translate(-4px,-3px);transition:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}
        .__rip{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:4px solid #298836;background:rgba(41,136,54,.18);animation:__r .7s ease-out forwards}
        @keyframes __r{from{transform:scale(.3);opacity:1}to{transform:scale(1.5);opacity:0}}
        #__cap{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);display:none;align-items:center;gap:12px;
               max-width:80%;padding:10px 20px 10px 10px;border-radius:999px;background:rgba(29,29,31,.86);color:#fff;font-size:20px;line-height:1.3;
               box-shadow:0 6px 24px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
        #__cap b{display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:36px;border-radius:50%;background:#298836;font-size:19px}
        /* Datenschutz: Namensvorschläge der Personensuche nie zeigen */
        .tt-menu,.twitter-typeahead .tt-dataset{display:none!important}
        .__hl{position:absolute;border:3px solid #298836;border-radius:6px;box-shadow:0 0 0 4000px rgba(0,0,0,.18);transition:all .25s}
      </style>
      <svg id="__cur" viewBox="0 0 24 24"><path d="M4 2l15 10.5-6.6 1.3 3.9 7.4-2.9 1.5-3.9-7.5L4 20z" fill="#fff" stroke="#1d1d1f" stroke-width="1.6" stroke-linejoin="round"/></svg>
      <div id="__cap"><b></b><span></span></div>`;
    document.documentElement.appendChild(root);
    const s = window.__recState || { x: 640, y: 360 };
    root.querySelector("#__cur").style.left = s.x + "px";
    root.querySelector("#__cur").style.top = s.y + "px";
    if (s.cap) window.__recCaption(s.cap.n, s.cap.t);
  };
  window.__recCaption = (n, t) => {
    window.__recState = { ...(window.__recState || {}), cap: t ? { n, t } : null };
    const c = document.querySelector("#__cap");
    if (!c) return;
    c.style.display = t ? "flex" : "none";
    c.querySelector("b").textContent = n ?? "";
    c.querySelector("b").style.display = n ? "inline-flex" : "none";
    c.querySelector("span").textContent = t || "";
  };
  window.__recMove = (x, y) => {
    window.__recState = { ...(window.__recState || {}), x, y };
    const c = document.querySelector("#__cur");
    if (c) { c.style.left = x + "px"; c.style.top = y + "px"; }
  };
  window.__recRipple = (x, y) => {
    const r = document.createElement("div");
    r.className = "__rip"; r.style.left = x + "px"; r.style.top = y + "px";
    document.getElementById("__rec")?.appendChild(r);
    setTimeout(() => r.remove(), 800);
  };
  // Namen Dritter u. Ä. ersetzen (Text-Knoten und Attribute), auch bei nachgeladenen Inhalten
  const pairs = Object.entries(replace || {});
  const fix = (node) => {
    if (!pairs.length) return;
    const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let t;
    while ((t = walk.nextNode())) {
      let v = t.nodeValue, o = v;
      for (const [a, b] of pairs) v = v.split(a).join(b);
      if (v !== o) t.nodeValue = v;
    }
    // auch Feldinhalte (z. B. E-Mail im Profil) und Tooltips
    const els = node.querySelectorAll ? [node, ...node.querySelectorAll("input, textarea, [title]")] : [];
    for (const el of els) {
      for (const k of ["value", "title"]) {
        const v0 = k === "value" ? (el.tagName === "INPUT" || el.tagName === "TEXTAREA" ? el.value : null) : el.getAttribute?.("title");
        if (!v0) continue;
        let v = v0;
        for (const [a, b] of pairs) v = v.split(a).join(b);
        if (v !== v0) { if (k === "value") el.value = v; else el.setAttribute("title", v); }
      }
    }
  };
  // Anonymisierung sofort (vor DOMContentLoaded), auch bei Textänderungen an Ort und Stelle und bei per Skript
  // gesetzten Feldwerten (regelmäßiger Durchlauf); das Overlay kommt, sobald <body> existiert.
  let beobachtet = false;
  const beobachte = () => {
    if (beobachtet || !document.documentElement) return;
    beobachtet = true;
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === "characterData") { fix(m.target.parentNode || document.documentElement); continue; }
        for (const n of m.addedNodes) if (n.nodeType === 1 || n.nodeType === 3) fix(n.nodeType === 3 ? n.parentNode || document.documentElement : n);
      }
      if (document.body) install();
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    if (pairs.length) setInterval(() => fix(document.documentElement), 400);
  };
  if (document.documentElement) { fix(document.documentElement); beobachte(); }
  else new MutationObserver((ms, o) => { if (document.documentElement) { o.disconnect(); beobachte(); } }).observe(document, { childList: true });
  const start = () => { beobachte(); install(); fix(document.documentElement); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
}

/* ---------- Hilfsfunktionen für Clip-Skripte ---------- */
function recorder(page, t0) {
  const marks = [];
  let pos = { x: 640, y: 360 };
  const sleep = (ms) => page.waitForTimeout(ms);
  const now = () => (Date.now() - t0) / 1000;

  async function moveTo(x, y, ms = 650) {
    const steps = Math.max(8, Math.round(ms / 16));
    const sx = pos.x, sy = pos.y;
    for (let i = 1; i <= steps; i++) {
      const k = i / steps, e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;  // easeInOut
      const x1 = sx + (x - sx) * e, y1 = sy + (y - sy) * e;
      await page.mouse.move(x1, y1);
      await page.evaluate(([a, b]) => window.__recMove?.(a, b), [x1, y1]).catch(() => {});
      await sleep(ms / steps);
    }
    pos = { x, y };
  }
  async function target(loc) {
    const l = typeof loc === "string" ? page.locator(loc).first() : loc.first ? loc.first() : loc;
    await l.waitFor({ state: "visible", timeout: 20000 });
    await l.scrollIntoViewIfNeeded();
    const b = await l.boundingBox();
    return { l, x: b.x + Math.min(b.width / 2, 60), y: b.y + b.height / 2 };
  }
  const r = {
    page, sleep,
    /** Neuer Schritt: Zeitmarke + Bildunterschrift (n = Nummer oder null) */
    async step(n, text) {
      marks.push({ n, text, t: now() });
      await page.evaluate(([a, b]) => window.__recCaption?.(a, b), [n, text]).catch(() => {});
    },
    async caption(text) { await page.evaluate((b) => window.__recCaption?.(null, b), text).catch(() => {}); },
    async hover(loc, ms = 700) { const { x, y } = await target(loc); await moveTo(x, y, ms); },
    async click(loc, { pause = 450, ms = 700 } = {}) {
      const { l, x, y } = await target(loc);
      await moveTo(x, y, ms);
      await sleep(180);
      await page.evaluate(([a, b]) => window.__recRipple?.(a, b), [x, y]).catch(() => {});
      await l.click();
      await sleep(pause);
    },
    async type(loc, text, { delay = 55, clear = true } = {}) {
      const { l } = await target(loc);
      await r.click(l, { pause: 200 });
      if (clear) await l.fill("");
      await l.pressSequentially(text, { delay });
      await sleep(300);
    },
    async select(loc, value) { const { l } = await target(loc); await r.click(l, { pause: 200 }); await l.selectOption(value); await sleep(400); },
    async goto(url) { await page.goto(url, { waitUntil: "domcontentloaded" }); await page.waitForLoadState("networkidle").catch(() => {}); },
    async idle() { await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {}); },
    marks,
  };
  return r;
}

function ffmpeg(a) { execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...a], { stdio: "inherit" }); }

async function recordClip(id) {
  const file = path.join(CLIPS, `${id}.mjs`);
  if (!fs.existsSync(file)) throw new Error(`Clip nicht gefunden: ${file}`);
  const clip = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default;
  const name = id.replace(/[\\/]/g, "__");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rec-"));
  const att = await attach();
  const ctx = att ? att.ctx : await launch({ headed: flag("--headed") });
  // Namen Dritter: lokale Liste tools/anonym.json (nicht im Repository) + Angaben im Clip
  const anonymFile = path.join(TOOLS, "anonym.json");
  const anonym = fs.existsSync(anonymFile) ? JSON.parse(fs.readFileSync(anonymFile, "utf8")) : {};
  const page = att ? await ctx.newPage() : ctx.pages()[0] || (await ctx.newPage());
  await page.setViewportSize({ width: W, height: H });
  await page.addInitScript(overlayScript, { replace: { ...anonym, ...(clip.replace || {}) } });
  const t0 = Date.now();
  const r = recorder(page, t0);
  // Aufnahme über das DevTools-Protokoll (Screencast): Einzelbilder mit Zeitstempel, ffmpeg setzt sie zusammen
  const frames = [];
  const cdp = await ctx.newCDPSession(page);
  cdp.on("Page.screencastFrame", (f) => {
    frames.push({ t: f.metadata.timestamp - t0 / 1000, data: f.data });
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
  let ok = false, start = 0, dur = 0;
  try {
    if (clip.setup) await clip.setup(r);          // Vorbereitung (wird später herausgeschnitten)
    await r.sleep(300);
    start = (Date.now() - t0) / 1000;
    r.marks.length = 0;
    await r.step(null, null);
    await clip.run(r);
    await r.sleep(clip.tail ?? 1500);
    dur = (Date.now() - t0) / 1000 - start;
    ok = true;
  } finally {
    await cdp.send("Page.stopScreencast").catch(() => {});
    if (!ok) { const e = path.join(os.tmpdir(), `rec-fehler-${name}.png`); await page.screenshot({ path: e }).catch(() => {}); console.error("  Bildschirm beim Fehler:", e); }
    if (clip.cleanup) { try { await clip.cleanup(r); } catch (e) { console.error("  Aufräumen fehlgeschlagen:", e.message.split("\n")[0]); } }  // z. B. Kurseditor schließen (Sperre lösen)
    try { fs.writeFileSync(STATE, JSON.stringify(await ctx.storageState())); } catch {}
    if (att) { await page.close().catch(() => {}); await att.browser.close().catch(() => {}); }  // trennt nur die Verbindung
    else await ctx.close();
    if (ok && frames.length) {
      // Bilder ab Schnittpunkt; das letzte Bild davor gilt ab Sekunde 0
      let first = 0;
      for (let i = 0; i < frames.length; i++) if (frames[i].t <= start) first = i;
      const sel = frames.slice(first).map((f, i) => ({ ...f, t: i === 0 ? 0 : Math.max(0, f.t - start) }));
      const lines = ["ffconcat version 1.0"];
      sel.forEach((f, i) => {
        const fn = path.join(tmp, `f${String(i).padStart(5, "0")}.jpg`);
        fs.writeFileSync(fn, Buffer.from(f.data, "base64"));
        const next = i + 1 < sel.length ? sel[i + 1].t : dur;
        lines.push(`file 'f${String(i).padStart(5, "0")}.jpg'`, `duration ${Math.max(0.001, next - f.t).toFixed(3)}`);
      });
      lines.push(`file 'f${String(sel.length - 1).padStart(5, "0")}.jpg'`);   // relativ zur Liste
      fs.writeFileSync(path.join(tmp, "list.txt"), lines.join("\n"));
      fs.mkdirSync(OUT, { recursive: true });
      const mp4 = path.join(OUT, `${name}.mp4`);
      ffmpeg(["-f", "concat", "-safe", "0", "-i", path.join(tmp, "list.txt"), "-t", dur.toFixed(2), "-an",
              "-vf", `fps=25,scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:white,format=yuv420p`,
              "-c:v", "libx264", "-preset", "slow", "-crf", "26", "-r", "25", "-movflags", "+faststart", mp4]);
      ffmpeg(["-sseof", "-0.6", "-i", mp4, "-frames:v", "1", "-update", "1", path.join(OUT, `${name}.png`)]);
      const marks = r.marks.map((m) => ({ ...m, t: Math.max(0, +(m.t - start).toFixed(2)) })).filter((m) => m.text || m.n);
      fs.writeFileSync(path.join(OUT, `${name}.json`),
        JSON.stringify({ id, titel: clip.title, url: clip.url || null, dauer: +dur.toFixed(2), schritte: marks,
                         aufgenommen: new Date().toISOString().slice(0, 10) }, null, 1));
      console.log(`✓ ${id} (${dur.toFixed(1)} s, ${marks.length} Schritte, ${sel.length} Bilder) → docs/media/klick/${name}.mp4`);
    }
    if (!flag("--keep")) fs.rmSync(tmp, { recursive: true, force: true }); else console.log("Rohbilder:", tmp);
  }
}

async function login() {
  const url = ids[0] || "https://olat.vcrp.de/";
  const ctx = await launch({ headed: true });
  const page = ctx.pages()[0] || (await ctx.newPage());
  await page.goto(url);
  console.log("Bitte im geöffneten Edge-Fenster anmelden und das Fenster danach schließen.");
  // Cookies laufend sichern – beim Schließen ist der Kontext schon weg
  let alive = true;
  ctx.on("close", () => (alive = false));
  ctx.on("page", (pg) => pg.on("close", () => { if (!ctx.pages().length) alive = false; }));
  page.on("close", () => { if (!ctx.pages().length) alive = false; });
  while (alive) {
    try { fs.writeFileSync(STATE, JSON.stringify(await ctx.storageState())); } catch {}
    await new Promise((r) => setTimeout(r, 2000));
  }
  console.log("Anmeldung gespeichert in tools/profile/.");
}

function allClips(dir = CLIPS, base = "") {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? allClips(path.join(dir, e.name), base + e.name + "/")
      : e.name.endsWith(".mjs") && !e.name.startsWith("_") ? [base + e.name.slice(0, -4)] : []);
}

async function serve() {
  const ctx = await launch({ headed: flag("--headed"), port: CDP_PORT });
  const page = ctx.pages()[0] || (await ctx.newPage());
  await page.goto("https://olat.vcrp.de/auth/MyCoursesSite/0").catch(() => {});
  console.log(`Edge läuft (DevTools-Port ${CDP_PORT}). Beenden mit Strg+C.`);
  // Sitzung wach halten und Cookies sichern
  for (;;) {
    await new Promise((r) => setTimeout(r, 120000));
    try { await ctx.request.get("https://olat.vcrp.de/auth/MyCoursesSite/0"); fs.writeFileSync(STATE, JSON.stringify(await ctx.storageState())); } catch {}
  }
}

if (flag("--login")) await login();
else if (flag("--serve")) await serve();
else {
  const list = flag("--all") ? allClips() : ids;
  if (!list.length) { console.log("Aufruf: node tools/record.mjs --login | <clip-id> … | --all"); process.exit(1); }
  let fail = 0;
  for (const id of list) {
    try { await recordClip(id); } catch (e) { fail++; console.error(`✗ ${id}: ${e.message.split("\n")[0]}`); }
  }
  process.exit(fail ? 1 : 0);
}
