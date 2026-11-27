/*
 * Seitenassistent: beantwortet Fragen zum Inhalt dieser Website.
 * Läuft vollständig im Browser – nutzt den Suchindex der Seite (search/search_index.json),
 * sendet keine Daten an Dritte und verwendet kein Sprachmodell.
 * Er findet die passendsten Abschnitte und zeigt sie mit Auszug und Link.
 */
(() => {
  "use strict";
  const STOP = new Set(("aber alle allem allen aller alles als also am an ander andere anderem anderen anderer anderes auch auf aus bei bin bis bist da damit dann das dass dein deine dem den denn der des dessen die dies diese diesem diesen dieser dieses doch dort du durch ein eine einem einen einer eines er es etwas euer eure für gegen gibt hab habe haben hat hatte hier hin hinter ich ihr ihre im in ist ja jede jedem jeden jeder jedes jetzt kann kein keine können man mein meine mich mir mit muss nach nicht nichts noch nun nur ob oder ohne sehr sein seine sich sie sind so solche soll sollte sondern um und uns unser unter viel vom von vor wann war was weg weil welche welchem welchen welcher welches wenn wer werde werden wie wieder will wir wird wo womit wozu würde zu zum zur über bitte geht gehe mache machen wie man ich kann was ist").split(" "));
  const norm = (s) => s.toLowerCase()
    .replace(/<[^>]+>/g, " ")
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, " ");
  const stem = (w) => w.length > 5 ? w.replace(/(ungen|ung|en|er|es|em|e|n|s)$/, "") : w;
  const tokens = (s) => norm(s).split(" ").filter((w) => w.length > 1 && !STOP.has(w)).map(stem);

  let index = null, df = null, avg = 0;
  const base = (() => {
    try { return new URL(JSON.parse(document.getElementById("__config").textContent).base, location.href).href; }
    catch { return new URL(".", location.href).href; }
  })();

  async function lade() {
    if (index) return;
    const r = await fetch(new URL("search/search_index.json", base));
    const data = await r.json();
    index = data.docs.filter((d) => d.text && d.text.length > 40).map((d) => {
      const tt = tokens(d.title), tx = tokens(d.text);
      const tf = new Map();
      for (const w of tx) tf.set(w, (tf.get(w) || 0) + 1);
      for (const w of tt) tf.set(w, (tf.get(w) || 0) + 3);   // Überschriften zählen mehr
      return { ...d, tf, len: tx.length + tt.length };
    });
    df = new Map();
    for (const d of index) for (const w of d.tf.keys()) df.set(w, (df.get(w) || 0) + 1);
    avg = index.reduce((s, d) => s + d.len, 0) / index.length;
  }

  function suche(frage) {
    const q = [...new Set(tokens(frage))];
    if (!q.length) return [];
    const N = index.length, k1 = 1.4, b = 0.75;
    const treffer = [];
    for (const d of index) {
      let s = 0, gefunden = 0;
      for (const w of q) {
        let f = d.tf.get(w) || 0, schl = w;
        if (!f) {   // Teilwort (z. B. „scorm“ in „scormpaket“)
          for (const [k, v] of d.tf) if (k.length > 4 && w.length > 3 && (k.startsWith(w) || w.startsWith(k))) { f = v * 0.5; schl = k; break; }
        }
        if (!f) continue;
        gefunden++;
        const n = df.get(schl) || 1;
        const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
        s += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / avg));
      }
      if (gefunden) treffer.push({ d, s: s * (0.5 + gefunden / q.length) });
    }
    treffer.sort((x, y) => y.s - x.s);
    // pro Seite höchstens zwei Abschnitte
    const proSeite = new Map(), out = [];
    for (const t of treffer) {
      const seite = t.d.location.split("#")[0];
      if ((proSeite.get(seite) || 0) >= 2) continue;
      proSeite.set(seite, (proSeite.get(seite) || 0) + 1);
      out.push(t);
      if (out.length >= 4) break;
    }
    return { q, out };
  }

  const deko = (s) => { const t = document.createElement("textarea"); t.innerHTML = s; return t.value; };
  function auszug(text, q) {
    const plain = deko(text.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
    const saetze = plain.split(/(?<=[.!?])\s+/);
    let best = saetze[0] || plain, bs = -1;
    for (const s of saetze) {
      const tk = new Set(tokens(s));
      const sc = q.filter((w) => tk.has(w)).length;
      if (sc > bs) { bs = sc; best = s; }
    }
    return best.length > 260 ? best.slice(0, 257) + " …" : best;
  }

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function baue() {
    const knopf = document.createElement("button");
    knopf.className = "assistent-knopf";
    knopf.type = "button";
    knopf.setAttribute("aria-haspopup", "dialog");
    knopf.setAttribute("aria-expanded", "false");
    knopf.setAttribute("aria-controls", "assistent-panel");
    knopf.innerHTML = '<span aria-hidden="true">?</span> Fragen zur Seite';
    const panel = document.createElement("div");
    panel.className = "assistent-panel";
    panel.id = "assistent-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Seitenassistent");
    panel.hidden = true;
    panel.innerHTML = `
      <div class="assistent-kopf"><strong>Seitenassistent</strong>
        <button type="button" class="assistent-zu" aria-label="Schließen">×</button></div>
      <div class="assistent-verlauf" aria-live="polite">
        <p class="assistent-info">Stellen Sie eine Frage zum Inhalt dieser Website, z. B.
        <a href="#" data-f="Wie binde ich ein Panopto-Video in OpenOLAT ein?">Wie binde ich ein Panopto-Video ein?</a> ·
        <a href="#" data-f="Wie setze ich eine Punkteschwelle für SCORM?">Punkteschwelle für SCORM?</a> ·
        <a href="#" data-f="Beamer oder PowerPoint?">Beamer oder PowerPoint?</a></p>
        <p class="assistent-hinweis">Der Assistent durchsucht nur diese Website direkt in Ihrem Browser und zeigt passende Abschnitte –
        er ist kein Chatbot und sendet nichts an Dritte. <a href="${base}hilfe/">Hilfe</a></p>
      </div>
      <form class="assistent-form"><label class="assistent-sr" for="assistent-frage">Ihre Frage</label>
        <input id="assistent-frage" type="text" autocomplete="off" placeholder="Ihre Frage …" maxlength="300">
        <button type="submit">Fragen</button></form>`;
    document.body.append(knopf, panel);
    const verlauf = panel.querySelector(".assistent-verlauf");
    const feld = panel.querySelector("input");
    const auf = (offen) => { panel.hidden = !offen; knopf.setAttribute("aria-expanded", String(offen)); if (offen) feld.focus(); };
    knopf.addEventListener("click", () => auf(panel.hidden));
    panel.querySelector(".assistent-zu").addEventListener("click", () => { auf(false); knopf.focus(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { auf(false); knopf.focus(); } });

    async function frage(text) {
      text = text.trim();
      if (!text) return;
      verlauf.insertAdjacentHTML("beforeend", `<p class="assistent-frage">${esc(text)}</p>`);
      const antwort = document.createElement("div");
      antwort.className = "assistent-antwort";
      antwort.textContent = "Suche …";
      verlauf.append(antwort);
      try {
        await lade();
        const { q, out } = suche(text);
        if (!out || !out.length) {
          antwort.innerHTML = 'Dazu habe ich auf dieser Website nichts gefunden. Versuchen Sie andere Begriffe, nutzen Sie die Suche oben oder schreiben Sie einen <a href="' + base + 'community/wuensche/">Wunsch</a>.';
        } else {
          antwort.innerHTML = "<p>Das habe ich dazu gefunden:</p>" + out.map(({ d }) => {
            const seite = d.location.split("#")[0];
            const titel = (index.find((x) => x.location === seite) || {}).title;
            return `<a class="assistent-treffer" href="${base}${d.location}">
              <span class="assistent-ort">${esc(titel && titel !== d.title ? titel + " › " : "")}${esc(deko(d.title.replace(/<[^>]+>/g, "")))}</span>
              <span class="assistent-auszug">${esc(auszug(d.text, q))}</span></a>`;
          }).join("");
        }
      } catch (e) {
        antwort.textContent = "Der Suchindex konnte nicht geladen werden.";
      }
      verlauf.scrollTop = verlauf.scrollHeight;
    }
    panel.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); frage(feld.value); feld.value = ""; });
    verlauf.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-f]");
      if (a) { e.preventDefault(); frage(a.dataset.f); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baue); else baue();
})();
