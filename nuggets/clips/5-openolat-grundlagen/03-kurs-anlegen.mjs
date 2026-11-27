// Klick für Klick: Einen Kurs anlegen (OpenOLAT, olat.vcrp.de)
// Legt bei jeder Aufnahme einen neuen Demo-Kurs an (Status „Vorbereitung“, für Studierende unsichtbar).
export default {
  title: "Einen Kurs anlegen",
  replace: {},   // Namen Dritter → Platzhalter (bei Bedarf ergänzen)

  async setup(r) {
    await r.goto("https://olat.vcrp.de/auth/MyCoursesSite/0");
  },

  async run(r) {
    const p = r.page;
    await r.sleep(800);

    await r.step(1, "Autorenbereich öffnen");
    await r.click(p.locator("#o_navbar_container a:has-text('Autorenbereich'), a:has-text('Autorenbereich')"), { pause: 300 });
    await r.idle();
    await r.sleep(900);

    await r.step(2, "Erstellen ▸ Kurs");
    await r.click(p.locator("button:has-text('Erstellen'), a.dropdown-toggle:has-text('Erstellen')"), { pause: 700 });
    await r.click(p.locator(".dropdown-menu a:visible").filter({ hasText: /^\s*Kurs\s*$/ }), { pause: 300 });
    await p.locator(".modal-dialog:visible").first().waitFor();
    await r.sleep(900);

    const modal = p.locator(".modal-dialog:visible").first();
    await r.step(3, "Titel eingeben");
    await r.type(modal.locator("input[type=text]").first(), "KI-Forum Demo – Statistik WiSe 2026/27 (bitte ignorieren)");
    await r.sleep(600);

    await r.step(4, "Kursdesign wählen: Mit Lernpfad");
    await r.click(modal.getByText("Mit Lernpfad", { exact: true }), { pause: 900 });

    await r.step(5, "Erstellen");
    await r.click(modal.locator("button:has-text('Erstellen')"), { pause: 300 });
    await r.idle();
    await r.sleep(1200);
    await r.caption("Der neue Kurs ist angelegt – Status „Vorbereitung“");
    await r.sleep(2200);
  },
  tail: 800,
};
