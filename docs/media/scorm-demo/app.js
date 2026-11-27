/* Bedienung: Reiter, Seiten, Test mit ausgelosten Werten. Die Testdaten stehen in window.TEST (von build.py). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Reiter
  $$(".reiter button").forEach((b) => b.addEventListener("click", () => {
    $$(".reiter button").forEach((x) => x.setAttribute("aria-selected", x === b));
    $$(".panel").forEach((p) => (p.hidden = p.id !== b.dataset.ziel));
  }));
  // Seiten blättern
  const seiten = $$(".seite"); let akt = 0;
  const zeige = (i) => { akt = Math.max(0, Math.min(seiten.length - 1, i)); seiten.forEach((s, j) => (s.hidden = j !== akt));
    $("#seitennr").textContent = `Seite ${akt + 1} von ${seiten.length}`; window.scrollTo(0, 0); };
  $("#zurueck").onclick = () => zeige(akt - 1); $("#weiter").onclick = () => zeige(akt + 1); zeige(0);

  // Zahlen: Dezimalkomma, sinnvolle Stellen
  const fmt = (v, d) => {
    if (d === undefined) d = Number.isInteger(v) ? 0 : Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2;
    return Number(v).toFixed(d).replace(".", ",");
  };
  const rechne = (expr, w) => {
    const namen = Object.keys(w);
    const f = new Function(...namen, "pi", "sqrt", "sin", "cos", "tan", "abs", "min", "max", `return (${expr});`);
    return f(...namen.map((n) => w[n]), Math.PI, Math.sqrt, Math.sin, Math.cos, Math.tan, Math.abs, Math.min, Math.max);
  };
  const ziehe = (a) => {
    for (let k = 0; k < 500; k++) {
      const w = {};
      for (const [n, liste] of Object.entries(a.werte)) w[n] = liste[Math.floor(Math.random() * liste.length)];
      for (const [n, e] of Object.entries(a.abgeleitet || {})) w[n] = rechne(e, w);
      if (!a.bedingung || rechne(a.bedingung, w)) return w;
    }
    throw new Error("keine passenden Werte");
  };
  const setze = (t, w) => t.replace(/\{(\w+)(?::(\d))?\}/g, (_, n, d) => fmt(w[n], d === undefined ? undefined : +d));
  const mische = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  let aufgaben = [];
  function neuerVersuch() {
    const box = $("#aufgaben"); box.innerHTML = ""; $("#ergebnis").hidden = true; $("#abgeben").disabled = false;
    aufgaben = window.TEST.map((a, i) => {
      const el = document.createElement("fieldset"); el.className = "aufgabe";
      const w = a.typ === "num" ? ziehe(a) : null;
      const kopf = `<legend>Aufgabe ${i + 1}</legend><p>${w ? setze(a.f, w) : a.f}</p>`;
      if (a.typ === "num") {
        el.innerHTML = `${kopf}<label class="zahl"><input type="text" inputmode="decimal" aria-label="Ergebnis"> ${a.e}</label>`;
      } else {
        const typ = a.typ === "mca" ? "checkbox" : "radio";
        el.innerHTML = kopf + mische(a.o.length).map((k) =>
          `<label class="option"><input type="${typ}" name="a${i}" value="${k}"> <span>${a.o[k]}</span></label>`).join("");
      }
      el.insertAdjacentHTML("beforeend", `<div class="fb" hidden></div>`);
      box.appendChild(el);
      return { a, w, el };
    });
  }
  function auswerten() {
    // Nach der Auswertung sperren, bis „Neuer Versuch“ neue Werte auslost (sonst Lösungen abschreiben und erneut abgeben)
    $$("#aufgaben input").forEach((i) => (i.disabled = true));
    $("#abgeben").disabled = true;
    let punkte = 0;
    for (const { a, w, el } of aufgaben) {
      let ok;
      if (a.typ === "num") {
        const roh = (el.querySelector("input").value || "").replace(/\s+/g, "");
        const v = /^-?\d+([.,]\d+)?$/.test(roh) ? parseFloat(roh.replace(",", ".")) : NaN;   // nur eine Zahl
        const soll = w[a.a];
        ok = isFinite(v) && Math.abs(v - soll) <= Math.abs(soll) * a.tol;
      } else {
        const an = $$("input:checked", el).map((x) => +x.value).sort().join(",");
        ok = an === [].concat(a.r).sort().join(",");
      }
      punkte += ok ? 1 : 0;
      el.classList.toggle("richtig", ok); el.classList.toggle("falsch", !ok);
      const fb = el.querySelector(".fb"); fb.hidden = false;
      fb.innerHTML = (ok ? "<b>Richtig.</b> " : "<b>Nicht richtig.</b> ") + (w ? setze(a.fb, w) : a.fb);
    }
    const max = aufgaben.length, bestanden = punkte / max >= window.BESTEHEN;
    const e = $("#ergebnis"); e.hidden = false;
    e.className = "ergebnis " + (bestanden ? "ok" : "nein");
    e.innerHTML = `<b>${punkte} von ${max} Punkten</b> – ${bestanden ? "bestanden" : "nicht bestanden"} (Schwelle ${Math.round(window.BESTEHEN * 100)} %).`
      ;
    const gemeldet = SCORM.ergebnis(punkte, max, bestanden);
    if (SCORM.aktiv()) e.innerHTML += gemeldet ? " Das Ergebnis wurde an OpenOLAT übertragen."
                                                : " Ihr besseres früheres Ergebnis bleibt in OpenOLAT gespeichert.";
    e.scrollIntoView({ behavior: "smooth" });
  }
  $("#abgeben").onclick = auswerten;
  $("#neu").onclick = neuerVersuch;
  neuerVersuch();
})();
