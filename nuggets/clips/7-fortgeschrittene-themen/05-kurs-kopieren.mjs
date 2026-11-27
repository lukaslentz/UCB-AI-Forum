// Klick für Klick: Kurs exportieren oder kopieren
// Der Kopieren-Dialog wird nicht bestätigt; der Clip endet vor dem Abbrechen
// (OpenOLAT 20.3 meldet nach Eingabe + Abbrechen fälschlich „Sie wurden abgemeldet“).
import { DEMO, admin } from "../_olat.mjs";
export default {
  title: "Kurs kopieren oder exportieren",
  async setup(r) { await r.goto(`${DEMO}/Infos/0`); },
  async run(r) {
    const p = r.page;
    await r.sleep(1200);
    await r.step(1, "Im Kurs: Menü Administration");
    await r.click(p.locator("a:has-text('Administration')").first(), { pause: 900 });
    await r.step(2, "Inhalt exportieren: Archivdatei herunterladen");
    await r.hover(p.locator(".dropdown-menu:visible a").filter({ hasText: "Inhalt exportieren" }).first(), 700);
    await r.sleep(1800);
    await r.step(3, "Kopieren: für das nächste Semester");
    await r.click(p.locator(".dropdown-menu:visible a").filter({ hasText: /^\s*Kopieren\s*$/ }).first(), { pause: 300 });
    await r.idle(); await r.sleep(900);
    const m = p.locator(".modal-dialog:visible").first();
    await r.step(4, "Neuen Titel mit dem passenden Semester vergeben");
    await r.type(m.locator("input[type=text]").first(), "KI-Forum Demo – Statistik WiSe 2027/28 (bitte ignorieren)", { delay: 35 });
    await r.hover(m.locator("button:has-text('Kopieren')").first(), 600);
    await r.sleep(1600);
  },
  tail: 400,
};
