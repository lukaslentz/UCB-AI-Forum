/* Pfad-Variante: verspielte Startseite und Pfadleiste auf den Inhaltsseiten.
 * Daten: window.PFADE (assets/pfade/pfade-daten.js, erzeugt von pfade/hooks.py aus pfade/pfade.json).
 * Gemerkt wird nur im eigenen Browser: aktiver Pfad und besuchte Stationen (localStorage), Abschlussmeldung und
 * ausgeblendeter Quereinstieg-Hinweis (sessionStorage). Ohne Speicher funktioniert alles, nur ohne Häkchen. */
(function () {
  "use strict";
  var D = window.PFADE;
  if (!D) return;

  var KEY = "pf-stand-v2";   // besucht je Ziel als Schlüssel „url#anker“, damit Umsortieren in pfade.json nichts verschiebt
  var BASE = (function () {
    try { return new URL(JSON.parse(document.getElementById("__config").textContent).base + "/", location.href); }
    catch (e) { return new URL("./", location.href); }
  })();
  var REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function lade() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === "object") return s; } catch (e) {}
    return {};
  }
  function speichere(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var stand = lade();
  stand.besucht = stand.besucht || {};

  function ziel(zid) {
    var t = (zid || "").split(".");
    for (var i = 0; i < D.pfade.length; i++) {
      if (D.pfade[i].id !== t[0]) continue;
      for (var j = 0; j < D.pfade[i].ziele.length; j++)
        if (D.pfade[i].ziele[j].id === t[1]) return { pfad: D.pfade[i], ziel: D.pfade[i].ziele[j], id: zid };
    }
    return null;
  }
  function href(zid, i) {
    var z = ziel(zid), st = z.ziel.stationen[i];
    var u = new URL(st.url, BASE);
    u.search = "?pfad=" + encodeURIComponent(zid) + "&s=" + i;
    if (st.anker) u.hash = st.anker;
    return u.href;
  }
  function schluessel(st) { return st.url + "#" + (st.anker || ""); }
  function besucht(zid) {   // Indizes der besuchten Stationen
    var z = ziel(zid), k = stand.besucht[zid] || [], r = [];
    if (z) z.ziel.stationen.forEach(function (st, i) { if (k.indexOf(schluessel(st)) >= 0) r.push(i); });
    return r;
  }
  function markiere(zid, i) {
    var k = stand.besucht[zid] || [], s = schluessel(ziel(zid).ziel.stationen[i]);
    if (k.indexOf(s) < 0) { k.push(s); stand.besucht[zid] = k; }
  }
  function naechste(zid) {
    var z = ziel(zid), b = besucht(zid);
    for (var i = 0; i < z.ziel.stationen.length; i++) if (b.indexOf(i) < 0) return i;
    return 0;
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- Konfetti zum Abschluss eines Ziels ---------- */
  function konfetti(farbeVon) {
    if (REDUCED) return;
    var box = el("div", "pf-konfetti");
    box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 60; i++) {
      var k = el("i", "pf-c-" + D.pfade[i % 3].id);
      k.style.left = Math.random() * 100 + "%";
      k.style.animationDelay = Math.random() * 0.6 + "s";
      k.style.animationDuration = 1.8 + Math.random() * 1.4 + "s";
      k.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      box.appendChild(k);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3800);
  }
  function toast(text, cls, aktion) {
    var t = el("div", "pf-toast " + (cls || ""));
    t.setAttribute("role", "status");
    var sp = el("span");
    t.appendChild(sp);
    var dauer = aktion ? 8000 : 3200, uhr = null, halt = false;
    function weg() {
      var fokusDrin = t.contains(document.activeElement);
      t.remove();
      if (fokusDrin) {   // Fokus nicht an den Seitenanfang fallen lassen
        var h = document.querySelector(".md-content h1") || document.querySelector("main");
        if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
      }
    }
    function starte() {
      clearTimeout(uhr);
      uhr = setTimeout(function () { if (halt) return; t.classList.add("pf-weg"); uhr = setTimeout(weg, 600); }, dauer);
    }
    if (aktion) {
      var b = el("button", "pf-toast-knopf", aktion.text);
      b.type = "button";
      b.addEventListener("click", function () { clearTimeout(uhr); t.remove(); aktion.tun(); });
      t.appendChild(b);
      // solange Maus oder Fokus auf dem Hinweis sind, bleibt er stehen
      t.addEventListener("mouseenter", function () { halt = true; clearTimeout(uhr); t.classList.remove("pf-weg"); });
      t.addEventListener("focusin", function () { halt = true; clearTimeout(uhr); t.classList.remove("pf-weg"); });
      t.addEventListener("mouseleave", function () { if (!t.contains(document.activeElement)) { halt = false; starte(); } });
      t.addEventListener("focusout", function (e) { if (!t.contains(e.relatedTarget)) { halt = false; starte(); } });
    }
    document.body.appendChild(t);
    // Live-Region erst leer einfügen, Text danach setzen, damit er angesagt wird
    setTimeout(function () { sp.textContent = text; }, 50);
    starte();
    return t;
  }

  /* ---------- Startseite ---------- */
  function startseite(root) {
    root.classList.add("pf-js");
    document.body.classList.add("pf-startseite");
    var tueren = root.querySelectorAll(".pf-tuer");
    var pfade = root.querySelectorAll(".pf-pfad");

    // Fortschritt auf Türen und Zielen
    D.pfade.forEach(function (p) {
      var ges = 0, bes = 0;
      p.ziele.forEach(function (z) {
        var zid = p.id + "." + z.id, b = besucht(zid).length, n = z.stationen.length;
        ges += n; bes += b;
        var info = root.querySelector('[data-ziel-info="' + zid + '"]');
        if (info) info.textContent = b ? b + " von " + n + " Stationen besucht" : n + " Stationen";
        var art = root.querySelector('[data-ziel="' + zid + '"]');
        if (!art) return;
        art.style.setProperty("--pf-anteil", n ? b / n : 0);
        if (b === n) art.classList.add("pf-geschafft");
        art.querySelectorAll(".pf-stationen li").forEach(function (li) {
          if (besucht(zid).indexOf(+li.dataset.i) >= 0) li.classList.add("pf-besucht");
        });
        var los = art.querySelector(".pf-los");
        if (los && b > 0 && b < n) { los.textContent = "Weitergehen"; los.href = href(zid, naechste(zid)); }
        if (los && b === n) los.textContent = "Noch einmal";
      });
      var ti = root.querySelector('[data-pfad-info="' + p.id + '"]');
      if (ti && bes) ti.textContent = bes + " von " + ges + " Stationen besucht";
      var tuer = root.querySelector('.pf-tuer[data-pfad="' + p.id + '"]');
      if (tuer) tuer.style.setProperty("--pf-anteil", ges ? bes / ges : 0);
    });

    // Ziel-Karten auf- und zuklappen
    root.querySelectorAll(".pf-ziel").forEach(function (art) {
      var ol = art.querySelector(".pf-stationen");
      var btn = el("button", "pf-aufklappen", "Stationen zeigen");
      btn.type = "button";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", ol.id);
      btn.addEventListener("click", function () {
        var offen = btn.getAttribute("aria-expanded") !== "true";
        klappe(art, offen);
        // aufgeklappte Karte nimmt die ganze Zeile ein und kann dabei verrutschen: im Blick behalten
        if (offen) art.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "nearest" });
        var p = art.dataset.ziel.split(".");
        history.replaceState(null, "", offen ? "#" + p[0] + "/" + p[1] : "#" + p[0]);
      });
      art.querySelector(".pf-ziel-info").appendChild(btn);
      klappe(art, false);
    });
    function klappe(art, offen) {
      var btn = art.querySelector(".pf-aufklappen");
      btn.setAttribute("aria-expanded", String(offen));
      btn.textContent = offen ? "Stationen ausblenden" : "Stationen zeigen";
      art.classList.toggle("pf-offen", offen);
    }

    // Zurück-Knopf je Pfad
    pfade.forEach(function (sec) {
      var b = el("a", "pf-zurueck", "Zu den drei Fragen");
      b.href = "#";
      b.addEventListener("click", function (e) {
        e.preventDefault();
        history.pushState(null, "", location.pathname + location.search);
        zeige(null, true);
      });
      sec.insertBefore(b, sec.firstChild);
    });

    function zeige(hash, scrollen) {
      var teile = (hash || "").replace(/^#/, "").split("/");
      var pid = teile[0], aktiv = null;
      pfade.forEach(function (sec) {
        var an = sec.dataset.pfad === pid;
        sec.hidden = !an;
        if (an) aktiv = sec;
      });
      tueren.forEach(function (t) {
        t.classList.toggle("pf-gewaehlt", t.dataset.pfad === pid);
        t.classList.toggle("pf-gedimmt", !!aktiv && t.dataset.pfad !== pid);
        if (t.dataset.pfad === pid) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
      });
      root.classList.toggle("pf-gewaehlt-modus", !!aktiv);
      if (aktiv && teile[1]) {
        var art = aktiv.querySelector('[data-ziel="' + pid + "." + teile[1] + '"]');
        if (art) klappe(art, true);
      }
      if (scrollen) {
        // gewählter Pfad: zu den (jetzt kompakten) Türen scrollen, damit sie sichtbar bleiben;
        // anderer Anker (z. B. #alle-bereiche): dorthin
        var anderes = !aktiv && pid && document.getElementById(pid);
        var ziel = aktiv ? root.querySelector(".pf-tueren") : (anderes || root);
        ziel.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
        if (aktiv) { var h = aktiv.querySelector("h2"); h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
      }
    }
    tueren.forEach(function (t) {
      t.addEventListener("click", function (e) {
        e.preventDefault();
        var pid = t.dataset.pfad;
        var neu = location.hash.replace(/^#/, "").split("/")[0] === pid ? "" : pid;
        history.pushState(null, "", neu ? "#" + neu : location.pathname + location.search);
        zeige(neu ? "#" + neu : null, true);
      });
    });
    window.addEventListener("popstate", function () { zeige(location.hash, false); });
    zeige(location.hash, !!location.hash);

    // Abschluss feiern (gesetzt von der Pfadleiste beim letzten Schritt)
    var feier = null;
    try { feier = sessionStorage.getItem("pf-feier"); sessionStorage.removeItem("pf-feier"); } catch (e) {}
    if (feier && ziel(feier)) {
      var zf = ziel(feier), nb = besucht(feier).length, nn = zf.ziel.stationen.length;
      if (nb >= nn) {
        konfetti();
        toast("Geschafft! Alle Stationen von „" + zf.ziel.titel + "“ besucht.", "pf-c-" + zf.pfad.id);
      } else {
        toast("Ende von „" + zf.ziel.titel + "“ erreicht: " + nb + " von " + nn + " Stationen besucht.", "pf-c-" + zf.pfad.id);
      }
    }
  }

  /* ---------- Pfadleiste auf Inhaltsseiten ---------- */
  function relPfad() {
    var p = decodeURIComponent(location.pathname), b = decodeURIComponent(BASE.pathname);
    return p.indexOf(b) === 0 ? p.slice(b.length) : p.replace(/^\//, "");
  }
  function finde(zid) {
    var z = ziel(zid); if (!z) return -1;
    var rp = relPfad().replace(/index\.html$/, ""), h = location.hash.replace(/^#/, "");
    var treffer = -1;
    z.ziel.stationen.forEach(function (st, i) {
      if (st.url !== rp) return;
      if ((st.anker || "") === h) treffer = i;
      else if (treffer < 0 && !st.anker) treffer = i;
    });
    return treffer;   // kein exakter Treffer: Seite gilt als „neben dem Pfad“ (kleiner Rückweg-Hinweis)
  }

  function stationenHier() {
    var rp = relPfad().replace(/index\.html$/, ""), h = location.hash.replace(/^#/, ""), alle = [];
    D.pfade.forEach(function (p) {
      p.ziele.forEach(function (z) {
        z.stationen.forEach(function (st, i) {
          if (st.url === rp) alle.push({ zid: p.id + "." + z.id, i: i, genau: (st.anker || "") === h });
        });
      });
    });
    alle.sort(function (a, b) { return (b.genau ? 1 : 0) - (a.genau ? 1 : 0); });
    return alle;
  }
  function quereinstieg() {
    var hier = stationenHier();
    if (!hier.length) return;
    try { if (sessionStorage.getItem("pf-quer-aus")) return; } catch (e) {}
    var t = hier[0], z = ziel(t.zid);
    var bar = el("nav", "pf-leiste pf-leiste--klein pf-leiste--quer pf-c-" + z.pfad.id);
    bar.setAttribute("aria-label", "Passender Pfad");
    var a = el("a", "pf-rueckweg");
    a.href = href(t.zid, t.i);
    a.innerHTML = '<span class="pf-mini-bild"></span>';
    a.querySelector(".pf-mini-bild").innerHTML = z.pfad.bild;
    a.appendChild(el("span", null, "Teil des Pfads „" + z.ziel.titel + "“: als Pfad weitergehen"));
    bar.appendChild(a);
    var x = el("button", "pf-knopf pf-knopf--zu", "×");
    x.type = "button";
    x.setAttribute("aria-label", "Hinweis ausblenden");
    x.title = "Hinweis ausblenden";
    x.addEventListener("click", function () {
      try { sessionStorage.setItem("pf-quer-aus", "1"); } catch (e) {}
      bar.remove();
      document.body.classList.remove("pf-mit-leiste-klein");
    });
    bar.appendChild(x);
    document.body.appendChild(bar);
    document.body.classList.add("pf-mit-leiste-klein");
  }

  function leiste() {
    var q = new URLSearchParams(location.search);
    var zid = q.get("pfad"), i = parseInt(q.get("s"), 10);
    var passt = zid && ziel(zid) && i >= 0 && i < ziel(zid).ziel.stationen.length &&
      ziel(zid).ziel.stationen[i].url === relPfad().replace(/index\.html$/, "") &&
      (ziel(zid).ziel.stationen[i].anker || "") === location.hash.replace(/^#/, "");
    if (zid && ziel(zid) && !passt) {   // veralteter Link (z. B. nach Umsortieren): Station selbst suchen
      stand.aktiv = zid;
      i = finde(zid);
      try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
    } else if (passt) {
      stand.aktiv = zid;
      // URL aufräumen: Parameter weg, Anker bleibt
      try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
    } else {
      zid = stand.aktiv;
      i = ziel(zid) ? finde(zid) : -1;
    }
    if (!ziel(zid)) { quereinstieg(); return; }
    var z = ziel(zid), n = z.ziel.stationen.length;
    if (i >= 0) { markiere(zid, i); speichere(stand); }
    document.body.classList.add("pf-c-" + z.pfad.id);   // Akzentfarbe des Pfads auf der Seite

    var bar = el("nav", "pf-leiste pf-c-" + z.pfad.id);
    bar.setAttribute("aria-label", "Pfad: " + z.pfad.titel + ", " + z.ziel.titel);

    if (i < 0) {
      // Seite liegt nicht auf dem aktiven Pfad: freundlicher Rückweg
      bar.classList.add("pf-leiste--klein");
      var weiter = naechste(zid);
      var a = el("a", "pf-rueckweg");
      a.href = href(zid, weiter);
      a.innerHTML = '<span class="pf-mini-bild"></span>';
      a.querySelector(".pf-mini-bild").innerHTML = z.pfad.bild;
      a.appendChild(el("span", null, "Zurück auf deinen Pfad: " + z.ziel.titel));
      bar.appendChild(a);
      bar.appendChild(schliessen());
      document.body.appendChild(bar);
      document.body.classList.add("pf-mit-leiste-klein");
      return;
    }

    var kopf = el("div", "pf-leiste-kopf");
    var start = el("a", "pf-mini-bild");
    start.href = new URL("./#" + z.pfad.id + "/" + z.ziel.id, BASE).href;
    start.title = "Zur Pfadübersicht";
    start.setAttribute("aria-label", "Zur Pfadübersicht " + z.pfad.titel);
    start.innerHTML = z.pfad.bild;
    kopf.appendChild(start);
    var txt = el("div", "pf-leiste-text");
    txt.appendChild(el("span", "pf-leiste-ziel", z.pfad.titel + " · " + z.ziel.titel));
    txt.appendChild(el("span", "pf-leiste-station", "Station " + (i + 1) + " von " + n + ": " + z.ziel.stationen[i].titel));
    kopf.appendChild(txt);
    bar.appendChild(kopf);

    var punkte = el("ol", "pf-punkte");
    z.ziel.stationen.forEach(function (st, j) {
      var li = el("li");
      var a = el("a");
      a.href = href(zid, j);
      a.title = (j + 1) + ". " + st.titel;
      a.setAttribute("aria-label", "Station " + (j + 1) + ": " + st.titel + (besucht(zid).indexOf(j) >= 0 ? " (besucht)" : ""));
      if (j === i) { li.className = "pf-hier"; a.setAttribute("aria-current", "step"); }
      else if (besucht(zid).indexOf(j) >= 0) li.className = "pf-besucht";
      li.appendChild(a);
      punkte.appendChild(li);
    });
    bar.appendChild(punkte);

    var knoepfe = el("div", "pf-knoepfe");
    var uebersicht = el("a", "pf-knopf pf-knopf--uebersicht", "Übersicht");
    uebersicht.href = new URL("./#" + z.pfad.id + "/" + z.ziel.id, BASE).href;
    uebersicht.setAttribute("aria-label", "Übersicht: alle Stationen von " + z.ziel.titel);
    kopf.appendChild(uebersicht);   // sichtbarer Rückweg zur Stationsliste (das Mini-Bild allein wird übersehen)
    if (i > 0) {
      var zur = el("a", "pf-knopf pf-knopf--zurueck");
      zur.href = href(zid, i - 1);
      zur.setAttribute("aria-label", "Vorige Station: " + z.ziel.stationen[i - 1].titel);
      zur.textContent = "←";
      knoepfe.appendChild(zur);
    }
    var vor = el("a", "pf-knopf pf-knopf--weiter");
    if (i < n - 1) {
      vor.href = href(zid, i + 1);
      vor.innerHTML = '<span class="pf-weiter-wort">Weiter</span> <span aria-hidden="true">→</span>';
      vor.setAttribute("aria-label", "Weiter zu Station " + (i + 2) + ": " + z.ziel.stationen[i + 1].titel);
      vor.title = z.ziel.stationen[i + 1].titel;
    } else {
      vor.href = new URL("./#" + z.pfad.id, BASE).href;
      var alleBesucht = besucht(zid).length >= n;
      vor.innerHTML = '<span class="pf-lang"></span><span class="pf-kurz" aria-hidden="true"></span>';
      vor.querySelector(".pf-lang").textContent = alleBesucht ? "Ziel erreicht!" : "Pfad beenden";
      vor.querySelector(".pf-kurz").textContent = alleBesucht ? "Ziel ✓" : "Beenden";
      if (!alleBesucht) vor.title = (n - besucht(zid).length) + " Station(en) noch nicht besucht";
      vor.classList.add("pf-knopf--ziel");
      vor.addEventListener("click", function () {
        try { sessionStorage.setItem("pf-feier", zid); } catch (e) {}
        delete stand.aktiv; speichere(stand);
      });
    }
    knoepfe.appendChild(vor);
    knoepfe.appendChild(schliessen());
    bar.appendChild(knoepfe);

    document.body.appendChild(bar);
    document.body.classList.add("pf-mit-leiste");
    if (!REDUCED) requestAnimationFrame(function () { bar.classList.add("pf-da"); }); else bar.classList.add("pf-da");
  }
  function schliessen() {
    var x = el("button", "pf-knopf pf-knopf--zu", "×");
    x.type = "button";
    x.setAttribute("aria-label", "Pfad verlassen");
    x.title = "Pfad verlassen";
    x.addEventListener("click", function () {
      var vorher = stand.aktiv;
      delete stand.aktiv; speichere(stand);
      var bar = x.closest(".pf-leiste");
      var farbe = (bar.className.match(/pf-c-[a-z]+/) || [""])[0];
      bar.remove();
      document.body.classList.remove("pf-mit-leiste", "pf-mit-leiste-klein");
      if (farbe) document.body.classList.remove(farbe);
      var t = toast("Pfad verlassen.", "", { text: "Rückgängig", tun: function () {
        stand.aktiv = vorher; speichere(stand);
        document.body.appendChild(bar);
        if (farbe) document.body.classList.add(farbe);
        document.body.classList.add(bar.classList.contains("pf-leiste--klein") ? "pf-mit-leiste-klein" : "pf-mit-leiste");
        var f = bar.querySelector(".pf-knopf--zu"); if (f) f.focus();
      } });
      t.querySelector("button").focus({ preventScroll: true });   // Tastatur: Fokus nicht ins Leere fallen lassen
    });
    return x;
  }

  function alleBereiche() {
    var kopf = document.querySelector(".md-header__inner");
    if (!kopf || kopf.querySelector(".pf-alle")) return;
    var a = el("a", "pf-alle", "Alle Bereiche");
    a.href = new URL("./#alle-bereiche", BASE).href;
    var vor = kopf.querySelector(".md-header__option, .md-search, .md-header__source");
    kopf.insertBefore(a, vor || null);
  }

  function los() {
    alleBereiche();
    var root = document.querySelector(".pf-start");
    if (root) startseite(root); else leiste();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", los); else los();
})();
