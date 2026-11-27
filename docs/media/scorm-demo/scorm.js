/* SCORM-1.2-Anbindung: sucht die API des Lernmanagementsystems (OpenOLAT stellt sie bereit).
   Ohne LMS (z. B. lokal im Browser geöffnet) läuft das Paket im Vorschaumodus weiter. */
const SCORM = (() => {
  let api = null, besterRaw = -1, warBestanden = false;
  function finde(win) {
    for (let i = 0; win && i < 10; i++) {
      if (win.API) return win.API;
      if (win.parent && win.parent !== win) win = win.parent; else break;
    }
    return null;
  }
  return {
    start() {
      api = finde(window) || (window.opener && finde(window.opener));
      if (!api) return false;
      api.LMSInitialize("");
      const st = api.LMSGetValue("cmi.core.lesson_status");
      warBestanden = st === "passed";
      besterRaw = parseFloat(api.LMSGetValue("cmi.core.score.raw")) || -1;
      if (st === "not attempted")
        api.LMSSetValue("cmi.core.lesson_status", "incomplete");
      api.LMSCommit("");
      return true;
    },
    /** Punkte melden: raw/min/max und bestanden/nicht bestanden – ein späterer schwächerer Versuch überschreibt nichts */
    ergebnis(punkte, max, bestanden) {
      if (!api) return false;
      if (warBestanden && !bestanden) return false;
      if (punkte < besterRaw && !(bestanden && !warBestanden)) return false;
      besterRaw = Math.max(besterRaw, punkte); warBestanden = warBestanden || bestanden;
      api.LMSSetValue("cmi.core.score.min", "0");
      api.LMSSetValue("cmi.core.score.max", String(max));
      api.LMSSetValue("cmi.core.score.raw", String(punkte));
      api.LMSSetValue("cmi.core.lesson_status", bestanden ? "passed" : "failed");
      api.LMSCommit("");
      return true;
    },
    ende() { if (api) { api.LMSCommit(""); api.LMSFinish(""); } },
    aktiv: () => !!api,
  };
})();
window.addEventListener("load", () => {
  const ok = SCORM.start();
  const s = document.getElementById("lms");
  if (s) s.textContent = ok ? "Verbunden mit dem Lernmanagementsystem" : "Vorschaumodus (ohne Lernmanagementsystem – Punkte werden nicht übertragen)";
});
window.addEventListener("beforeunload", () => SCORM.ende());
