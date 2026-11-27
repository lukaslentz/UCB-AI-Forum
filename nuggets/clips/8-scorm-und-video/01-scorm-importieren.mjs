// Klick für Klick: SCORM-Paket als Kursbaustein einbinden, Punkte übertragen, Schwelle setzen, publizieren
// Legt im Demo-Kurs einen SCORM-Baustein und eine Demo-Lernressource an (Titel mit „bitte ignorieren“).
import { editorSchliessen, editor, baustein, reiter, knoten } from "../_olat.mjs";
import { fileURLToPath } from "node:url";
const ZIP = fileURLToPath(new URL("../../../docs/media/downloads/KI-Forum_SCORM-Demo_SCORM12.zip", import.meta.url));
export default {
  cleanup: editorSchliessen,
  title: "SCORM-Paket in OpenOLAT einbinden",
  async setup(r) { await editor(r); },
  async run(r) {
    const p = r.page, mc = p.locator("#o_main_center");
    await r.sleep(600);
    await r.step(1, "Kursbausteine einfügen ▸ SCORM 1.2");
    await knoten(r);
    await baustein(r, "SCORM 1.2");
    await r.step(2, "Lerninhalt ▸ Auswählen oder importieren ▸ Datei importieren");
    await reiter(r, "Lerninhalt");
    await r.click(mc.locator("a:has-text('Auswählen oder importieren')").first(), { pause: 300 }); await r.idle(); await r.sleep(900);
    await r.click(p.locator(".modal-dialog:visible a").filter({ hasText: /Datei importieren/ }).first(), { pause: 300 }); await r.idle(); await r.sleep(800);
    const m = p.locator(".modal-dialog:visible").last();
    await r.hover(m.locator("button:has-text('Datei auswählen'), input[type=file]").first(), 600);
    await m.locator("input[type=file]").setInputFiles(ZIP);
    await r.sleep(2500);
    await r.type(m.locator("input[type=text]").first(), "KI-Forum Demo – SCORM Zugstab (bitte ignorieren)", { delay: 30 });
    await r.click(m.locator("button:has-text('Importieren')").first(), { pause: 300 }); await r.idle(); await r.sleep(2500);
    await r.step(3, "Bewertung: Score übertragen, bestanden ab 4 von 5 Punkten");
    await r.click(mc.locator("label").filter({ hasText: /^\s*Score übertragen\s*$/ }).first(), { pause: 500 }); await r.idle();
    await r.type(mc.getByLabel(/Maximal erreichbare Punkte/).first(), "5");
    await r.type(mc.getByLabel(/Notwendige Punktzahl/).first(), "4");
    await r.click(mc.locator("button:has-text('Speichern')").last(), { pause: 300 }); await r.idle(); await r.sleep(1000);
    await r.step(4, "Publizieren (ohne Katalogeintrag)");
    await r.click(p.locator("a:has-text('Publizieren')").first(), { pause: 300 }); await r.idle(); await r.sleep(1200);
    const w = p.locator(".modal-dialog:visible").first();
    await r.click(w.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(900);
    await r.click(w.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(700);
    await r.select(w.locator("select").first(), { label: "Nein" });
    await r.click(w.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(700);
    await r.click(w.locator("a:has-text('Fertigstellen')").last(), { pause: 300 }); await r.idle(); await r.sleep(1800);
    if (await p.locator(".modal-dialog:visible").count()) throw new Error("Publizieren nicht abgeschlossen");
  },
};
