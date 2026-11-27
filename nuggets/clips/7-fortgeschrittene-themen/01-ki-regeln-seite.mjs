// Klick für Klick: Seite „KI-Regeln“ anlegen und publizieren (im Demo-Kurs, Status bleibt „Vorbereitung“)
import { editorSchliessen, editor, baustein, reiter, titel, knoten, textBlock, zurueck } from "../_olat.mjs";
export default {
  cleanup: editorSchliessen,
  title: "Seite KI-Regeln anlegen",
  async setup(r) { await editor(r); },
  async run(r) {
    const p = r.page, mc = p.locator("#o_main_center");
    await r.sleep(600);
    await r.step(1, "Kursbausteine einfügen ▸ Seite");
    await knoten(r);
    await baustein(r, "Seite");
    await r.step(2, "Titel: KI-Regeln dieser Veranstaltung");
    await titel(r, "KI-Regeln dieser Veranstaltung");
    await r.step(3, "Text einfügen; im Lernpfad: obligatorisch, Bestätigung");
    await reiter(r, "Seiteninhalt");
    await r.click(mc.locator("a:has-text('Seite editieren')").first(), { pause: 300 }); await r.idle(); await r.sleep(700);
    await textBlock(r, "Erlaubt: KI zum Üben und für Feedback. Pflicht: KI-Anteile in Abgaben kennzeichnen. Nicht erlaubt: KI in der Klausur.", 22);
    await r.sleep(800);
    await zurueck(r);
    await reiter(r, "Lernpfad");
    await r.click(mc.locator("label").filter({ hasText: /^\s*Obligatorisch\s*$/ }).first(), { pause: 400 });
    await r.click(mc.locator("label").filter({ hasText: /Bestätigung durch/ }).first(), { pause: 400 });
    await r.click(mc.locator("button:has-text('Speichern')").first(), { pause: 300 }); await r.idle(); await r.sleep(700);
    await r.step(4, "Publizieren");
    await r.click(p.locator("a:has-text('Publizieren')").first(), { pause: 300 }); await r.idle(); await r.sleep(1200);
    const m = p.locator(".modal-dialog:visible").first();
    // Schritt „Änderung des Kurszugriffs“ zeigen (Status bleibt Vorbereitung), dann fertigstellen – keinen Katalogeintrag anlegen
    await r.click(m.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(1500);
    await r.click(m.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(800);
    await r.select(m.locator("select").first(), { label: "Nein" });   // keinen Katalogeintrag
    await r.click(m.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(900);
    await r.click(m.locator("a:has-text('Fertigstellen')").last(), { pause: 300 }); await r.idle(); await r.sleep(1800);
    if (await p.locator(".modal-dialog:visible").count()) throw new Error("Publizieren nicht abgeschlossen");
  },
};
