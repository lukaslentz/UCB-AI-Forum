// Klick für Klick: Personen in den Kurs eintragen
// Demo: Suche nach dem eigenen Konto über Vor- und Nachname, Abbruch vor dem Speichern (nichts wird geändert).
import { DEMO, admin } from "../_olat.mjs";
export default {
  title: "Mitglied hinzufügen",
  async setup(r) { await r.goto(`${DEMO}/Infos/0`); },
  async run(r) {
    const p = r.page;
    await r.sleep(600);
    await r.step(1, "Administration ▸ Mitgliederverwaltung");
    await admin(r, "Mitgliederverwaltung");
    await r.step(2, "Mitglied hinzufügen");
    await r.click(p.locator("a:has-text('Mitglied hinzufügen')").first(), { pause: 300 });
    const m = p.locator(".modal-dialog:visible").first();
    await m.waitFor(); await r.sleep(900);
    await r.step(3, "Person suchen und auswählen");
    const f = m.locator("input[type=text]");
    await r.type(f.nth(2), "Lukas", { delay: 70 });
    await r.type(f.nth(3), "Lentz", { delay: 70 });
    await r.click(m.locator("a:has-text('Suchen')"), { pause: 400 }); await r.idle(); await r.sleep(800);
    await r.click(m.locator("table a:has-text('Auswählen')").first(), { pause: 500 }); await r.idle();
    await r.click(m.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(700);
    await r.click(m.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(700);
    await r.step(4, "Rolle wählen und mit Fertigstellen bestätigen");
    await r.hover(m.locator("label").filter({ hasText: /Betreuer/ }).first(), 700); await r.sleep(800);
    await r.hover(m.locator("label").filter({ hasText: /Teilnehmer/ }).first(), 500); await r.sleep(800);
    await r.hover(m.locator("a:has-text('Fertigstellen')").last(), 700); await r.sleep(1500);
  },
};
