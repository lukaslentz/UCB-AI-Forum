// Klick für Klick: SCORM-Test als Teilnehmer*in bearbeiten – Punkte und „bestanden“ landen in OpenOLAT
// Voraussetzung (einmalig): eigenes Konto im Demo-Kurs zusätzlich als Teilnehmer*in eingetragen.
import { DEMO } from "../_olat.mjs";

const zahl = (t, re) => parseFloat(t.match(re)[1].replace(",", "."));

export default {
  title: "SCORM-Test: Punkte nach OpenOLAT übertragen",
  async setup(r) {
    const p = r.page;
    await r.goto(`${DEMO}`); await r.sleep(800);
    // falls noch in der Teilnehmer-Rolle: zurück auf Besitzer*in
    const rolle = p.locator("a:visible").filter({ hasText: /Teilnehmer\*in/ }).first();
    if (await rolle.count()) { await rolle.click(); await r.sleep(500); await p.locator(".dropdown-menu:visible a").filter({ hasText: /Besitzer/ }).first().click(); await r.idle(); }
  },
  async run(r) {
    const p = r.page;
    await r.sleep(700);
    await r.step(1, "Rolle wechseln: Kurs als Teilnehmer*in ansehen");
    await r.click(p.locator("a:visible").filter({ hasText: /Besitzer\*in/ }).first(), { pause: 600 });
    await r.click(p.locator(".dropdown-menu:visible a").filter({ hasText: /Teilnehmer/ }).first(), { pause: 300 }); await r.idle(); await r.sleep(800);
    await r.step(2, "SCORM-Baustein öffnen ▸ Lernmodul starten");
    await r.click(p.locator("#o_main_left a, .o_tree a").filter({ hasText: /^\s*SCORM 1\.2\s*$/ }).last(), { pause: 300 }); await r.idle(); await r.sleep(900);
    await r.click(p.locator("button:has-text('Lernmodul starten')").first(), { pause: 300 }); await r.idle(); await r.sleep(2500);
    const f = p.frameLocator("iframe").first();
    await r.step(3, "Test bearbeiten – Zahlenwerte sind ausgelost");
    await r.click(f.locator(".reiter button[data-ziel=test]"), { pause: 800 });
    const auf = f.locator(".aufgabe");
    const waehle = async (i, ...texte) => { for (const t of texte) await r.click(auf.nth(i).locator("label").filter({ hasText: t }).first(), { pause: 250, ms: 450 }); };
    await waehle(0, "senkrecht zur Schnittfläche, die Schubspannung tangential");
    await waehle(1, "gleichmäßig über den Querschnitt", "senkrecht zur Schnittfläche", "weit genug");
    const t3 = await auf.nth(2).locator("p").innerText();
    const sig = zahl(t3, /F = ([\d,]+) kN/) * 1000 / (zahl(t3, /b = ([\d,]+) mm/) * zahl(t3, /t = ([\d,]+) mm/));
    await r.type(auf.nth(2).locator("input"), sig.toFixed(1).replace(".", ","), { delay: 90 });
    const t4 = await auf.nth(3).locator("p").innerText();
    const t = zahl(t4, /F = ([\d,]+) kN/) * 1000 / (zahl(t4, /σzul = ([\d,]+) MPa/) * zahl(t4, /b = ([\d,]+) mm/));
    await r.type(auf.nth(3).locator("input"), t.toFixed(2).replace(".", ","), { delay: 90 });
    await waehle(4, "um 15 % überschritten");
    await r.click(f.locator("#abgeben"), { pause: 2200 });
    await r.step(4, "Ergebnis geht an OpenOLAT: 5 von 5 Punkten, bestanden");
    await r.click(p.locator("a:has-text('Zurück')").first(), { pause: 300 }); await r.idle(); await r.sleep(2600);
  },
  async cleanup(r) {   // Rolle zurücksetzen
    const p = r.page;
    const rolle = p.locator("a:visible").filter({ hasText: /Teilnehmer\*in/ }).first();
    if (await rolle.count()) { await rolle.click(); await r.sleep(500); await p.locator(".dropdown-menu:visible a").filter({ hasText: /Besitzer/ }).first().click(); await r.idle(); }
  },
};
