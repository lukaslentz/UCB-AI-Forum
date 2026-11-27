// Klick für Klick: Test-Baustein einfügen und Test-Lernressource auswählen
// Demo: Die Auswahl wird nur gezeigt, nicht bestätigt (keine Verknüpfung mit echten Tests).
import { editorSchliessen, editor, baustein, reiter, knoten } from "../_olat.mjs";
export default {
  cleanup: editorSchliessen,
  title: "Test in einen Kurs einbinden",
  async setup(r) { await editor(r); },
  async run(r) {
    const p = r.page, mc = p.locator("#o_main_center");
    await r.sleep(600);
    await r.step(1, "Kursbausteine einfügen ▸ Test");
    await knoten(r);
    await baustein(r, "Test");
    await r.step(2, "Reiter Test-Konfiguration");
    await reiter(r, "Test-Konfiguration");
    await r.sleep(800);
    await r.step(3, "Test-Lernressource: Auswählen");
    await r.click(mc.locator("a, button").filter({ hasText: /^\s*Auswählen\s*$/ }).first(), { pause: 300 });
    await r.idle(); await r.sleep(1200);
    const m = p.locator(".modal-dialog:visible").first();
    await r.step(4, "Eigenen Test aus dem Autorenbereich wählen");
    await r.click(m.locator("a").filter({ hasText: /^\s*Meine Einträge\s*$/ }).first(), { pause: 300 }); await r.idle(); await r.sleep(1000);
    await r.hover(m.locator("table tbody tr").nth(1), 700); await r.sleep(600);
    await r.hover(m.locator("table tbody tr").nth(1).locator("td").last(), 600);
    await r.sleep(1800);
  },
  tail: 500,
};
