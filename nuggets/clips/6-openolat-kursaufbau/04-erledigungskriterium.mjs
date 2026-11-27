// Klick für Klick: Erledigungskriterium im Lernpfad festlegen
import { editorSchliessen, editor, reiter, knoten } from "../_olat.mjs";
export default {
  cleanup: editorSchliessen,
  title: "Erledigungskriterium im Lernpfad",
  async setup(r) { await editor(r); },
  async run(r) {
    const p = r.page, mc = p.locator("#o_main_center");
    await r.sleep(600);
    await r.step(1, "Baustein öffnen ▸ Reiter Lernpfad");
    await knoten(r, "Organisatorisches");
    await reiter(r, "Lernpfad");
    await r.step(2, "Durchführung: Obligatorisch");
    await r.click(mc.locator("label").filter({ hasText: /^\s*Obligatorisch\s*$/ }).first(), { pause: 700 });
    await r.step(3, "Erledigungskriterium: Bestätigung durch Benutzer*in");
    await r.click(mc.locator("label").filter({ hasText: /Bestätigung durch/ }).first(), { pause: 700 });
    await r.step(4, "Termin „Zu bearbeiten bis“ setzen ▸ Speichern");
    const due = mc.locator(".form-group").filter({ hasText: "Zu bearbeiten bis" }).locator("input[type=text]").first();
    await r.type(due, "30.10.2026", { delay: 60 });
    await p.keyboard.press("Escape").catch(() => {});
    await r.click(mc.locator("button:has-text('Speichern')").first(), { pause: 300 }); await r.idle(); await r.sleep(1500);
  },
};
