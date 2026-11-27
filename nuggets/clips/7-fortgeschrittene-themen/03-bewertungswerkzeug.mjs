// Klick für Klick: Bewertungswerkzeug öffnen (Demo-Kurs ohne Teilnehmende)
import { DEMO, admin } from "../_olat.mjs";
export default {
  title: "Bewertungswerkzeug öffnen",
  async setup(r) { await r.goto(`${DEMO}/Infos/0`); },
  async run(r) {
    const p = r.page;
    await r.sleep(800);
    await r.step(1, "Administration ▸ Bewertungswerkzeug");
    await admin(r, "Bewertungswerkzeug");
    await r.sleep(1500);
    await r.step(2, "Ansicht nach Teilnehmenden oder nach Kursbausteinen");
    await r.hover(p.locator("a").filter({ hasText: /Teilnehmer\*innen/ }).first(), 700); await r.sleep(900);
    await r.click(p.locator("#o_main_left a, .o_tree a").filter({ hasText: "KI-Forum Demo" }).first(), { pause: 300 });
    await r.idle(); await r.sleep(1500);
    await r.step(3, "Filtern, z. B. nach Status");
    const f = p.locator("a, button").filter({ hasText: /^\s*Status\s*$/ }).first();
    if (await f.count()) { await r.click(f, { pause: 1800 }); await p.keyboard.press("Escape"); }
    else await r.sleep(1800);
  },
  tail: 800,
};
