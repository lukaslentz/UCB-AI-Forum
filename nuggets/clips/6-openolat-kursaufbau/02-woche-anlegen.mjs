// Klick für Klick: Eine Woche als Struktur-Baustein anlegen
import { editorSchliessen, editor, baustein, titel, knoten } from "../_olat.mjs";
export default {
  cleanup: editorSchliessen,
  title: "Woche anlegen",
  async setup(r) { await editor(r); },
  async run(r) {
    await r.sleep(600);
    await r.step(1, "Stelle im Kursbaum markieren");
    await knoten(r);
    await r.step(2, "Kursbausteine einfügen ▸ Struktur");
    await baustein(r, "Struktur");
    await r.step(3, "Klaren Titel vergeben");
    await titel(r, "Woche 2: Beschreibende Statistik");
    await r.step(4, "Darunter die Inhalte einfügen, z. B. eine Seite");
    await baustein(r, "Seite");
    await titel(r, "Lernziele Woche 2");
    await r.sleep(1200);
  },
};
