// Klick für Klick: Seite einfügen und mit Text befüllen
import { editorSchliessen, editor, baustein, reiter, titel, knoten, textBlock, zurueck } from "../_olat.mjs";
export default {
  cleanup: editorSchliessen,
  title: "Seite einfügen und befüllen",
  async setup(r) { await editor(r); },
  async run(r) {
    const p = r.page;
    await r.sleep(600);
    await r.step(1, "Kursbausteine einfügen ▸ Seite");
    await knoten(r);
    await baustein(r, "Seite");
    await r.step(2, "Sprechenden Titel vergeben");
    await titel(r, "Organisatorisches");
    await r.step(3, "Seiteninhalt ▸ Seite editieren");
    await reiter(r, "Seiteninhalt");
    await r.click(p.locator("#o_main_center a:has-text('Seite editieren')").first(), { pause: 300 });
    await r.idle(); await r.sleep(900);
    await r.step(4, "Inhalt hinzufügen ▸ Text – wird automatisch gespeichert");
    await textBlock(r, "Vorlesung: dienstags 10 bis 12 Uhr. Übung: donnerstags 14 bis 16 Uhr. Fragen bitte ins Forum.");
    await r.sleep(1000);
    await zurueck(r); await r.sleep(500);
  },
};
