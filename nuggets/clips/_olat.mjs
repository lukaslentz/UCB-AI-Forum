// Gemeinsame Helfer für OpenOLAT-Clips (olat.vcrp.de). Dateien mit „_“ sind keine Clips.
// Alle Aufnahmen laufen im Demo-Kurs (Status „Vorbereitung“, für Studierende unsichtbar).
export const OLAT = "https://olat.vcrp.de";
export const DEMO = `${OLAT}/auth/RepositoryEntry/5384765505`;   // „KI-Forum Demo – Statistik WiSe 2026/27 (bitte ignorieren)“

/** Menü „Administration“ im Kurs öffnen und Eintrag wählen */
export async function admin(r, item, { hoverOnly = false } = {}) {
  const p = r.page;
  await r.click(p.locator("a:has-text('Administration')").first(), { pause: 600 });
  const entry = p.locator(".dropdown-menu:visible a").filter({ hasText: item }).first();
  if (hoverOnly) return r.hover(entry);
  await r.click(entry, { pause: 300 });
  await r.idle();
  await r.sleep(700);
}

/** Im Kurseditor einen Kursbaustein einfügen (Typ wie im Dialog, z. B. „Seite“, „Struktur“, „Test“) */
export async function baustein(r, typ, { vorher } = {}) {
  const p = r.page;
  await r.click(p.locator("a:has-text('Kursbausteine einfügen')").first(), { pause: 900 });
  if (vorher) await vorher();
  const m = p.locator(".modal-dialog:visible").first();
  await r.click(m.locator("a").filter({ hasText: new RegExp(`^\\s*${typ}\\s*$`) }).first(), { pause: 300 });
  await r.idle();
  await r.sleep(900);
}

/** Reiter im Hauptbereich (Kurseditor) */
export async function reiter(r, name) {
  await r.click(r.page.locator("#o_main_center a").filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) }).first(), { pause: 300 });
  await r.idle();
  await r.sleep(700);
}

/** Titel des gewählten Bausteins setzen und speichern */
export async function titel(r, text) {
  const p = r.page;
  await r.type(p.locator("#o_main_center input[type=text]").first(), text);
  await r.click(p.locator("#o_main_center button:has-text('Speichern')").first(), { pause: 300 });
  await r.idle();
  await r.sleep(700);
}

/** Knoten im Kursmenü links wählen (Wurzel = erster Eintrag nach „Übersicht“) */
export async function knoten(r, text) {
  const p = r.page;
  const l = text ? p.locator(".o_tree a, .o_editor_menu a, #o_main_left a").filter({ hasText: text }).last()
                 : p.locator(".o_tree a, #o_main_left a").filter({ hasText: "KI-Forum Demo" }).first();
  await r.click(l, { pause: 300 });
  await r.idle();
  await r.sleep(600);
}

/** Eintrag der Hauptnavigation oben */
export const nav = (p, t) => p.locator("#o_navbar_container a, nav a").filter({ hasText: new RegExp(`^\\s*${t}\\s*$`) }).first();

/** Offenen Dialog abbrechen (falls vorhanden) */
export async function abbrechen(r) {
  const c = r.page.locator(".modal-dialog:visible").locator("a, button").filter({ hasText: /^\s*Abbrechen\s*$/ });
  if (await c.count()) await r.click(c.first(), { pause: 500 });
}

/** Im Seiteneditor: Inhalt hinzufügen ▸ Text und Text tippen */
export async function textBlock(r, text, delay = 30) {
  const p = r.page;
  await r.click(p.locator("a:has-text('Inhalt hinzufügen')").first(), { pause: 800 });
  const m = p.locator(".popover:visible, .modal-dialog:visible, .o_callout:visible").first();
  await r.click(m.locator("a").filter({ hasText: /^\s*Text\s*$/ }).last(), { pause: 300 });
  await r.idle(); await r.sleep(900);
  const frame = p.locator("iframe.tox-edit-area__iframe").last();
  await r.click(frame, { pause: 200 });
  await p.frameLocator("iframe.tox-edit-area__iframe").last().locator("body").pressSequentially(text, { delay });
}

/** Nach der Aufnahme: Seiteneditor verlassen und Kurseditor schließen – sonst bleibt der Kurs für die Sitzung gesperrt */
export async function editorSchliessen(r) {
  const p = r.page;
  const zurueck = p.locator("a:has-text('Zurück'):visible");
  if (await zurueck.count()) { await zurueck.first().click(); await r.idle(); }
  const m = p.locator(".modal-dialog:visible a").filter({ hasText: /Abbrechen|Schliessen/ });
  if (await m.count()) { await m.first().click(); await r.idle(); }
  const x = p.locator(".o_breadcrumb_close a:visible").first();
  if (await x.count()) { await x.click(); await r.idle(); }
  await r.sleep(800);
}

/** Neu anmelden über die Hochschul-Anmeldung (SSO, ohne Passwort solange die IdP-Sitzung gilt) – löst Editorsperren */
export async function neuAnmelden(r) {
  const p = r.page;
  await r.goto(`${OLAT}/auth/MyCoursesSite/0`);
  if (await p.locator("#o_sel_navbar_my_menu_caret").count()) {
    await p.locator("#o_sel_navbar_my_menu_caret").click(); await r.sleep(600);
    await p.locator("a").filter({ hasText: /^\s*Abmelden\s*$/ }).first().click(); await r.sleep(2000);
  }
  await r.goto(`${OLAT}/`);
  await p.getByRole("button", { name: "Login", exact: true }).click();
  await r.idle(); await r.sleep(2500);
  if (!p.url().includes("olat.vcrp.de/auth")) throw new Error("Automatische Anmeldung fehlgeschlagen – bitte neu anmelden (node tools/record.mjs --login)");
}

/** Kurseditor des Demo-Kurses öffnen; bei Sperre neu anmelden */
/** Seiteneditor über „Zurück“ verlassen (erster Klick beendet manchmal nur die Textbearbeitung) */
export async function zurueck(r) {
  const p = r.page;
  for (let i = 0; i < 3; i++) {
    const z = p.locator("a:has-text('Zurück'):visible").first();
    if (!(await z.count())) return;
    await r.click(z, { pause: 300 }); await r.idle(); await r.sleep(700);
    if (!(await p.locator("a:has-text('Inhalt hinzufügen'):visible").count())) return;
  }
}

export async function editor(r) {
  const p = r.page;
  await r.goto(`${DEMO}/Editor/0`); await r.sleep(800);
  if (!(await p.locator("a:has-text('Kursbausteine einfügen')").count())) {
    await neuAnmelden(r);
    await r.goto(`${DEMO}/Editor/0`); await r.sleep(800);
  }
}
