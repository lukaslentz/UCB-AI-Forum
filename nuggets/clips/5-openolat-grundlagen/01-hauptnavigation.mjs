// Klick für Klick: Die Hauptnavigation von OpenOLAT
import { OLAT, nav } from "../_olat.mjs";
export default {
  title: "Die Hauptnavigation",
  async setup(r) { await r.goto(`${OLAT}/auth/MyCoursesSite/0`); },
  async run(r) {
    const p = r.page;
    await r.sleep(700);
    await r.step(1, "Kurse: Ihre Kurse und Favoriten");
    await r.click(nav(p, "Kurse")); await r.idle(); await r.sleep(1800);
    await r.step(2, "Gruppen");
    await r.click(nav(p, "Gruppen")); await r.idle(); await r.sleep(1800);
    await r.step(3, "Autorenbereich: Kurse und Lernressourcen erstellen");
    await r.click(nav(p, "Autorenbereich")); await r.idle(); await r.sleep(1800);
    await r.step(4, "Persönliche Werkzeuge: Profil, Einstellungen, Abmelden");
    await r.click(p.locator("#o_sel_navbar_my_menu_caret"), { pause: 2600 });
  },
};
