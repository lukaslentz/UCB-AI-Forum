// Klick für Klick: Kursbaustein „Seite“ einfügen
import { editorSchliessen, editor, baustein, reiter, titel, knoten } from "../_olat.mjs";
export default {
  cleanup: editorSchliessen,
  title: "Kursbaustein einfügen",
  async setup(r) { await editor(r); },
  async run(r) {
    const p = r.page;
    await r.sleep(600);
    await r.step(1, "Stelle im Kursmenü wählen ▸ Kursbausteine einfügen");
    await knoten(r);
    await r.step(2, "Typ wählen: Seite");
    await baustein(r, "Seite");
    await r.step(3, "Titel und Beschreibung: sprechender Titel");
    await titel(r, "Woche 1: Begrüßung");
    await r.step(4, "Seiteninhalt ▸ Seite editieren");
    await reiter(r, "Seiteninhalt");
    await r.click(p.locator("#o_main_center a:has-text('Seite editieren')").first(), { pause: 300 });
    await r.idle(); await r.sleep(2200);
  },
};
