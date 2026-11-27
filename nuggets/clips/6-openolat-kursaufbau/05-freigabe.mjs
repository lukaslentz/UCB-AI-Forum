// Klick für Klick: Freigabe und Status (nur zeigen – im Demo-Kurs wird nichts gespeichert, Status bleibt „Vorbereitung“)
import { DEMO, admin } from "../_olat.mjs";
export default {
  title: "Freigeben und prüfen",
  async setup(r) { await r.goto(`${DEMO}/Infos/0`); },
  async run(r) {
    const p = r.page;
    await r.sleep(800);
    await r.step(1, "Administration ▸ Einstellungen ▸ Freigabe");
    await admin(r, "Einstellungen");
    await r.click(p.locator("a").filter({ hasText: /^\s*Freigabe\s*$/ }).first(), { pause: 300 }); await r.idle(); await r.sleep(1200);
    await r.step(2, "Zugang: Buchbare und offene Angebote, dann Angebot hinzufügen");
    await r.hover(p.locator("label").filter({ hasText: /Buchbare und offene Angebote/ }).first(), 700); await r.sleep(1200);
    await r.hover(p.locator("a, button").filter({ hasText: /Angebot hinzufügen/ }).first(), 700); await r.sleep(1600);
    await r.step(3, "Status: Veröffentlicht");
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" })); await r.sleep(700);
    await r.click(p.locator("a:has-text('Vorbereitung')").first(), { pause: 700 });
    await r.hover(p.locator(".dropdown-menu:visible a").filter({ hasText: /Veröffentlicht/ }).first(), 700);
    await r.sleep(2000);
    await p.keyboard.press("Escape");
  },
  tail: 600,
};
