// Klick für Klick: In Panopto Zugriff freigeben und den Einbettungscode (iframe) kopieren
// Der Code wird für den nächsten Clip (Einbinden in OpenOLAT) in einer lokalen Datei abgelegt.
import fs from "node:fs";
// „Mein Ordner“ (nur eigene Inhalte) statt Suche über alle Videos – sonst wären fremde Aufzeichnungen im Bild
const SUCHE = "https://video.hochschule-trier.de/Panopto/Pages/Sessions/List.aspx#folderID=%2234527529-a0d9-4d28-b484-b0d8012c6f57%22";
export const CODEDATEI = new URL("../../tools/profile/panopto-embed.html", import.meta.url);   // lokal, nicht im Repository
export default {
  title: "Panopto: Freigabe und Einbettungscode",
  async setup(r) { await r.goto(SUCHE); await r.sleep(4000); },
  async run(r) {
    const p = r.page;
    const titel = p.getByText("KI-Forum Demo - Zugstab (bitte ignorieren)").first();
    await r.sleep(600);
    await r.step(1, "Mein Ordner ▸ Video ▸ Teilen");
    await r.hover(titel, 700); await r.sleep(400);
    const box = await titel.boundingBox();
    await p.mouse.move(370, box.y + 22);
    await r.sleep(300);
    await p.evaluate(([x, y]) => window.__recRipple?.(x, y), [370, box.y + 22]);
    await p.mouse.click(370, box.y + 22); await r.sleep(2500);
    const fr = p.frames().find((f) => /Share\.aspx/.test(f.url()));
    if (!fr) throw new Error("Teilen-Dialog nicht gefunden");
    await r.step(2, "Zugriff: Ihre Organisation (nicht aufgeführt) – Angemeldete mit dem Link");
    await r.click(fr.getByText("Ändern", { exact: true }).first(), { pause: 900 });
    await r.click(fr.getByText(/Ihre Organisation \(nicht aufgeführt\)/).first(), { pause: 900 });
    const sp = fr.locator("button, a, input[type=button], input[type=submit]").filter({ hasText: /^\s*Speichern\s*$/ });
    if (await sp.count()) await r.click(sp.first(), { pause: 1200 });
    await r.step(3, "Reiter Einbetten ▸ Code kopieren");
    await r.click(fr.getByText("Einbetten", { exact: true }).first(), { pause: 1200 });
    const feld = fr.locator("input, textarea").filter({ hasNot: fr.locator("xpath=self::*[@type='checkbox']") });
    const code = await fr.evaluate(() => [...document.querySelectorAll("input,textarea")].map((e) => e.value).find((v) => v && v.includes("<iframe")) || "");
    if (code) fs.writeFileSync(CODEDATEI, code, "utf8");
    await r.hover(fr.getByText("Einbettungscode kopieren").first(), 700); await r.sleep(400);
    await r.click(fr.getByText("Einbettungscode kopieren").first(), { pause: 2200 });
  },
  tail: 800,
};
