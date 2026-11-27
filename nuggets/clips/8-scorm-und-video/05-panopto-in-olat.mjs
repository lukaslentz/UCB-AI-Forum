// Klick für Klick: Panopto-Video per HTML (iframe) in eine OpenOLAT-Seite einbetten
// Voraussetzung: Einbettungscode aus Clip 04 (lokale Datei).
import fs from "node:fs";
import { editorSchliessen, editor, baustein, reiter, titel, knoten } from "../_olat.mjs";
const CODEDATEI = new URL("../../tools/profile/panopto-embed.html", import.meta.url);   // lokal, nicht im Repository
export default {
  cleanup: editorSchliessen,
  title: "Panopto-Video in OpenOLAT einbetten",
  async setup(r) { await editor(r); },
  async run(r) {
    const p = r.page, mc = p.locator("#o_main_center");
    const code = fs.readFileSync(CODEDATEI, "utf8").trim();
    await r.sleep(600);
    await r.step(1, "Kursbaustein HTML-Seite einfügen und benennen");
    await knoten(r);
    await baustein(r, "HTML-Seite");
    await titel(r, "Video: Zugstab (Panopto)");
    await r.step(2, "Seiteninhalt ▸ Erstellen ▸ Dateiname vergeben");
    await reiter(r, "Seiteninhalt");
    await r.click(mc.locator("a").filter({ hasText: /^\s*Erstellen\s*$/ }).first(), { pause: 600 });
    const d = p.locator(".modal-dialog:visible").first();
    await r.type(d.locator("input[type=text]").nth(1), "video-zugstab.html", { delay: 40 });
    await r.click(d.locator("button:has-text('Erstellen')").first(), { pause: 300 }); await r.idle(); await r.sleep(2000);
    await r.step(3, "Quelltext öffnen ▸ Einbettungscode einfügen ▸ Speichern");
    await r.click(p.locator("button[aria-label='Quelltext']").last(), { pause: 800 });
    const ta = p.locator(".tox-dialog textarea").first();
    await r.click(ta, { pause: 200 });
    await ta.fill("<p>Demo-Video aus Panopto:</p>\n" + code);
    await r.sleep(1800);
    await r.click(p.locator(".tox-dialog button").filter({ hasText: /^\s*Speichern\s*$/ }).first(), { pause: 2500 });
    await r.click(p.locator("a").filter({ hasText: /^\s*Speichern und schliessen\s*$/ }).first(), { pause: 300 }); await r.idle(); await r.sleep(1500);
    await r.step(4, "Publizieren – das Video erscheint im Kurs");
    await r.click(p.locator("a:has-text('Publizieren')").first(), { pause: 300 }); await r.idle(); await r.sleep(1200);
    const w = p.locator(".modal-dialog:visible").first();
    await r.click(w.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(700);
    await r.click(w.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(600);
    await r.select(w.locator("select").first(), { label: "Nein" });
    await r.click(w.locator("a:has-text('Weiter')").last(), { pause: 400 }); await r.idle(); await r.sleep(600);
    await r.click(w.locator("a:has-text('Fertigstellen')").last(), { pause: 300 }); await r.idle(); await r.sleep(1200);
    // Kursansicht: Seite mit eingebettetem Video zeigen
    await r.click(p.locator(".o_breadcrumb_close a:visible").first(), { pause: 300 }); await r.idle(); await r.sleep(1200);
    await r.click(p.locator("#o_main_left a, .o_tree a").filter({ hasText: /Video: Zugstab/ }).last(), { pause: 300 }); await r.idle();
    await r.sleep(4000);
  },
};
