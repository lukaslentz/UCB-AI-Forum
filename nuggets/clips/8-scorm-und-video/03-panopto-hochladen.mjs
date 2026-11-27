// Klick für Klick: Video nach Panopto hochladen (Hochschule Trier, video.hochschule-trier.de)
// Lädt ein kurzes Demo-Video (eigene Animation, „bitte ignorieren“) in „Mein Ordner“.
const PANOPTO = "https://video.hochschule-trier.de/Panopto/Pages/Sessions/List.aspx";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
// Demo-Video aus dem SCORM-Beispiel; der Dateiname wird in Panopto zum Titel
const QUELLE = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../material/scorm-demo/medien/zugstab.mp4");
const DATEI = path.join(os.tmpdir(), "KI-Forum Demo - Zugstab (bitte ignorieren).mp4");
export default {
  title: "Video nach Panopto hochladen",
  async setup(r) { fs.copyFileSync(QUELLE, DATEI); await r.goto(PANOPTO); await r.sleep(2000); },
  async run(r) {
    const p = r.page;
    await r.sleep(600);
    await r.step(1, "Panopto ▸ Mein Ordner");
    await r.click(p.getByText("Mein Ordner", { exact: true }).first(), { pause: 300 }); await r.sleep(2200);
    await r.step(2, "Erstellen ▸ Medien hochladen");
    await r.click(p.getByText("Erstellen", { exact: true }).first(), { pause: 900 });
    await r.click(p.getByText("Medien hochladen", { exact: true }).first(), { pause: 300 }); await r.sleep(2500);
    await r.step(3, "Videodatei auswählen oder hineinziehen");
    const fr = p.frames().find((f) => /Upload\.aspx/.test(f.url()));
    if (!fr) throw new Error("Upload-Rahmen nicht gefunden");
    const up = fr;
    await r.hover(fr.getByText(/Video- oder Audiodateien/).first(), 700);
    await fr.locator("input[type=file]").first().setInputFiles(DATEI);
    await r.sleep(4000);
    await r.step(4, "Hochladen läuft – danach verarbeitet Panopto das Video");
    for (let i = 0; i < 30; i++) {   // bis „Upload abgeschlossen“ o. ä. erscheint
      const t = (await up.locator("body").innerText().catch(() => "")) + (await p.locator("body").innerText().catch(() => ""));
      if (/abgeschlossen|complete|Verarbeitung|processing/i.test(t)) break;
      await r.sleep(1000);
    }
    await r.sleep(2500);
    await r.click(p.locator("button, a").filter({ hasText: /^\s*(Schließen|Close|close)\s*$/ }).first(), { pause: 300 }).catch(() => {});
    await r.sleep(3000);
  },
};
