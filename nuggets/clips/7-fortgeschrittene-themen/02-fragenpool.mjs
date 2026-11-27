// Klick für Klick: Fragen in den Fragenpool bringen (Dialoge zeigen und abbrechen – es wird nichts angelegt)
import { OLAT, nav, abbrechen } from "../_olat.mjs";
export default {
  title: "Fragen in den Fragenpool übernehmen",
  async setup(r) { await r.goto(`${OLAT}/auth/MyCoursesSite/0`); },
  async run(r) {
    const p = r.page, mc = p.locator("#o_main_center");
    await r.sleep(600);
    await r.step(1, "Fragenpool ▸ Meine Fragen");
    await r.click(nav(p, "Fragenpool")); await r.idle();
    await r.click(p.locator("a:has-text('Meine Fragen')").first(), { pause: 300 }); await r.idle(); await r.sleep(1000);
    await r.step(2, "Import: QTI-Archiv oder Excelimport per Kopieren und Einfügen");
    await r.click(mc.locator("a:has-text('Import')").first(), { pause: 900 });
    const pop = p.locator(".popover:visible").first();
    await r.hover(pop.locator("a").filter({ hasText: "ZIP" }).first(), 500); await r.sleep(700);
    await r.hover(pop.locator("a").filter({ hasText: "Excelimport" }).first(), 500); await r.sleep(1200);
    await p.keyboard.press("Escape"); await r.sleep(300);
    await p.mouse.click(1000, 90); await r.sleep(400);
    await r.step(3, "Frage erstellen: Titel und Fragetyp");
    await r.click(mc.locator("a:has-text('Frage erstellen')").first(), { pause: 600 });
    const m = p.locator(".modal-dialog:visible").first();
    await r.type(m.locator("input[type=text]").first(), "Median oder Mittelwert?");
    await r.hover(m.locator("select").first(), 600); await r.sleep(1200);
    await abbrechen(r);
    await r.step(4, "KI Frage (beta): Vorschläge aus eigenem Text – immer prüfen");
    await r.click(mc.locator("a:has-text('KI Frage')").first(), { pause: 3400 });
    await abbrechen(r); await r.sleep(400);
  },
};
