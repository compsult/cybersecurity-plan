// German (de) translation pack for Personal Cybersecurity Plan (tailored for German-speaking expats in Panama)
// Registers with window.CyberI18n (loaded right after i18n-es.js, before site.js).
(function () {
  if (!window.CyberI18n || typeof window.CyberI18n.registerPack !== "function") return;

  const UI_DE = {
    brandTitle: "Persönlicher Cybersicherheitsplan",
    brandSub: "Ruhige, klare Schritte für Zuhause & Online-Konten",
    mobileBrand: "Cybersicherheitsplan",
    menuBtn: "Menü",
    closeBtn: "Schließen",
    overviewLink: "Plan-Übersicht",
    areasDone: (done, total) => `${done} von ${total} Bereichen fertig`,
    sidebarFooter: "Ihr Fortschritt wird privat in Ihrem Browser gespeichert — nichts wird an einen Server gesendet.",
    legalLink: "Nutzungsbedingungen & Haftungsausschluss",
    footerDisclaimer: "Nur als informativer Ratgeber — bereitgestellt „wie besehen“ ohne Gewähr. Ihr Fortschritt bleibt privat in Ihrem Browser.",
    groups: {
      start: "Erste Schritte",
      guides: "Schutz-Ratgeber",
      resources: "Ressourcen"
    },
    pages: {
      overview: "Plan-Übersicht",
      calm: "Sie schaffen das!",
      router: "Router absichern",
      "isp-risks": "Risiken von Anbieter-Routern",
      "buying-router": "Eigenen Router kaufen",
      "configure-router": "Router einrichten",
      "configure-isp": "Anbieter-Router absichern",
      passwords: "Passwort-Manager",
      scans: "Sicherheits-Scans",
      preparedness: "Ausfall-Vorsorge",
      "identity-defense": "Kreditsperre & SIM-Schutz",
      "boost-mobile": "Boost Mobile Anleitung",
      "yubikey-guide": "YubiKey-Einrichtung (Schritt für Schritt)",
      "bank-protection": "Bankversicherung vs. Betrug",
      hacked: "Ich glaube, ich wurde gehackt!",
      "dns-hijacking": "DNS-Hijacking (1-Seiten-Grafik)",
      "firewall-behind-isp": "Firewall hinter ISP-Box (1 Seite)",
      "video-help": "YouTube-Hilfe"
    },
    steps: {
      hacked: [
        "Gerät trennen & wechseln",
        "Nummer auf der Bankkarte anrufen",
        "E-Mail & Passwörter ändern",
        "Versteckte Hintertüren prüfen",
        "Scannen, sperren & Familie warnen"
      ],
      "identity-defense": [
        "Kredit sperren / APC-Warnungen",
        "Portierungs- & SIM-PIN setzen",
        "Weg von SMS-Codes",
        "E-Mail-Weiterleitungen prüfen"
      ],
      "configure-router": [
        "Anbieter-Router entfernen",
        "Neuen Router einrichten",
        "Updates & Fernzugriff prüfen"
      ],
      "configure-isp": [
        "Admin-Passwort ändern",
        "WLAN-Name & Passwort",
        "Fernzugriff, WPS & UPnP aus",
        "Monatliche Erinnerung"
      ],
      passwords: [
        "Passwort-Manager wählen",
        "Master-Passphrase & Backups",
        "Ihre 3 wichtigsten Konten schützen",
        "Browser-Speichern ausschalten"
      ],
      scans: [
        "E-Mail auf Datenlecks prüfen",
        "WLAN & Router prüfen",
        "Malware-Scan & Updates",
        "VirusTotal als Lesezeichen"
      ],
      preparedness: [
        "Finanzielles Backup anlegen",
        "Unterlagen offline sichern",
        "Vorrat für 3–7 Tage",
        "Ausfall-Betrug erkennen"
      ]
    },
    levels: {
      basic: "Basis",
      intermediate: "Fortgeschritten",
      advanced: "Experte"
    },
    levelMeta: {
      basic: "Nur die wichtigsten, anfängerfreundlichen Schritte",
      intermediate: "Ergänzt stärkeren Heimnetz-Schutz, Datenschutz & Bridge-Modus",
      advanced: "Maximaler Schutz: Firewalla, KeePassXC, MAC-Liste & Etiketten-OPSEC"
    },
    levelChecklists: {
      basic: {
        eyebrow: "Basis-Stufe &bull; Hier starten",
        title: "5 Kern-Leitfäden — einen nach dem anderen",
        note: "Jede Zeile öffnet 1 Leitfaden mit eigenen 4 kurzen Schritten und speichert Ihren Fortschritt automatisch.",
        items: [
          "Heim-WLAN absichern (Router-Leitfaden)",
          "Passwort-Manager & 2-Faktor-Schutz (2FA)",
          "Kreditsperre & SIM-Schutz",
          "Sicherheits-Scans & Monats-Check",
          "Ausfall-Vorsorge (3-Tage-Offline-Plan)"
        ]
      },
      intermediate: {
        eyebrow: "Fortgeschritten &bull; Baut auf Basis auf",
        title: "4 hilfreiche Erweiterungen, wenn Sie bereit sind",
        note: "Enthält alles aus Basis plus stärkeren Heimnetz- und Backup-Schutz.",
        items: [
          "Anbieter-Box im Bridge-Modus hinter Ihren eigenen Router setzen",
          "Gäste-/Smart-Home-WLAN trennen & Schutz-DNS aktivieren",
          "Unbeschriftete Notfall-Etiketten drucken (Etikettendrucker)",
          "Router-Ports prüfen & alte App-Verbindungen aufräumen"
        ]
      },
      advanced: {
        eyebrow: "Experte &bull; Optionale Profi-Schritte",
        title: "4 optionale Maßnahmen für maximale Privatsphäre",
        note: "Völlig optional — für alle, die gerne zusätzliche Hardware & Offline-Schutz nutzen.",
        items: [
          "Dedizierte Firewalla-Firewall mit Auto-Quarantäne nutzen",
          "100% lokalen Passwort-Tresor ohne Cloud nutzen (KeePassXC)",
          "Physische Sicherheitsschlüssel hinzufügen (YubiKey)",
          "WLAN-Geräteliste (MAC) & Thermoband-OPSEC aktivieren"
        ]
      }
    },
    calmPill: "Kurze Pause",
    calmPillTitle: "Etwas nervös? Probieren Sie 1 Minute ruhiges Atmen",
    calmRibbonHtml: `<span><strong>Sie schaffen das!</strong> Fühlen sich Technik-Schritte gerade etwas viel an?</span><a class="calm-ribbon-link" href="you-can-do-this.html" data-calm-link="true">Kurze Beruhigungstipps ansehen &rarr;</a>`,
    resetBtn: "Zurücksetzen",
    printBtn: "Drucken / Als PDF speichern",
    helpBtn: "Wie hilft mir das?",
    glossary: {
      ip: {
        title: "Router-IP-Adresse (z. B. 192.168.0.1)",
        body: "Stellen Sie sich diese Zahlen wie die interne Hausdurchwahl Ihres Routers vor. Wenn Sie sie in Chrome, Safari oder Edge eingeben, öffnet sich das Einstellungsmenü direkt in Ihrem Haus (es geht niemals ins Internet)."
      },
      rj45: {
        title: "RJ45 (Standard-Netzwerkkabel / Ethernet)",
        body: "Das normale Internetkabel mit einrastendem Stecker — es sieht aus wie ein etwas breiterer alter Telefonstecker, der sauber im Router einrastet."
      },
      ssid: {
        title: "SSID (Ihr WLAN-Name)",
        body: "Einfach das Fachwort für den Namen Ihres WLAN-Netzes — den Namen, den Sie auf dem Handy oder Tablet antippen."
      },
      wpa3: {
        title: "WPA3 / WPA2 (Ihr WLAN-Haustürschloss)",
        body: "Die moderne Verschlüsselung, die Ihren WLAN-Datenverkehr schützt, damit Nachbarn nicht mitlesen können. Wählen Sie immer WPA3 oder WPA2/WPA3."
      },
      wps: {
        title: "WPS (WLAN-Schnellverbindung per Taste)",
        body: "Eine ältere Komfortfunktion zum Verbinden ohne Passwort. Angreifer können die PIN schnell erraten — ausschalten hält Fremde draußen."
      },
      upnp: {
        title: "UPnP (Automatisches Öffnen von Ports)",
        body: "Eine Funktion, mit der Apps automatisch Türen in Ihrer Firewall öffnen dürfen. Ausschalten verhindert, dass Schadsoftware unbemerkt Hintertüren öffnet."
      },
      bridge: {
        title: "Bridge-Modus (Reine Durchleitung)",
        body: "Schaltet das WLAN und die Router-Funktionen der Anbieter-Box aus, sodass sie nur noch als einfache Leitung für Ihren eigenen sicheren Router dient."
      },
      dns: {
        title: "DNS (Das Telefonbuch des Internets)",
        body: "Übersetzt Webseiten-Namen in Netzwerk-Adressen. Mit Quad9 oder Cloudflare werden bekannte Betrugs- und Virenseiten automatisch blockiert, bevor sie laden."
      },
      mac: {
        title: "MAC-Adresse",
        body: "Eine fest eingebaute Geräte-ID in jedem Handy, Laptop oder Fernseher — wie ein digitales Nummernschild im WLAN."
      },
      "2fa": {
        title: "2-Faktor-Bestätigung (2FA)",
        body: "Ein zweites Schloss für Ihr Konto: Selbst wenn jemand Ihr Passwort stiehlt, braucht er zusätzlich einen kurzen 6-stelligen Code von Ihrem Handy."
      },
      cgnat: {
        title: "CGNAT (Geteilte Privatkunden-IP)",
        body: "Wenn Ihr Internetanbieter eine öffentliche Adresse gleichzeitig auf viele Haushalte verteilt — sehr häufig bei privaten Tigo- und +Móvil-Anschlüssen in Panama."
      },
      tr069: {
        title: "TR-069 (Fernzugriff des Internetanbieters)",
        body: "Der technische Fernwartungskanal, über den Internetanbieter sich in gemietete Router einloggen, Updates einspielen oder Einstellungen aus der Ferne zurücksetzen."
      },
      simswap: {
        title: "SIM-Swapping (Übernahme Ihrer Handynummer)",
        body: "Wenn Betrüger Ihren Mobilfunkanbieter täuschen, um Ihre Nummer auf deren SIM-Karte zu übertragen — so landen Bank-SMS bei ihnen statt bei Ihnen."
      },
      creditfreeze: {
        title: "Kreditsperre (Security Freeze)",
        body: "Eine kostenlose Sperre Ihrer Kreditakte (z. B. bei US-Auskunfteien), die verhindert, dass Fremde Kredite oder Karten in Ihrem Namen eröffnen — Ihre bestehenden Karten bleiben unberührt."
      }
    },
    helpModal: {
      eyebrow: "Echter Nutzen &bull; Ohne Fachchinesisch",
      title: "Wie hilft mir das?",
      intro: "Sie müssen nicht alles umsetzen, um echten Schutz zu gewinnen. Schon <strong>1 oder 2 kurze Schritte</strong> blockieren den Großteil alltäglicher Angriffe.",
      partialHeading: "Selbst wenn Sie nur wenige Tipps umsetzen",
      partialItems: [
        ["Das ganze Haus auf einmal schützen", "Den Anbieter-Router zu ersetzen oder abzusichern schützt jedes Handy, jeden Laptop und jeden Fernseher im WLAN gleichzeitig."],
        ["Domino-Effekt bei Konten stoppen", "Einzigartige Passwörter + 2-Faktor-Schutz bei E-Mail und Bank verhindern, dass ein kleines Datenleck Ihr Geld gefährdet."],
        ["Datenlecks und Betrugslinks früh erkennen", "Kostenlose 2-Minuten-Checks zeigen geleakte E-Mails, fremde WLAN-Geräte und verdächtige Links, bevor Schaden entsteht."]
      ],
      allHeading: "Wenn Sie alle 5 Kurz-Ratgeber erledigen",
      allItems: [
        ["Ruhig bleiben bei Bank- oder Versorgungsausfällen", "Eine Zweitbank, Offline-Unterlagen und ein 3–7-Tage-Vorrat machen aus einem mehrtägigen Cyber-Ausfall eine kleine Unannehmlichkeit."],
        ["Weniger Technik-Stress, keine teuren Abos", "Gehen Sie in Ihrem Tempo vor (Basis, Fortgeschritten oder Experte) — mit geprüften, meist kostenlosen Werkzeugen."],
        ["100% privat und leicht mit der Familie zu teilen", "Nichts, was Sie abhaken oder eintippen, verlässt Ihren Browser — und Sie können jeden Ratgeber entspannt ausdrucken."]
      ],
      closeBtn: "Verstanden — los geht’s!",
      overviewBtn: "Zur Plan-Übersicht &rarr;"
    },
    progressComplete: (done, total) => `${done} von ${total} ${total === 1 ? "Schritt" : "Schritten"} erledigt`,
    bonusCount: (done, total) => `${done} von ${total} optional`,
    stepperShowAll: "Alle Schritte zeigen",
    stepperOneAtATime: "Einen Schritt nach dem anderen",
    stepperPrev: "\u2190 Vorheriger Schritt",
    stepperNext: "Nächster Schritt \u2192",
    stepperQuickCheck: "Zum Kurz-Check \u2193",
    stepperOf: (cur, total) => `Schritt ${cur} von ${total}<span class="stepper-kbd-hint">(&larr;/&rarr;)</span>`,
    completionTitle: "Ratgeber abgeschlossen — großartig gemacht!",
    completionSub: "Ihr Fortschritt ist gespeichert und Ihr Zuhause ist heute spürbar sicherer.",
    nextByPage: {
      "configure-router": "Weiter: Passwort-Manager \u2192",
      "configure-isp": "Weiter: Passwort-Manager \u2192",
      passwords: "Weiter: Kreditsperre & SIM-Schutz \u2192",
      "identity-defense": "Weiter: Sicherheits-Scans \u2192",
      scans: "Weiter: Ausfall-Vorsorge \u2192",
      preparedness: "Zur Plan-Übersicht \u2192",
      hacked: "Zu Kreditsperre & SIM-Schutz \u2192"
    }
  };

  // Page-by-page German translations (same selectors as i18n-es.js, preserving all <input> elements & state)
  const PAGE_DE = {
    "isp-risks": {
      docTitle: "Risiken von Anbieter-Routern — Router absichern",
      html: [
        [".top-bar .eyebrow", "Router absichern &bull; Teil 1 von 3"],
        [".top-bar h1", "Risiken von Anbieter-Routern"],
        [".top-bar .subtitle", "Warum der gemietete Router Ihres Internetanbieters die schwächste Stelle im Heimnetzwerk ist — und wie Sie den besten nächsten Schritt wählen."],
        [".section-title", 0, "Warum das wichtig ist"],
        [".risk-card.high .badge", "Hohes Risiko"],
        [".risk-card.high h2", "Anbieter-Router (Tigo / +Móvil)"],
        [".risk-card.high p", "Geräte von Internetanbietern enthalten eine eingebaute Fernzugriffs-Hintertür für den Support und erhalten oft nur langsam Sicherheitsupdates. Selbst wenn Sie Einstellungen ändern, kann der Anbieter weiter zugreifen oder das Gerät aus der Ferne zurücksetzen."],
        [".risk-card.low .badge", "Sehr geringes Risiko"],
        [".risk-card.low h2", "Ihr eigener Router (ohne Anbieter-Box)"],
        [".risk-card.low p", "Die Rückgabe des Anbieter-Routers entfernt diese Fernzugriffs-Hintertür vollständig. Ihr eigener Router verwaltet Ihr WLAN, installiert Updates automatisch und blockiert fremde Zugriffe."],
        [".scenario-box", `<strong>Was passiert, wenn Tigo oder +Móvil gehackt werden?</strong> Da deren Support-Systeme Fernzugriff auf jeden gemieteten Router behalten, könnten Angreifer bei einem Einbruch beim Anbieter auch heimlich Kontrolle über Ihren Heim-Router übernehmen. Von dort aus könnten sie versuchen, Sie auf gefälschte Bank- oder E-Mail-Seiten umzuleiten, Ihren Datenverkehr zu beobachten oder Geräte in Ihrem WLAN abzutasten. <strong>Selbst nachdem der Anbieter den Einbruch entdeckt und die Angreifer aussperrt</strong>, können manipulierte DNS-Einträge, versteckte Admin-Konten oder veränderte Firmware auf Miet-Routern bestehen bleiben, bis das Gerät zurückgesetzt oder ersetzt wird. <em>Beruhigende Wahrheit:</em> HTTPS-Verschlüsselung verhindert weiterhin das direkte Mitlesen aktiver Bank- oder E-Mail-Sitzungen. Nur ein eigener Router schützt alle Apps und Geräte im WLAN und stoppt lokales Abtasten &mdash; und falls Sie ihn noch nicht tauschen können, schützt <a href="configure-isp.html#ispBrowserShieldBox"><strong>Sicheres Browser-DNS + Nur-HTTPS</strong></a> mit Passwort-Manager zumindest Ihren Browser vor falschen Umleitungen (Browser-DNS allein schützt aber keine anderen Apps, Smart-TVs/Drucker und verhindert kein Abtasten Ihres WLANs durch einen kompromittierten Router).`],
        ["#dnsInfographicBanner", `<span><strong>1-Seiten-Infografik: Warum &bdquo;amazon.com&ldquo; nicht existiert</strong> &mdash; Sehen Sie auf einen Blick, wie Domainnamen als Nachschlageschlüssel funktionieren, wie ein ISP-Hack DNS-Hijacking ermöglicht und 4 Gegenmaßnahmen.</span><a class="btn-link primary" href="dns-hijacking.html">1-Seiten-Grafik öffnen &rarr;</a>`],
        ["#firewallInfographicBanner", `<span><strong>1-Seiten-Grafik: Eigene Firewall hinter der Anbieter-Box</strong> &mdash; Können Sie den Anbieter-Router nicht entfernen? Verständliche Vor- und Nachteile und ob Ihr eigener Router dahinter genauso schützt.</span><a class="btn-link primary" href="firewall-behind-isp.html">1-Seiten-Grafik öffnen &rarr;</a>`],
        [".section-title", 1, "Wählen Sie Ihren Weg"],
        ['[data-choice="replace"] .path-pill', "Beste Wahl &bull; Sehr geringes Risiko"],
        ['[data-choice="replace"] h3', "Ich kann den Anbieter-Router ersetzen"],
        ['[data-choice="replace"] p', `Stecken Sie die Anbieter-Box ab, geben Sie sie zurück, kaufen Sie Ihren eigenen sicheren Router und stecken Sie das Internetkabel (<span class="jargon-tip" data-term="rj45">RJ45</span>) direkt hinein.`],
        ['[data-choice="replace"] .path-choice-cta', "Weiter: Eigenen Router kaufen &rarr;"],
        ['[data-choice="keep-isp"] .path-pill', "Ausweichplan &bull; Mittleres Risiko"],
        ['[data-choice="keep-isp"] h3', "Ich muss den Anbieter-Router behalten"],
        ['[data-choice="keep-isp"] p', `Sichern Sie die Einstellungen der Anbieter-Box ab — oder schalten Sie sie in den strengen <span class="jargon-tip" data-term="bridge">Bridge-Modus</span> hinter Ihrem eigenen Router.`],
        ['[data-choice="keep-isp"] .path-choice-cta', "Weiter zu: Anbieter-Router absichern &rarr;"]
      ]
    },

    "buying-router": {
      docTitle: "Eigenen Router kaufen — Router absichern",
      html: [
        [".top-bar .eyebrow", "Router absichern &bull; Teil 2 von 3"],
        [".top-bar h1", "Eigenen Router kaufen"],
        [".top-bar .subtitle", "Wählen Sie einen zuverlässigen, aktiv gepflegten Router mit lokaler Kontrolle und ohne monatliche Zwangsgebühren."],
        [".section-title", 0, "Sicherheitsgeprüfte Router-Empfehlungen"],
        [".pick-card.featured .path-pill", "Beste Gesamtwahl"],
        [".pick-card.featured h2", `<span class="router-tip" tabindex="0" role="button" aria-expanded="false">Ubiquiti UniFi<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Ubiquiti UniFi &mdash; Beste Gesamtwahl</strong><ul><li>Sehr hohe Zuverlässigkeit und schnelle Sicherheitsupdates</li><li>Lokale Kontrolle &mdash; keine Anbieter-Hintertür und keine monatlichen Gebühren</li><li>Einfache Komplettlösungen: <em>Express 7</em> (Wohnungen/kleinere Häuser) oder <em>Dream Router 7</em> (größere Häuser)</li></ul></span></span>`],
        [".pick-card.featured > p", "Die beste Wahl für die meisten Haushalte — professionelle Stabilität in einer übersichtlichen, einfachen App."],
        [".pick-card.featured .pick-list li:nth-child(1)", "Schnelle automatische Updates und lange Produktpflege"],
        [".pick-card.featured .pick-list li:nth-child(2)", "Lokale Kontrolle — keine Anbieter-Hintertür und <strong>keine monatlichen Abogebühren</strong>"],
        [".pick-card.featured .pick-list li:nth-child(3)", "Eingebaute Trennung für Gäste-WLAN und Smart-Home-Geräte (IoT)"],
        [".pick-card.featured .pick-models", "<strong>Einfache Ein-Gerät-Lösungen:</strong> <em>UniFi Express 7</em> (Wohnungen / kleinere Häuser) oder <em>UniFi Dream Router 7</em> (größere Häuser / mehr LAN-Anschlüsse)."],
        ['.pick-card[data-min-level="advanced"] .path-pill', "Maximale Sicherheit &bull; Experte"],
        ['.pick-card[data-min-level="advanced"] h2', `<span class="router-tip" tabindex="0" role="button" aria-expanded="false">Firewalla<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Firewalla &mdash; Maximale Sicherheit</strong><ul><li>Speziell gehärtete Heim-Firewall mit minimaler Angriffsfläche</li><li>Blockiert Bedrohungen automatisch und isoliert unbekannte neue Geräte</li><li>Keine Monatsgebühren; kombinierbar mit einem WLAN-Access-Point (z. B. Firewalla AP7)</li></ul></span></span>`],
        ['.pick-card[data-min-level="advanced"] > p', "Spezialisierte Heim-Firewall für Haushalte, die maximale Transparenz und Schutzwirkung wünschen."],
        ['.pick-card[data-min-level="advanced"] .pick-list li:nth-child(1)', "Minimale Angriffsfläche, kompromisslos auf Sicherheit ausgelegt"],
        ['.pick-card[data-min-level="advanced"] .pick-list li:nth-child(2)', "Blockiert Bedrohungen automatisch und stellt fremde Geräte unter Quarantäne"],
        ['.pick-card[data-min-level="advanced"] .pick-list li:nth-child(3)', "Einfache Handy-App mit <strong>null monatlichen Gebühren</strong>"],
        ['.pick-card[data-min-level="advanced"] .pick-models', "<strong>Typischer Aufbau:</strong> <em>Firewalla Purple</em> oder <em>Gold</em> kombiniert mit einem WLAN-Access-Point (z. B. <em>Firewalla AP7</em>)."],
        [".future-box", `<span><strong>Möchten Sie eine separate Profi-Firewall?</strong> Entdecken Sie unsere 2-Geräte-Empfehlung für maximale Sicherheit (Firewalla).</span><button type="button" class="level-upgrade-btn adv" data-select-level="advanced" data-scroll-to=".pick-grid">Firewalla anzeigen (Experte) &rarr;</button>`],
        [".section-title", 1, "Ihr nächster Schritt"],
        [".steps > li:nth-child(1) .step-title", "Schritt 1: Eigenen Router auswählen und kaufen"],
        [".steps > li:nth-child(1) .step-desc", "Kaufen Sie einen neuen, aktiv unterstützten Router von <strong>Ubiquiti UniFi</strong> oder <strong>Firewalla</strong> (vermeiden Sie alte oder gebrauchte Geräte ohne Sicherheitsupdates)."],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Schritte</span><span class="rollback-heading">Meinung geändert, falsches Modell oder Notiz löschen?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Vor dem Anschluss umentschieden?</strong> An Ihrem Heim-WLAN wurde noch nichts verändert &mdash; stornieren oder retournieren Sie das ungeöffnete Gerät einfach und surfen Sie wie gewohnt weiter.</li><li><strong>Passt der Router nicht zu Ihrem Wandkabel?</strong> Falls aus Ihrer Wand ein Koaxial- oder Glasfaserkabel statt Ethernet (RJ45) kommt, können Sie Ihren eigenen Router trotzdem im Bridge-Modus hinter der Anbieter-Box betreiben (siehe <a href="configure-isp.html">Anbieter-Router absichern</a>) oder ihn ungeöffnet umtauschen.</li><li><strong>Gespeicherte Notiz löschen:</strong> Leeren Sie einfach das Textfeld unten oder klicken Sie oben rechts auf <strong>Zurücksetzen</strong>.</li></ul>`],
        [".box h3", "Ihre Auswahl notieren (speichert automatisch)"],
        ['label[for="router"]', "Router-Marke / Modell"],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Risiken von Anbieter-Routern"],
        [".page-pager a:nth-child(2)", "Weiter: Router einrichten &rarr;"]
      ],
      placeholders: [
        ["#router", "z. B. UniFi Express 7, Dream Router 7, Firewalla"]
      ]
    },

    "configure-router": {
      docTitle: "Router einrichten — Router absichern",
      html: [
        [".top-bar .eyebrow", "Router absichern &bull; Teil 3 von 3"],
        [".top-bar h1", "Router einrichten"],
        [".top-bar .subtitle", "Tauschen Sie die Anbieter-Box aus, vergeben Sie ein starkes WLAN-Passwort und schalten Sie automatische Updates ein."],
        [".diagram-card figcaption", "<strong>So wird alles verbunden:</strong> Internetkabel aus der Wand (RJ45) &rarr; direkt in <strong>Ihren eigenen Router</strong> &rarr; WLAN für Ihre Geräte. Die alte Anbieter-Box kommt zurück in den Karton."],
        [".section-title", 0, "Einrichtungsschritte"],
        [".steps > li:nth-child(1) .step-title", "Schritt 1: Anbieter-Router entfernen (oder in Bridge-Modus schalten)"],
        [".steps > li:nth-child(1) .step-desc", `Wenn ein normales Netzwerkkabel (<span class="jargon-tip" data-term="rj45">RJ45</span>) in Ihr Haus kommt, stecken Sie den Anbieter-Router ab, geben ihn zurück und stecken das RJ45-Kabel direkt in den WAN-Anschluss Ihres neuen Routers &mdash; damit verschwindet die Anbieter-Hintertür komplett. <em>(Bei Koaxialkabel mit Schraubstecker oder direkter Glasfaser benötigen Sie ein schlichtes Modem/ONT im <span class="jargon-tip" data-term="bridge">Bridge-Modus</span> &mdash; siehe <a href="configure-isp.html">Anbieter-Router absichern</a>.)</em>`],
        [".steps > li:nth-child(2) .step-title", "Schritt 2: Neuen Router einrichten"],
        [".steps > li:nth-child(2) .step-desc", `Schalten Sie Ihren neuen Router ein und folgen Sie der App, um einen <strong>neuen WLAN-Namen</strong> und ein <span class="router-tip" tabindex="0" role="button" aria-expanded="false">starkes Passwort<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Admin- &amp; WLAN-Passwortregeln (UniFi &amp; Firewalla)</strong><ul><li><strong>Ubiquiti UniFi (Express 7 / Dream Router 7):</strong> Erlaubt <strong>12&ndash;128 Zeichen</strong> (Groß-/Kleinbuchstaben + Zahlen/Symbole). Nutzen Sie 20 Zufallszeichen + <strong>2FA</strong> für Ihr Admin-Konto.</li><li><strong>Firewalla (Purple / Gold):</strong> Nutzt <strong>gekoppelte App-Authentifizierung</strong> (QR-Kopplung + Handy-Sperre) statt eines statischen Web-Admin-Passworts.</li><li><strong>WLAN-Passwort:</strong> 4 zufällige Wörter + eine Zahl (z. B. <code>sonne-mango-bruecke-42</code>) — stark und am Fernseher leicht tippbar.</li></ul></span></span> festzulegen (mit <span class="jargon-tip" data-term="wpa3">WPA3</span> oder WPA2/WPA3).`],
        ["#videoRouterSetup", `<div class="video-walkthrough-label">Lieber als Video ansehen? Geprüfte YouTube-Anleitungen (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=TiW2EPzWEm8" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">UniFi Ersteinrichtung Schritt für Schritt</span><span class="video-pill-meta">Crosstalk Solutions &bull; 28 Min. &nearr;</span></span></a><a class="video-pill" href="https://www.youtube.com/watch?v=nU9KgZn3YPY" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">UniFi Express Schnellstart</span><span class="video-pill-meta">Poseidwn Tech &bull; 11 Min. &nearr;</span></span></a><a class="video-pill" href="https://www.youtube.com/watch?v=lBZ0PoHWHzs" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Firewalla-App Rundgang</span><span class="video-pill-meta">Firewalla Offiziell &bull; 7 Min. &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(3) .step-title", "Schritt 3: Automatische Updates EIN & Fernzugriff AUS"],
        [".steps > li:nth-child(3) .step-desc", "Prüfen Sie in der App oder im Menü Ihres neuen Routers, dass <strong>Automatische Updates</strong> auf EIN und <strong>Fernverwaltung (Remote Management)</strong> auf AUS stehen. Falls Ihr Router keine automatischen Updates bietet, setzen Sie sich eine Erinnerung am 1. jeden Monats zum Prüfen auf Updates."],
        ["#lockdownUpgradePrompt", `<span><strong>Möchten Sie Ihr WLAN zusätzlich härten?</strong> Gäste-/IoT-WLAN, Schutz-DNS und Geräte-Warnungen.</span><button type="button" class="level-upgrade-btn" data-select-level="intermediate" data-open-drawer="#lockdownDrawer" data-scroll-to="#lockdownDrawer">Extra-Schutz anzeigen (Fortgeschritten) &rarr;</button>`],
        ["#macUpgradePrompt", `<span><strong>Suchen Sie nach MAC-Adress-Freigabelisten?</strong> Nur vorab erlaubte Geräte ins WLAN lassen.</span><button type="button" class="level-upgrade-btn adv" data-select-level="advanced">Experten-Option zeigen &rarr;</button>`],
        [".lockdown-eyebrow", "Optional &bull; Schutzstufe 2"],
        [".lockdown-heading", "Zusätzliche Schutz-Einstellungen für Ihren Router"],
        [".lockdown-sub", "5 weitere Möglichkeiten, Ihr WLAN abzusichern (Gäste-/IoT-WLAN, Schutz-DNS, MAC-Liste und mehr)"],
        [".lockdown-list > li:nth-child(1) .lockdown-item-title", `Gäste- & Smart-Home-WLAN (IoT) trennen <span class="lvl-tag rec">Empfohlen</span>`],
        [".lockdown-list > li:nth-child(1) .lockdown-item-desc", "Verbinden Sie Besucher, Smart-TVs, Kameras und WLAN-Steckdosen mit einem getrennten <strong>Gäste- / IoT-Netz</strong> (mit <em>Client-Isolierung</em>), damit sie niemals auf Ihre privaten Handys oder Computer zugreifen können."],
        [".lockdown-list > li:nth-child(2) .lockdown-item-title", `Malware-blockierendes DNS aktivieren <span class="lvl-tag rec">Empfohlen</span>`],
        [".lockdown-list > li:nth-child(2) .lockdown-item-desc", `Ändern Sie in den Internet-/<span class="jargon-tip" data-term="dns">DNS</span>-Einstellungen Ihres Routers den Anbieter-DNS auf <strong>Quad9 (<code>9.9.9.9</code>)</strong> oder <strong>Cloudflare Security (<code>1.1.1.2</code>)</strong>, um bekannte Betrugs- (Phishing) und Virenseiten im ganzen Haus automatisch zu blockieren. <strong>Bonus (schützt auch im Hotel-WLAN):</strong> Aktivieren Sie <a href="configure-isp.html#ispBrowserShieldBox"><strong>Sicheres DNS (DNS-over-HTTPS) &amp; Nur-HTTPS-Modus</strong></a> in Chrome, Brave, Edge oder Firefox &mdash; und zeigt eine echte Website je <strong>„Ihre Verbindung ist nicht privat“</strong>, sofort stoppen und Tab schließen (niemals auf Weiter klicken).`],
        [".lockdown-list > li:nth-child(3) .lockdown-item-title", `UPnP, WPS und USB-Freigabe ausschalten <span class="lvl-tag rec">Empfohlen</span>`],
        [".lockdown-list > li:nth-child(3) .lockdown-item-desc", `Schalten Sie <span class="jargon-tip" data-term="upnp">UPnP</span> (verhindert heimliches Öffnen von Firewall-Ports), <span class="jargon-tip" data-term="wps">WPS</span> (anfällige Schnellverbindungstaste) und ungenutzte <strong>USB-Dateifreigaben</strong> aus.`],
        [".lockdown-list > li:nth-child(4) .lockdown-item-title", `Warnungen für neue Geräte (oder Quarantäne) einschalten <span class="lvl-tag rec">Empfohlen</span>`],
        [".lockdown-list > li:nth-child(4) .lockdown-item-desc", "Lassen Sie sich auf dem Handy benachrichtigen, sobald sich ein unbekanntes Gerät mit Ihrem WLAN verbindet. Bei <strong>Firewalla</strong> schalten Sie <em>New Device Quarantine</em> ein, um fremde Geräte automatisch zu blockieren, bis Sie zustimmen."],
        [".lockdown-list > li:nth-child(5) .lockdown-item-title", `MAC-Adress-Freigabeliste (Allow-List) <span class="lvl-tag adv">Experte</span>`],
        [".lockdown-list > li:nth-child(5) .lockdown-item-desc", `Beschränken Sie Ihr WLAN so, dass sich nur Geräte mit vorab eingetragener Hardware-ID (<span class="jargon-tip" data-term="mac">MAC</span>) verbinden dürfen.<span class="mac-note"><strong>Wichtig vor dem Einschalten:</strong> Moderne iPhones und Android-Handys wechseln ihre MAC-Adresse zufällig (&bdquo;Private WLAN-Adresse&ldquo;). Schalten Sie diese Option <strong>nur für Ihr Heim-WLAN</strong> auf jedem Familien-Handy zuerst aus, damit niemand ausgesperrt wird &mdash; und denken Sie daran: Dies ist nur ein Zusatzschutz, niemals Ersatz für ein starkes WPA3-Passwort.</span>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Schritte</span><span class="rollback-heading">Änderung rückgängig machen oder Router zurücksetzen?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Kein Internet nach dem Router-Tausch? (Sofort-Rückkehr):</strong> Stecken Sie den neuen Router ab und das Wandkabel wieder direkt in Ihren alten Anbieter-Router (2 Minuten warten, bis die Lampen ruhig leuchten) &mdash; Ihr ursprüngliches WLAN ist sofort wieder da.</li><li data-min-level="intermediate"><strong>Einzelne Schutzstufe-2-Einstellung rückgängig machen (DNS, Gäste-/IoT-WLAN, UPnP oder Warnungen):</strong> Öffnen Sie einfach die Router-App und setzen Sie diesen einen Schalter zurück &mdash; DNS wieder auf <strong>Automatisch (ISP)</strong> stellen oder Gäste-/IoT-WLAN auf <strong>AUS</strong>.</li><li><strong>Aus dem neuen Router ausgesperrt?</strong> Drücken Sie bei eingeschaltetem Router mit einer Büroklammer <strong>10 Sekunden</strong> lang in das kleine versenkte <strong>Reset</strong>-Loch auf der Rückseite, bis die Lampen blinken. So starten Sie sauber ab Werk neu.</li><li data-min-level="advanced"><strong>MAC-Einstellungen auf dem Handy zurücknehmen:</strong> Schalten Sie die MAC-Liste in der Router-App wieder aus und aktivieren Sie <strong>Private WLAN-Adresse / Zufällige MAC</strong> in den WLAN-Einstellungen Ihres Handys wieder.</li></ul>`],
        [".section-title", 1, "Kurz-Check & Meine Notizen"],
        [".bottom-grid .box:nth-child(1) h3", "Woran Sie merken, dass es geklappt hat"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Mein Handy und mein Computer funktionieren im <strong>neuen</strong> WLAN."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Der alte WLAN-Name des Anbieters erscheint nicht mehr."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Die alte Anbieter-Box ist entweder abgesteckt zur Rückgabe oder im Bridge-Modus mit WLAN AUS."],
        [".bottom-grid .box:nth-child(2) h3", "Meine Einrichtungs-Notizen"],
        ['label[for="isp"]', "Internetanbieter"],
        ['label[for="router"]', "Router-Marke / Modell"],
        ['label[for="date"]', "Erledigt am"],
        [".bottom-grid .box:nth-child(2) .tip", "Tipp: Speichern Sie Router- und WLAN-Passwörter in einem Passwort-Manager, nicht auf einem Klebezettel."],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Eigenen Router kaufen"],
        [".page-pager a:nth-child(2)", "Weiter: Passwort-Manager &rarr;"]
      ],
      placeholders: [
        ["#isp", "z. B. Tigo, +Móvil oder Ihr Anbieter"],
        ["#router", "z. B. UniFi Express 7, Dream Router 7"],
        ["#date", "TT.MM.JJJJ"]
      ]
    },

    "configure-isp": {
      docTitle: "Anbieter-Router absichern — Router absichern",
      html: [
        [".top-bar .eyebrow", "Router absichern &bull; Ausweichplan"],
        [".top-bar h1", "Anbieter-Router absichern"],
        [".top-bar .subtitle", "Wie Sie die Box Ihres Internetanbieters absichern — oder sie in den strengen Bridge-Modus (Durchleitung) schalten."],
        [".backup-note", `<strong>Ehrlicher Hinweis:</strong> Das Absichern Ihres Anbieter-Routers senkt das Risiko deutlich, <strong>entfernt aber nicht den eingebauten Fernzugriff des Anbieters</strong> &mdash; und wird der Anbieter gehackt, können manipulierte DNS-Einträge oder veränderte Firmware auf Mietgeräten selbst nach dem Aussperren der Angreifer bestehen bleiben, bis die Box zurückgesetzt oder ersetzt wird. Sobald Sie auf einen eigenen Router wechseln können, besuchen Sie <a href="buying-router.html" style="color:#92400e; font-weight:700;">Eigenen Router kaufen</a>.`],
        ["#ispGotchasDrawer .isp-gotchas-summary > span:first-child", `<span aria-hidden="true">&#128161;</span> <strong>Typische Router-Stolperfallen</strong> (Speichern &rarr; Übernehmen, WAN Setup, Passwortlänge &amp; mehr)`],
        ["#ispGotchasDrawer .gotchas-list", `<li><strong>Zweiter „Übernehmen“-Knopf (Speichern &rarr; Übernehmen):</strong> Nach einem Klick auf <strong>Speichern</strong> im Passwortfeld landen manche Router auf einer Übersichtsseite, auf der Sie zusätzlich <strong>Übernehmen / Apply</strong> klicken müssen &mdash; sonst springt das alte Passwort zurück.</li><li><strong>Keine Passwörter in WAN Setup / PPPoE ändern:</strong> Benutzername &amp; Passwort unter <strong>WAN Setup</strong> (z. B. <code>PPPoE+Vlan20</code>) unbedingt unverändert lassen &mdash; das ist Ihr Internetanschluss, <em>nicht</em> das Admin-Login.</li><li><strong>Länge &amp; „Schwach“-Warnungen:</strong> Nutzen Sie <strong>14&ndash;16 Zeichen</strong> mit Groß-/Kleinbuchstaben, Zahl und <strong>1&ndash;2 einfachen Symbolen</strong> (<code>! @ - _</code>), um „Schwach“-Warnungen und stille 15/16-Zeichen-Limits zu umgehen.</li><li><strong>Passwort-Manager meldet „Kein Login gefunden“ bei 192.168.x.x:</strong> Prüfen Sie, dass die URL mit <code>http://</code> beginnt (nicht <code>https://</code>), schalten Sie die Browser-Erweiterung einmal kurz aus und wieder ein, oder kopieren Sie das Passwort einfach.</li><li><strong>WLAN trennt sich sofort nach dem Speichern:</strong> Völlig normal nach dem Ändern des WLAN-Passworts &mdash; Ihr neues Schloss greift! Verbinden Sie Handy und Computer einfach mit dem neuen Passwort neu.</li>`],
        [".section-title", 0, "Absicherung in 4 Schritten (Wenn Sie die Anbieter-Box direkt nutzen)"],
        ["#bridgeQuickSkip", `<span><strong>Stellen Sie Ihren eigenen Router im Bridge-Modus hinter diese Box?</strong> Überspringen Sie die Schritte 1&ndash;4 (kein neues Anbieter-WLAN nötig) und springen Sie direkt zum Bridge-Modus.</span><button type="button" class="level-upgrade-btn" data-select-level="intermediate" data-scroll-to=".passthrough-card">Zum Bridge-Modus &darr;</button>`],
        [".steps > li:nth-child(1) .step-title", "Schritt 1: Werksseitiges Admin-Passwort ändern"],
        [".steps > li:nth-child(1) .step-desc", `Öffnen Sie die App oder die Admin-Seite Ihres Routers (Adresse und Benutzer stehen auf dem Aufkleber unter oder hinter dem Gerät). Ersetzen Sie das werkseitige <strong>Admin-Passwort</strong> durch ein <span class="router-tip" tabindex="0" role="button" aria-expanded="false">starkes, einzigartiges Passwort<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Was macht ein starkes Admin-Passwort aus?</strong><ul><li><strong>Optimal für Anbieter-Router (14&ndash;16 Zeichen):</strong> Groß-/Kleinbuchstaben + Zahlen + <strong>1&ndash;2 einfache Symbole</strong> (<code>! @ - _</code>) — verhindert „Schwach“-Warnungen und stille 15/16-Zeichen-Kürzung.</li><li><strong>Kritische Zeichen meiden:</strong> Keine Leerzeichen und kein <code>&lt; &gt; &quot; ' &amp; \\ $</code>. (Siehe Modell-Hinweis unten!)</li><li><strong>2-Schritt Speichern &rarr; Übernehmen:</strong> Zuerst im Tresor sichern und prüfen, ob nach „Speichern“ noch ein <strong>Übernehmen</strong>-Knopf nötig ist.</li></ul></span></span> &mdash; nutzen Sie hier niemals dasselbe Passwort wie für Ihr WLAN.`],
        [".steps > li:nth-child(2) .step-title", "Schritt 2: Neuen WLAN-Namen & starkes Passwort vergeben"],
        [".steps > li:nth-child(2) .step-desc", `Ändern Sie den werkseitigen WLAN-Namen und das Passwort vom Aufkleber. Wählen Sie <span class="jargon-tip" data-term="wpa3">WPA3</span> (oder <strong>WPA2/WPA3</strong>), falls angeboten, und schalten Sie öffentliche Anbieter-Hotspots aus.`],
        [".steps > li:nth-child(3) .step-title", "Schritt 3: Riskante Fernzugriffs- & Freigabe-Funktionen ausschalten"],
        [".steps > li:nth-child(3) .step-desc", `Schalten Sie im Router-Menü <strong>Fernverwaltung (Remote Management)</strong> (Anmeldung aus dem Internet), <span class="jargon-tip" data-term="wps">WPS</span> (Tasten-Schnellverbindung) und <span class="jargon-tip" data-term="upnp">UPnP</span> (automatisches Öffnen von Ports) auf <strong>AUS</strong>.`],
        [".steps > li:nth-child(4) .step-title", "Schritt 4: Erinnerung am 1. des Monats zum Neustart & Update setzen"],
        [".steps > li:nth-child(4) .step-desc", "Tragen Sie sich am <strong>1. jeden Monats</strong> eine kurze Erinnerung ein, nach Updates zu schauen und den Router 30 Sekunden vom Strom zu trennen (lädt Anbieter-Patches und löscht temporäre Schadsoftware im RAM &mdash; dauerhafte DNS-Änderungen oder fremde Konten erfordern jedoch Werksreset oder Router-Tausch)."],
        [".section-title", 1, "Bildanleitungen: Tigo-, +Móvil- & Starlink-Router"],
        ["#bridgeUpgradePrompt", `<span><strong>Stellen Sie Ihren eigenen Router hinter die Anbieter-Box?</strong> Schalten Sie die Anbieter-Box in den strengen Bridge-Modus.</span><button type="button" class="level-upgrade-btn" data-select-level="intermediate" data-scroll-to=".passthrough-card">Bridge-Modus anzeigen (Fortgeschritten) &rarr;</button>`],
        [".passthrough-card h3", "Stärkere Option (Fortgeschritten): Anbieter-Box in strengen Bridge-Modus schalten"],
        [".passthrough-card > p", `Wenn Sie die Anbieter-Box behalten müssen, aber Ihren eigenen <strong>Ubiquiti UniFi</strong> oder <strong>Firewalla</strong> dahinter betreiben können, reduzieren Sie die Anbieter-Box aufs absolute Minimum (<a href="firewall-behind-isp.html" style="font-weight:700; text-decoration:underline;">unsere 1-Seiten-Übersicht zu Vor- &amp; Nachteilen ansehen &rarr;</a>):`],
        [".passthrough-card figcaption", "<strong>Bridge-Modus-Aufbau:</strong> Anbieter-Box (WLAN AUS) &rarr; <strong>nur 1 Ethernet-Kabel</strong> &rarr; Ihr eigener Router &rarr; WLAN für Ihre Geräte."],
        [".passthrough-list li:nth-child(1)", "<strong>Bridge-Modus / IP Passthrough einschalten:</strong> Im Anbieter-Menü umstellen (oder beim Support anfordern), damit die Box nicht mehr routet, sondern das Internet direkt an Ihren Router durchreicht."],
        [".passthrough-list li:nth-child(2)", "<strong>ALLE Funknetze ausschalten:</strong> 2,4 GHz, 5 GHz, 6 GHz, Gäste-WLAN und öffentliche Hotspots abschalten, damit die Anbieter-Box keinerlei WLAN mehr sendet."],
        [".passthrough-list li:nth-child(3)", "<strong>Übrige Netzwerkdienste ausschalten:</strong> <strong>DHCP-Server</strong>, <strong>UPnP</strong>, <strong>WPS</strong>, <strong>DNS-Proxy</strong> und <strong>USB-Dateifreigabe</strong> deaktivieren (falls noch aktiv)."],
        [".passthrough-list li:nth-child(4)", "<strong>Fernverwaltung absperren:</strong> Ein starkes <strong>Admin-Passwort</strong> vergeben und <strong>Remote / WAN Admin</strong>, <strong>Telnet / SSH</strong>, <strong>SNMP</strong> sowie Ping-Antworten von außen ausschalten."],
        [".passthrough-list li:nth-child(5)", "<strong>Auf genau 1 Kabel beschränken:</strong> Alles von der Anbieter-Box abstecken außer <strong>einem Ethernet-Kabel</strong> von <strong>LAN-Port 1</strong> zum <strong>WAN / Internet</strong>-Anschluss Ihres eigenen Routers."],
        [".passthrough-list li:nth-child(6)", "<strong>In Reihenfolge neu starten & prüfen:</strong> Erst die Anbieter-Box neu starten, 2 Minuten warten, dann Ihren Router einschalten. Prüfen, dass das alte WLAN verschwunden ist und alle Geräte nur Ihren Router nutzen."],
        ["#ispBrowserShieldBox", `<div class="browser-shield-head">&#128737; Wichtiger Browser-Schutz (Besonders bei Anbieter-Routern)</div><div class="browser-shield-p"><strong>1. Sicheres DNS (DNS-over-HTTPS) &amp; Nur-HTTPS-Modus aktivieren:</strong> Viele Anbieter-Boxen sperren DNS-Einstellungen oder können aus der Ferne geändert werden. Fahren Sie über Ihren Browser (oder tippen Sie ihn an) für die genauen Schritte &mdash; <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Chrome<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Google Chrome &mdash; Genaue Schritte</strong><ul><li><strong>Schnellster Weg:</strong> Kopieren Sie unten <code>chrome://settings/security</code> und fügen Sie es oben in die Adresszeile ein.</li><li><strong>Oder über Menü:</strong> &#8942; Menü &rarr; Einstellungen &rarr; Datenschutz und Sicherheit &rarr; Sicherheit.</li><li><strong>Sicheres DNS verwenden</strong> EIN &rarr; <strong>Quad9</strong> oder <strong>Cloudflare (1.1.1.1)</strong> wählen.</li><li><strong>Immer sichere Verbindungen verwenden</strong> EIN.</li></ul></span></span>, <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Edge<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Microsoft Edge &mdash; Genaue Schritte</strong><ul><li><strong>Schnellster Weg:</strong> Kopieren Sie unten <code>edge://settings/privacy/security</code> und fügen Sie es oben in die Adresszeile ein.</li><li><strong>Oder über Menü:</strong> &hellip; Menü &rarr; Einstellungen &rarr; Datenschutz, Suche und Dienste &rarr; Sicherheit.</li><li><strong>Sicheres DNS verwenden</strong> EIN &rarr; <em>Dienstanbieter wählen</em> &rarr; <strong>Quad9</strong> oder <strong>Cloudflare</strong>.</li><li><strong>Automatisches HTTPS</strong> auf EIN stellen.</li></ul></span></span>, <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Brave<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Brave Browser &mdash; Genaue Schritte</strong><ul><li><strong>Schritt A (DNS):</strong> Unten <code>brave://settings/security</code> kopieren, oben einfügen und <strong>Sicheres DNS</strong> EIN (<strong>Quad9</strong> oder <strong>Cloudflare</strong>).</li><li><strong>Schritt B (HTTPS):</strong> <code>brave://settings/shields</code> öffnen &rarr; <strong>Verbindungen auf HTTPS upgraden</strong> auf <strong>Streng</strong> (oder Standard).</li><li><strong>Oder über Menü:</strong> &#9776; Menü &rarr; Einstellungen &rarr; Datenschutz &amp; Sicherheit &rarr; Sicherheit.</li></ul></span></span> oder <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Firefox<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Mozilla Firefox &mdash; Genaue Schritte</strong><ul><li><strong>Schnellster Weg:</strong> Kopieren Sie unten <code>about:preferences#privacy</code> und fügen Sie es oben in die Adresszeile ein.</li><li><strong>Oder über Menü:</strong> &#9776; Menü &rarr; Einstellungen &rarr; Datenschutz &amp; Sicherheit (nach unten scrollen).</li><li>Bei <strong>DNS über HTTPS</strong> <strong>Erhöhter Schutz</strong> (oder Maximal) &rarr; <strong>Cloudflare</strong> oder <strong>Quad9</strong> wählen.</li><li>Bei <strong>Nur-HTTPS-Modus</strong> <strong>In allen Fenstern aktivieren</strong> wählen.</li></ul></span></span>. So bleiben DNS-Abfragen selbst bei Anbieter- oder Hotel-WLAN verschlüsselt. <strong>Wichtige Grenze:</strong> Sicheres Browser-DNS schützt <em>nur das Surfen im Browser</em> &mdash; es schützt keine anderen Apps, System-Updates, Smart-TVs oder Drucker und hindert keinen kompromittierten Anbieter-Router daran, Geräte in Ihrem Heim-WLAN abzutasten (deshalb bleibt ein eigener Router der Goldstandard).</div><div class="dns-shortcut-row" aria-label="Browser-Einstellungs-Links kopieren"><span class="dns-shortcut-label">Schnell-Kopie für die Adresszeile <em>(Browser blockieren direktes Öffnen interner Links &mdash; klicken zum Kopieren &amp; oben einfügen)</em>:</span><div class="dns-shortcut-chips"><button type="button" class="dns-shortcut-chip" data-copy-shortcut="chrome://settings/security"><strong>Chrome:</strong> <code>chrome://settings/security</code> &#128203;</button><button type="button" class="dns-shortcut-chip" data-copy-shortcut="edge://settings/privacy/security"><strong>Edge:</strong> <code>edge://settings/privacy/security</code> &#128203;</button><button type="button" class="dns-shortcut-chip" data-copy-shortcut="brave://settings/security"><strong>Brave:</strong> <code>brave://settings/security</code> &#128203;</button><button type="button" class="dns-shortcut-chip" data-copy-shortcut="about:preferences#privacy"><strong>Firefox:</strong> <code>about:preferences#privacy</code> &#128203;</button></div></div><p class="browser-shield-warn"><strong>2. Ernste Warnung &mdash; „Ihre Verbindung ist nicht privat“:</strong> Während „Nicht sicher“ bei Ihrer eigenen Heimrouter-Adresse <code>192.168.x.x</code> normal ist, gilt <strong>„Ihre Verbindung ist nicht privat“</strong> auf einer <strong>echten Website</strong> (Bank, E-Mail, Shop) als <strong>ernstes Warnsignal</strong>, dass Router oder WLAN Ihren Datenverkehr abfangen könnten. <strong>SOFORT STOPPEN und Tab schließen &mdash; niemals Erweitert &rarr; Weiter klicken.</strong> <a href="dns-hijacking.html" style="font-weight:700; text-decoration:underline;">Unsere 1-Seiten-Infografik zu DNS-Hijacking ansehen &rarr;</a></p>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Schritte</span><span class="rollback-heading">Änderung rückgängig machen oder Anbieter-Router zurücksetzen?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Neues Admin-/WLAN-Passwort vergessen oder WLAN weg?</strong> Drücken Sie mit einer Büroklammer <strong>10&ndash;15 Sekunden</strong> lang in das versenkte <strong>Reset</strong>-Loch hinten an der Anbieter-Box, bis alle Lampen blinken. Nach 2&ndash;3 Minuten gelten wieder exakt der WLAN-Name und das Passwort vom Aufkleber.</li><li><strong>Bridge- / Bypass-Modus beenden (normales WLAN der Anbieter-Box wiederherstellen):</strong> Bei <strong>Starlink</strong> einfach in der Starlink-App den <strong>Bypass-Modus ausschalten</strong> (oder Werksreset: bei Gen 2 den Strom 6&times; hintereinander ab- und anstecken; bei Gen 3 / Mini die Reset-Taste gedrückt halten). Bei <strong>Tigo oder +Móvil</strong> schreiben Sie kurz an den Mi-Tigo-Chat oder +Móvil-WhatsApp-Support, um wieder auf normalen <em>Router-Modus</em> umzustellen, falls der Reset-Knopf das WLAN nicht reaktiviert.</li><li><strong>Einzelnen Schalter rückgängig machen (WPS, UPnP oder Fernverwaltung):</strong> Melden Sie sich erneut auf der Admin-Seite an (z. B. <code>192.168.0.1</code>, <code>192.168.1.1</code> oder <code>192.168.100.1</code>) und stellen Sie diesen Schalter zurück.</li><li><strong>Sicheres Browser-DNS / Nur-HTTPS rückgängig machen:</strong> Öffnen Sie die <em>Sicherheits</em>-Einstellungen Ihres Browsers und stellen Sie <strong>Sicheres DNS</strong> wieder auf <strong>Automatisch</strong> zurück (oder schalten Nur-HTTPS aus), falls eine alte Website je nicht lädt.</li><li><strong>Monatliche Erinnerung entfernen:</strong> Löschen Sie einfach den Kalendereintrag am 1. des Monats, sobald Sie auf einen eigenen Router umgestiegen sind.</li></ul>`],
        [".section-title", 2, "Kurz-Check & Meine Notizen"],
        [".bottom-grid .box:nth-child(1) h3", "Woran Sie merken, dass es geklappt hat"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Ich habe das werkseitige Admin-Passwort vom Aufkleber geändert."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Meine Geräte nutzen meinen neuen WLAN-Namen und mein starkes Passwort."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Riskante Funktionen sind aus und meine monatliche Neustart-Erinnerung ist gesetzt."],
        [".bottom-grid .box:nth-child(2) h3", "Meine Einrichtungs-Notizen"],
        ['label[for="isp"]', "Internetanbieter"],
        ['label[for="router"]', "Modell des Anbieter-Routers"],
        ['label[for="date"]', "Erledigt am"],
        [".bottom-grid .box:nth-child(2) .tip", "Tipp: Speichern Sie Router- und WLAN-Passwörter in einem Passwort-Manager, nicht auf einem Klebezettel."],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Risiken von Anbieter-Routern"],
        [".page-pager a:nth-child(2)", "Weiter: Passwort-Manager &rarr;"]
      ],
      placeholders: [
        ["#isp", "z. B. Tigo, +Móvil, Starlink oder Ihr Anbieter"],
        ["#router", "z. B. Arris TG2482A, Huawei HG8245W5, Starlink Gen 3"],
        ["#date", "TT.MM.JJJJ"]
      ]
    },

    passwords: {
      docTitle: "Leitfaden 2 — Passwort-Manager & 2FA",
      html: [
        [".top-bar .eyebrow", "Persönlicher Cybersicherheitsplan &bull; Extern (Online-Konten)"],
        [".top-bar h1", "Leitfaden 2: Passwort-Manager & 2FA"],
        [".top-bar .subtitle", "Geben Sie jedem Online-Konto ein eigenes, unknackbares Passwort — während Sie sich nur <strong>ein einziges</strong> merken."],
        [".section-title", 0, "1. Die Gefahr (Warum das wichtig ist)"],
        [".risk-card.high .badge", "Hohes Risiko"],
        [".risk-card.high h2", "Wiederverwendete oder im Browser gespeicherte Passwörter"],
        [".risk-card.high p", "Stellen Sie sich Passwörter wie echte Schlüssel vor: Sie würden niemals denselben Schlüssel für Haustür, Auto und Bankschließfach nutzen. Wird eine kleine Website gehackt, testen Angreifer Ihre E-Mail-Adresse und Ihr Passwort innerhalb von Minuten automatisch bei Banken und E-Mail-Anbietern."],
        [".risk-card.low .badge", "Sehr geringes Risiko"],
        [".risk-card.low h2", "Eigener Passwort-Manager + 2FA"],
        [".risk-card.low p", "Jede Website bekommt ein eigenes zufälliges 20-Zeichen-Passwort in einem verschlüsselten Tresor. Selbst wenn eine Website gehackt wird, bleiben alle anderen Konten völlig sicher."],
        [".diagram-card figcaption", "<strong>So funktioniert ein Passwort-Manager:</strong> Merken Sie sich nur <strong>1 Master-Passphrase</strong> für Ihren verschlüsselten Tresor — dieser erstellt und füllt für jedes Konto ein eigenes starkes Passwort aus."],
        ["#passwordBreachReassurance", "<strong>Gehört, dass ein Passwort-Manager gehackt wurde &mdash; sollten Sie Ihren löschen?</strong> <em>Ruhige Antwort:</em> <strong>Nein.</strong> Seriöse Tresore nutzen <strong>Zero-Knowledge-Verschlüsselung</strong>: Ihre Passwörter bleiben lokal verschlüsselt und der Anbieter kennt Ihren Schlüssel nicht. Selbst bei einem Server-Einbruch bleibt Ihr Tresor unlesbar, solange Ihre <strong>Master-Passphrase</strong> stark ist (4 bis 6 zufällige Wörter) &mdash; zurück zu doppelten Passwörtern zu wechseln ist deutlich riskanter."],
        ["#videoPasswordBreach", `<div class="video-walkthrough-label">Empfohlenes Video: Sind Passwort-Manager nach Vorfällen noch sicher? (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=SjgbEhu3Ppg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">3 Passwort-Manager in einem Monat gehackt. Ihren löschen?</span><span class="video-pill-meta">Cyber Alex &bull; 7 Min. &nearr;</span></span></a></div>`],
        [".section-title", 1, "2. Ihre Lösung in 4 Schritten"],
        [".steps > li:nth-child(1) .step-title", "Schritt 1: Einen geprüften Passwort-Manager wählen"],
        [".steps > li:nth-child(1) .step-desc", `Wählen Sie einen unabhängig geprüften Tresor wie <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Bitwarden<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Bitwarden &mdash; Bestes Preis-Leistungs-Verhältnis &amp; Open Source</strong><ul><li>100% Open Source und unabhängig sicherheitsgeprüft</li><li>Sehr starker kostenloser Tarif für unbegrenzte Geräte (günstiges Upgrade optional)</li><li>Zero-Knowledge-Verschlüsselung: Selbst Bitwarden kann Ihren Tresor nicht lesen</li></ul></span></span>, <span class="router-tip" tabindex="0" role="button" aria-expanded="false">1Password<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>1Password &mdash; Am einfachsten für Alltag &amp; Familie</strong><ul><li>Sehr komfortables automatisches Ausfüllen auf Handy &amp; Computer</li><li>Nutzt Master-Passwort + einzigartigen Secret Key für extra Schutz</li><li>Kostenpflichtig (~4 $/Monat Einzel-/Familientarif), makellose Sicherheitsbilanz</li></ul></span></span> oder <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Proton Pass<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Proton Pass &mdash; Starker Datenschutz &amp; E-Mail-Aliase</strong><ul><li>Open-Source-Apps unter strengem Schweizer Datenschutz</li><li>Eingebaute E-Mail-Aliase verstecken Ihre echte Adresse vor Spam &amp; Tracking</li><li>Guter kostenloser Tarif; ideal zusammen mit Proton Mail</li></ul></span></span>.<span data-max-level="intermediate"> <button type="button" class="level-upgrade-inline adv" data-select-level="advanced">Lieber 100% lokal ohne Cloud? KeePassXC ansehen (Experte)</button></span><span data-min-level="advanced"> Lieber eine 100% lokale Datei ganz ohne Cloud? Nutzen Sie <span class="router-tip" tabindex="0" role="button" aria-expanded="false">KeePassXC<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>KeePassXC &mdash; Bester 100% lokaler / Offline-Tresor</strong><ul><li>Kostenlos, Open Source und unabhängig geprüft</li><li>Ihre verschlüsselte <code>.kdbx</code>-Datei liegt nur auf Ihren eigenen Geräten &mdash; keine Cloud-Server</li><li>Unterstützt YubiKey sowie KeePassium/Strongbox (iPhone) oder KeePassDX (Android)</li></ul></span></span> <span class="router-tip adv-tip" tabindex="0" role="button" aria-expanded="false">Experte<span class="info-dot" aria-hidden="true">?</span><span class="tooltip-card" role="tooltip"><strong>Warum KeePassXC für Einsteiger als „Experte“ gilt</strong><ul><li><strong>Backups liegen in Ihrer Hand:</strong> Geht Ihr Computer ohne Backup der <code>.kdbx</code>-Datei kaputt, sind die Passwörter unwiederbringlich weg.</li><li><strong>Handy-Sync selbst einrichten:</strong> Das Abgleichen zwischen Handy und Laptop erfordert eigene Einrichtung.</li><li><strong>Faustregel:</strong> Großartig, wenn Sie bereits regelmäßig sichern; sonst starten Sie mit Bitwarden, 1Password oder Proton Pass.</li></ul></span></span>.</span> Installieren Sie die gewählte App auf Ihrem Handy und im Computer-Browser.`],
        ["#videoPasswordManagers", `<div class="video-walkthrough-label">Lieber als Video ansehen? Geprüfte Einsteiger-Videos (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=OkYKb0Sx-XA" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Bitwarden komplett einrichten</span><span class="video-pill-meta">Jason Rebholz &bull; 13 Min. &nearr;</span></span></a><a class="video-pill" href="https://www.youtube.com/watch?v=seMl5imFNCQ" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Erste Schritte mit 1Password</span><span class="video-pill-meta">1Password Offiziell &bull; 8 Min. &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(2) .step-title", "Schritt 2: Starke Master-Passphrase erstellen & 2+ Offline-Kopien sichern"],
        [".steps > li:nth-child(2) .step-desc", `Bilden Sie Ihr Master-Passwort aus 4 bis 6 zufälligen, leicht merkbaren Wörtern (z. B. <em>mango-fluss-laterne-74-wolke</em>). <span data-max-level="basic">Bewahren Sie eine <strong>unbeschriftete Offline-Kopie</strong> an 2 oder mehr sicheren Orten auf (z. B. Haustresor plus bei einer Vertrauensperson) und lassen Sie einen kleinen Teil nur in Ihrem Kopf. <button type="button" class="level-upgrade-inline" data-select-level="intermediate">Tipps zum Brother-Etikettendrucker (Fortgeschritten)</button> <button type="button" class="level-upgrade-inline adv" data-select-level="advanced">Farbband-OPSEC (Experte)</button></span><span data-min-level="intermediate">Nutzen Sie einen <strong>Offline-Etikettendrucker</strong> (z. B. <em>Brother P-Touch PTD220</em> &mdash; ohne WLAN oder PC-Anschluss), um die Passphrase (und ggf. Ihren 1Password Secret Key) gestochen scharf auszudrucken und Verwechslungen wie <code>0</code>/<code>O</code> oder <code>1</code>/<code>l</code> zu vermeiden.</span><span class="mac-note" data-min-level="intermediate"><strong>Sichere Backup- &amp; Drucker-Regeln:</strong><ul style="margin:5px 0 0; padding-left:18px; display:flex; flex-direction:column; gap:4px;"><li><strong>Niemals beschriften, wofür es ist:</strong> Drucken Sie weder Ihre E-Mail-Adresse noch den Tresor-Namen noch „Master-Passwort“ auf das Etikett.</li><li><strong>Ein Stück im Kopf behalten:</strong> Lassen Sie bewusst einen Teil weg (an einer Stelle Ihrer Wahl), damit das Etikett allein niemandem den Tresor öffnet.</li><li><strong>An 2+ getrennten Orten sichern (Redundanz):</strong> Lagern Sie Kopien getrennt (z. B. feuerfester Tresor zuhause plus Vertrauensperson, oder eine <strong>unbeschriftete, unvollständige</strong> Notfallkopie bei sich &mdash; tragen Sie niemals das komplette, beschriftete Passwort im Portemonnaie).</li><li data-min-level="advanced"><strong>Speicher löschen &amp; Farbband vernichten (Experten-OPSEC):</strong> Speichern Sie das Passwort niemals im Dateispeicher des Druckers &mdash; löschen Sie die Anzeige und <strong>schalten Sie das Gerät aus und wieder ein</strong>. Da das Thermoband eine lesbare Negativspur behält, <strong>vernichten Sie die Kassette vor dem Wegwerfen</strong>.</li></ul></span>`],
        [".steps > li:nth-child(3) .step-title", "Schritt 3: Zuerst Ihre „3 wichtigsten“ Konten absichern"],
        [".steps > li:nth-child(3) .step-desc", `Versuchen Sie nicht, 100 Passwörter an einem Tag zu ändern. Beginnen Sie mit den 3 Konten, die alles andere steuern: Ihre <strong>Haupt-E-Mail</strong>, Ihre <strong>Bank- / Finanzkonten</strong> und Ihr <strong>Apple- / Google-Konto</strong>. Vergeben Sie für jedes ein neues generiertes Passwort und aktivieren Sie die <span class="jargon-tip" data-term="2fa">2-Faktor-Bestätigung (2FA)</span> (bevorzugt per Authenticator-App oder Passkey statt SMS).`],
        ["#videoAuthApp", `<div class="video-walkthrough-label">Neu bei Authenticator-Apps? Kurzes 3-Minuten-Video (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=_ArHUwI9uC4" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Google Authenticator (2FA) einrichten</span><span class="video-pill-meta">Trevor Nace &bull; 3 Min. &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(4) .step-title", "Schritt 4: Passwort-Speichern in Chrome/Safari/Edge ausschalten"],
        [".steps > li:nth-child(4) .step-desc", "Sobald Ihr neuer Tresor reibungslos läuft, schalten Sie im Browser die Option „Speichern von Passwörtern anbieten“ aus, damit jedes neue Login direkt in Ihrem verschlüsselten Passwort-Manager landet."],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Schritte</span><span class="rollback-heading">Passwort-, 2FA- oder Backup-Fehler rückgängig machen?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Zwei-Fenster-Regel vor Passwort- oder 2FA-Änderungen:</strong> Lassen Sie <strong>Fenster A</strong> (angemeldet) offen, während Sie den neuen Login in <strong>Fenster B</strong> (Privat / Inkognito) testen. Klappt etwas nicht, machen Sie es sofort in Fenster A rückgängig.</li><li><strong>Neues Passwort auf einer Website nicht richtig gespeichert?</strong> Öffnen Sie den Eintrag im Passwort-Manager unter <strong>Passwort-Verlauf</strong>, um das alte Passwort wiederzufinden (oder nutzen Sie <em>„Passwort vergessen“</em> über Ihre Haupt-E-Mail). Löschen Sie versehentlich doppelt angelegte Einträge einfach wieder.</li><li><strong>Fehlgeschlagene 2FA zurücksetzen:</strong> Solange Fenster A noch offen ist, gehen Sie zu <strong>Sicherheit / 2-Faktor-Bestätigung</strong>, entfernen die fehlerhafte App oder den Schlüssel und wechseln zurück (falls schon abgemeldet, nutzen Sie einen gespeicherten Wiederherstellungscode).</li><li><strong>Browser-Speichern wieder einschalten:</strong> Sie können <em>„Speichern von Passwörtern anbieten“</em> in Chrome, Safari oder Edge jederzeit wieder aktivieren.</li><li><strong>Falsch gedrucktes Etikett oder Export sicher löschen:</strong> Schreddern Sie fehlerhafte Notfall-Etiketten (und löschen Sie versehentlich heruntergeladene unverschlüsselte CSV-Dateien sofort aus Downloads + Papierkorb). <em>Hinweis: Das endgültige Löschen eines Passwort-Manager-Kontos oder Leeren des Papierkorbs ist unumkehrbar &mdash; erstellen Sie vorher immer ein Backup.</em></li></ul>`],
        ["#fakePopupWarning", "<strong>Vorsicht vor falschen „Virus-Alarm!“-Fenstern:</strong> Echte Firmen wie Microsoft oder Apple zeigen <strong>niemals</strong> ein lautes Pop-up mit einer Telefonnummer zum Anrufen. Erscheint eine Virus-Warnung im Browser, ist das 100% Betrug &mdash; schließen Sie einfach den Browser (oder starten Sie neu) und rufen Sie die Nummer niemals an."],
        ["#videoFakePopupScans", `<div class="video-walkthrough-label">Offizielles 3-Minuten-Warnvideo der FTC ansehen (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=wuj5tvnbJwg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Tech-Support-Betrug erkennen & vermeiden</span><span class="video-pill-meta">FTC Offiziell &bull; 3 Min. &nearr;</span></span></a></div>`],
        [".section-title", 2, "3. Kurz-Check & Meine Notizen"],
        [".bottom-grid .box:nth-child(1) h3", "Woran Sie merken, dass es geklappt hat"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Mein Passwort-Manager füllt Logins auf Handy und Computer automatisch aus."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Meine E-Mail, Bank und Apple/Google-Konten haben eigene Passwörter + 2FA."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Meine unbeschrifteten Offline-Kopien (handgeschrieben oder gedruckt) liegen sicher an 2+ Orten."],
        [".bottom-grid .box:nth-child(2) h3", "Meine Tresor-Notizen"],
        ['label[for="pm_app"]', "Gewählter Passwort-Manager"],
        ['label[for="pm_sheet"]', "Notfall-Backup-Orte (2+)"],
        ['label[for="pm_date"]', "Erledigt am"],
        [".bottom-grid .box:nth-child(2) .tip", "Tipp: Schreiben Sie niemals Ihr echtes Master-Passwort in dieses Feld — notieren Sie nur den Aufbewahrungsort Ihrer Offline-Kopie."],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Router absichern"],
        [".page-pager a:nth-child(2)", "Weiter: Kreditsperre & SIM-Schutz &rarr;"]
      ],
      placeholders: [
        ["#pm_app", "z. B. Bitwarden, 1Password, Proton Pass, KeePassXC"],
        ["#pm_sheet", "z. B. Haustresor + Vertrauensperson"],
        ["#pm_date", "TT.MM.JJJJ"]
      ]
    },

    scans: {
      docTitle: "Leitfaden 4 — Sicherheits-Scans & monatlicher Checkup",
      html: [
        [".top-bar .eyebrow", "Persönlicher Cybersicherheitsplan &bull; Digitaler Gesundheitscheck"],
        [".top-bar h1", "Leitfaden 4: Sicherheits-Scans & Checkup"],
        [".top-bar .subtitle", "Vier schnelle, kostenlose Checks, um geleakte Passwörter, fremde WLAN-Geräte oder versteckte Schadsoftware rechtzeitig zu entdecken."],
        [".section-title", 0, "1. Warum kurze Routine-Checks sinnvoll sind"],
        [".risk-card.high .badge", "Hohes Risiko"],
        [".risk-card.high h2", "„Einmal einrichten und vergessen“"],
        [".risk-card.high p", "Geleakte Konten, unbekannte Geräte im WLAN und stille Spionageprogramme können monatelang unbemerkt bleiben — bis plötzlich Geld oder Daten verschwinden."],
        [".risk-card.low .badge", "Sehr geringes Risiko"],
        [".risk-card.low h2", "10-Minuten-Routine-Check"],
        [".risk-card.low p", "Mit wenigen kostenlosen, vertrauenswürdigen Werkzeugen prüfen Sie E-Mail, WLAN und Computer in wenigen Minuten — ganz ohne aufgeblähte Antivirus-Abos."],
        [".diagram-card figcaption", "<strong>Ihr 3-teiliger Checkup:</strong> E-Mail auf Datenlecks prüfen, alle Geräte im WLAN kontrollieren und einen sauberen Geräte-Scan starten."],
        [".section-title", 1, "2. Ihr Checkup in 4 Schritten"],
        [".steps > li:nth-child(1) .step-title", "Schritt 1: E-Mail-Adresse auf Datenlecks prüfen"],
        [".steps > li:nth-child(1) .step-desc", `Besuchen Sie <a href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer">haveibeenpwned.com</a>, geben Sie Ihre E-Mail-Adresse ein und aktivieren Sie kostenlose Warnmeldungen. Taucht eine Website auf, ändern Sie dort sofort das Passwort über Ihren Passwort-Manager.`],
        ["#videoHibp", `<div class="video-walkthrough-label">Lieber als Video ansehen? Kurze Demonstration (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=4t678eUmhvU" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">So nutzen Sie Have I Been Pwned</span><span class="video-pill-meta">LabCyber &bull; 4 Min. &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(2) .step-title", "Schritt 2: Heim-WLAN & offene Router-Ports prüfen"],
        [".steps > li:nth-child(2) .step-desc", `Öffnen Sie Ihre Router-App (z. B. UniFi oder Firewalla) &mdash; oder die kostenlose App <strong>Fing</strong> auf dem Handy &mdash; und prüfen Sie, ob Sie jedes verbundene Gerät kennen.<span data-max-level="basic"> <button type="button" class="level-upgrade-inline" data-select-level="intermediate">Offene Router-Ports testen? GRC ShieldsUP! ansehen (Fortgeschritten)</button></span><span data-min-level="intermediate"> Starten Sie danach <a href="https://www.grc.com/shieldsup" target="_blank" rel="noopener noreferrer">GRC ShieldsUP!</a> (<em>All Service Ports</em>), um zu prüfen, ob alles grün („Stealth“) ohne offene Ports ist. <em>(Hinweis: Nutzt Ihr Anbieter eine geteilte Privatkunden-IP / <span class="jargon-tip" data-term="cgnat">CGNAT</span>, testet ShieldsUP! das Anbieter-Netz statt direkt Ihren Router.)</em></span>`],
        [".steps > li:nth-child(3) .step-title", "Schritt 3: Sauberen Malware-Scan & Updates prüfen"],
        [".steps > li:nth-child(3) .step-desc", `Prüfen Sie, dass automatische Updates auf Handy und Computer auf EIN stehen. Lassen Sie unter Windows die eingebaute <strong>Windows-Sicherheit (Defender)</strong> aktiv und starten Sie gelegentlich einen kostenlosen Zweitmeinungs-Scan mit <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Malwarebytes Free<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Malwarebytes Free &mdash; Bewährter On-Demand-Scanner</strong><ul><li>Findet lästige Adware und Browser-Entführer, die Defender manchmal übersieht</li><li>Kostenlosen manuellen Scan nutzen (kein Bezahl-Abo nötig)</li><li>Windows-Sicherheit bleibt für den täglichen Echtzeitschutz zuständig</li></ul></span></span> (oder <strong>ESET Online Scanner</strong>). Auf dem Mac halten Sie Apples Sicherheitsupdates aktiv (Malwarebytes Free läuft auch auf dem Mac).`],
        [".steps > li:nth-child(4) .step-title", "Schritt 4: VirusTotal für verdächtige Links & Downloads merken"],
        [".steps > li:nth-child(4) .step-desc", `Wenn Sie einen unerwarteten Link oder unbekannten Anhang erhalten, prüfen Sie ihn zuerst auf <a href="https://www.virustotal.com" target="_blank" rel="noopener noreferrer">virustotal.com</a> (prüft Dateien und URLs mit über 70 Sicherheits-Scannern vor dem Öffnen). <strong>Datenschutz-Regel:</strong> Laden Sie niemals private Dokumente (wie Kontoauszüge, Ausweise oder Steuerunterlagen) bei VirusTotal hoch, da hochgeladene Dateien mit Sicherheitsforschern geteilt werden.`],
        ["#fakePopupWarning", "<strong>Vorsicht vor falschen „Virus-Alarm!“-Fenstern:</strong> Echte Firmen wie Microsoft oder Apple zeigen <strong>niemals</strong> ein lautes Pop-up mit einer Telefonnummer zum Anrufen. Erscheint eine Virus-Warnung im Browser, ist das 100% Betrug &mdash; schließen Sie einfach den Browser (oder starten Sie neu) und rufen Sie die Nummer niemals an."],
        ["#videoFakePopupScans", `<div class="video-walkthrough-label">Offizielles 3-Minuten-Warnvideo der FTC ansehen (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=wuj5tvnbJwg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Tech-Support-Betrug erkennen & vermeiden</span><span class="video-pill-meta">FTC Offiziell &bull; 3 Min. &nearr;</span></span></a></div>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Schritte</span><span class="rollback-heading">Datei wiederherstellen, Warnung abbestellen oder Tool deinstallieren?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Reine Lese-Checks (nichts zum Rückgängigmachen):</strong> Have I Been Pwned, die Geräteliste in Router/Fing und GRC ShieldsUP! verändern keinerlei Einstellungen in Ihrem Netzwerk.</li><li><strong>Warnungen abbestellen oder Apps deinstallieren:</strong> Klicken Sie in einer Have-I-Been-Pwned-Mail unten auf <strong>Unsubscribe</strong>. Sie können <strong>Fing</strong>, <strong>Malwarebytes Free</strong> oder <strong>ESET Online Scanner</strong> jederzeit normal deinstallieren &mdash; die Windows-Sicherheit schützt Sie automatisch weiter.</li><li><strong>Versehentlich in Quarantäne verschobene Datei wiederherstellen:</strong> Öffnen Sie <strong>Windows-Sicherheit &rarr; Schutzverlauf</strong> (oder <strong>Malwarebytes &rarr; Erkennungsverlauf / Quarantäne</strong>), wählen Sie die Datei aus und klicken Sie auf <strong>Wiederherstellen</strong>.</li><li><strong>Unumkehrbarer Datenschutz-Hinweis (VirusTotal):</strong> Hochgeladene Dateien können im kostenlosen Konto nicht zurückgezogen werden &mdash; laden Sie nur fremde verdächtige Downloads oder Links hoch, niemals private Unterlagen.</li></ul>`],
        [".section-title", 2, "3. Kurz-Check & Meine Notizen"],
        [".bottom-grid .box:nth-child(1) h3", "Woran Sie merken, dass es geklappt hat"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Ich habe meine E-Mail bei Have I Been Pwned geprüft und Warnungen aktiviert."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Ich kenne jedes Gerät, das mit meinem Heim-WLAN verbunden ist."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Mein Computer und mein Handy sind aktuell und sauber."],
        [".bottom-grid .box:nth-child(2) h3", "Meine Checkup-Notizen"],
        ['label[for="sc_breaches"]', "Gefundene Datenlecks / Geänderte Passwörter"],
        ['label[for="sc_devices"]', "Anzahl bekannter Geräte im WLAN"],
        ['label[for="sc_date"]', "Datum des letzten Checks"],
        [".bottom-grid .box:nth-child(2) .tip", "Tipp: Verbinden Sie diesen kurzen Check einfach mit Ihrer Router-Erinnerung am 1. jeden Monats."],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Kreditsperre & SIM-Schutz"],
        [".page-pager a:nth-child(2)", "Weiter: Ausfall-Vorsorge &rarr;"]
      ],
      placeholders: [
        ["#sc_breaches", "z. B. 2 alte Websites aktualisiert"],
        ["#sc_devices", "z. B. 8 Geräte"],
        ["#sc_date", "TT.MM.JJJJ"]
      ]
    },

    preparedness: {
      docTitle: "Leitfaden 5 — Vorsorge für Cyber-Ausfälle",
      html: [
        [".top-bar .eyebrow", "Persönlicher Cybersicherheitsplan &bull; Resilienz & Vorsorge"],
        [".top-bar h1", "Leitfaden 5: Vorsorge für Cyber-Ausfälle"],
        [".top-bar .subtitle", "Einfache, ruhige Offline-Vorsorge, damit ein mehrtägiger Ausfall bei einer Bank, Behörde oder einem Versorger nur eine kleine Störung bleibt — keine Krise."],
        [".section-title", 0, "1. Warum vorsorgen, wenn andere Firmen gehackt werden?"],
        [".risk-card.high .badge", "Starke Störung"],
        [".risk-card.high h2", "Alle Eier in einem digitalen Korb"],
        [".risk-card.high p", "Selbst wenn Ihr Zuhause perfekt abgesichert ist, kann eine Bank, Rentenkasse, ein Supermarkt oder ein Strom-/Wasserversorger nach einem Cyberangriff 1 bis 2 Wochen offline sein."],
        [".risk-card.low .badge", "Ruhig & vorbereitet"],
        [".risk-card.low h2", "Einfaches Offline-Polster"],
        [".risk-card.low p", "Genau wie eine Taschenlampe für ein starkes Tropengewitter sorgen eine Zweitbank, Offline-Kopien und ein kleiner Hausvorrat dafür, dass Sie jeden Ausfall gelassen überbrücken."],
        [".scenario-box", "<strong>Beispiele aus der Praxis:</strong> Große Finanz- und Vorsorgeplattformen (wie Principal Financial Ende 2026) mussten Websites, Apps und Telefon-Hotlines nach Sicherheitsvorfällen fast zwei Wochen lang vom Netz nehmen; auch Handel sowie Strom- und Wassernetze stehen zunehmend unter Druck. Ruhige Vorsorge hält Ihren Alltag am Laufen."],
        [".diagram-card figcaption", "<strong>Ruhige Vorsorge in 4 Teilen:</strong> Zweitbank + diskretes Bargeld, Offline-Unterlagen, 3–7-Tage-Vorrat zuhause und gefälschte „Konto wieder aktiv“-Links ignorieren."],
        [".section-title", 1, "2. Ihr Vorsorge-Plan in 4 Schritten"],
        [".steps > li:nth-child(1) .step-title", "Schritt 1: Finanzielles Backup (2 Banken + diskretes Bargeld)"],
        [".steps > li:nth-child(1) .step-desc", "Verlassen Sie sich für den Alltag nicht auf eine einzige Bank. Halten Sie ein Konto oder eine Karte bei einer <strong>völlig unabhängigen Zweitbank</strong> bereit sowie eine überschaubare Reserve <strong>Bargeld in kleinen Scheinen</strong> sicher weggeschlossen zuhause, falls ein Zahlungsnetz ausfällt. <strong>Strikt privat halten:</strong> Erzählen Sie niemandem von Bargeld im Haus (nur Partner oder engen Haushaltsmitgliedern)."],
        [".steps > li:nth-child(2) .step-title", "Schritt 2: Vierteljährliche Offline-Kopien von Unterlagen & Rufnummern"],
        [".steps > li:nth-child(2) .step-desc", "Speichern Sie alle paar Monate aktuelle Bank-/Rentenauszüge, Versicherungen und echte Service-Telefonnummern als PDF (ausgedruckt im Haustresor oder auf einer verschlüsselten Festplatte). Fällt ein Portal zwei Wochen aus, haben Sie Belege und direkte Nummern sofort zur Hand."],
        [".steps > li:nth-child(3) .step-title", "Schritt 3: Ruhiger 3- bis 7-Tage-Vorrat zuhause"],
        [".steps > li:nth-child(3) .step-desc", "Halten Sie einen vernünftigen Vorrat an <strong>Trinkwasser</strong>, <strong>haltbaren Lebensmitteln</strong>, einer kleinen Reserve <strong>wichtiger Medikamente</strong> sowie eine <strong>geladene Powerbank</strong> fürs Handy bereit. Das hilft bei Cyber-Ausfällen ebenso wie bei Stürmen oder Stromausfällen in Panama."],
        [".steps > li:nth-child(4) .step-title", "Schritt 4: Die „Dringlichkeits-Falle“ erkennen (Ausfälle, SMS & gefälschte QR-Codes)"],
        [".steps > li:nth-child(4) .step-desc", "Betrüger nutzen Hektik gezielt aus &mdash; mit falschen Meldungen wie <em>„Ihr Konto ist wieder erreichbar!“</em>, gefälschten Paket-SMS oder verdächtigen QR-Codes, die sofortiges Handeln verlangen. <strong>Einfache Regel:</strong> 10 Sekunden durchatmen, niemals Links in unerwarteten Nachrichten antippen — rufen Sie die offizielle Website selbst auf oder die Nummer auf der Rückseite Ihrer Bankkarte."],
        ["#bankProtectionDrawer .bank-prot-summary-left", `<span class="bank-prot-eyebrow">Gut zu wissen &bull; Einlagensicherung vs. Betrugsschutz</span><span class="bank-prot-heading">USA, Kanada &amp; Panama: Was deckt eine Bankversicherung wirklich ab?</span>`],
        ["#bankProtectionDrawer .bank-prot-body", `<div class="bank-prot-lead"><strong>Beruhigender Fakt &mdash; Bankpleite durch Cyberangriff:</strong> Falls eine Mitgliedsbank durch einen Cyberangriff insolvent wird, schützt die staatliche Einlagensicherung (<strong>FDIC</strong> in den USA bis 250.000 $ je Kategorie; <strong>CDIC</strong> in Kanada bis 100.000 $ je Kategorie) <strong>immer die förderfähigen Einlagen</strong>. Ihre Passwort- oder 2FA-Gewohnheiten können FDIC oder CDIC <em>niemals</em> ungültig machen.</div><div class="bank-prot-grid"><div class="bank-prot-card"><h4>USA <span class="bp-tag">FDIC + Reg E</span></h4><ul><li><strong>Diebstahl vom eigenen Konto:</strong> Geregelt durch die US-<strong>Regulation E</strong> (unbefugte elektronische Überweisungen) &amp; Reg Z (Kreditkarten), nicht durch die FDIC.</li><li><strong>Passwörter &amp; MFA:</strong> Nach Regulation E (12 CFR § 1005.6) darf Verbraucher-Fahrlässigkeit &mdash; inkl. Passwort-Wiederverwendung oder fehlender MFA &mdash; Ihren Schutz <strong>nicht</strong> aushebeln; entscheidend ist <strong>schnelles Melden</strong> (innerhalb von <strong>2 Werktagen</strong> = max. 50 $; innerhalb von 60 Tagen ab Auszug = max. 500 $; danach potenziell unbegrenzt).</li><li><strong>Achtung:</strong> Selbst veranlasste Betrugs-Überweisungen (Zelle/Wire) werden oft abgelehnt; Geschäftskonten fallen nicht unter Verbraucher-Reg E.</li></ul></div><div class="bank-prot-card"><h4>Kanada <span class="bp-tag">CDIC + Sicherheitsgarantie</span></h4><ul><li><strong>Diebstahl vom eigenen Konto:</strong> Geregelt durch die vertragliche <strong>Online-Sicherheitsgarantie</strong> der jeweiligen Bank, nicht durch die CDIC.</li><li><strong>Was Erstattungen gefährdet:</strong> Wiederverwendete Passwörter, geteilte Codes oder das Nichtnutzen verfügbarer <strong>MFA</strong> können gegen die Bankbedingungen verstoßen und zu Ablehnungen führen.</li><li><strong>Was sie nicht aufhebt:</strong> Eine unbemerkte Router-Übernahme oder DNS-Umleitung ohne grobe Fahrlässigkeit hebt den Schutz bei rascher Meldung in der Regel nicht auf.</li></ul></div><div class="bank-prot-card"><h4>Panama <span class="bp-tag">Expat-Hinweis</span></h4><ul><li><strong>Einlagensicherung:</strong> Panama hat <strong>keine staatliche Einlagensicherung wie FDIC/CDIC</strong> bei Bankinsolvenz.</li><li><strong>Kontodiebstahl:</strong> Hängt von der Prüfung der jeweiligen Bank ab &mdash; daher sind einzigartige Passwörter, 2FA, sofortiges Melden und die Aufteilung auf <strong>2 unabhängige Banken</strong> besonders wichtig.</li></ul></div></div><p class="bank-prot-note">Nur zu Bildungszwecken &mdash; keine Rechts- oder Finanzberatung. Prüfen Sie stets die genauen Fristen und Bedingungen Ihrer eigenen Bank. <a href="bank-protection.html">Vollständigen illustrierten Ratgeber zu Bankschutz &amp; Betrug ansehen &rarr;</a></p>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Schritte</span><span class="rollback-heading">Ändern, aktualisieren oder alte Kopien sicher entsorgen?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Vollständig flexibel &amp; umkehrbar:</strong> Sie können ein ungenutztes Zweitkonto jederzeit schließen, Bargeld wieder einzahlen oder Ihren 3&ndash;7-Tage-Vorrat nach Belieben anpassen.</li><li><strong>Veraltete Kontoauszüge sicher entsorgen:</strong> Wenn Sie neue Quartalskopien ablegen, <strong>schreddern</strong> Sie alte Ausdrucke und <strong>löschen</strong> alte PDFs vollständig (inklusive Papierkorb), damit keine Kontonummern herumliegen.</li><li><strong>Notizen auf dieser Seite löschen:</strong> Klicken Sie oben rechts auf <strong>Zurücksetzen</strong>, um Ihre Häkchen und Notizen in diesem Browser zu leeren.</li></ul>`],
        ["#fakePopupWarning", "<strong>Vorsicht vor falschen „Virus-Alarm!“-Fenstern:</strong> Echte Firmen wie Microsoft oder Apple zeigen <strong>niemals</strong> ein lautes Pop-up mit einer Telefonnummer zum Anrufen. Erscheint eine Virus-Warnung im Browser, ist das 100% Betrug &mdash; schließen Sie einfach den Browser (oder starten Sie neu) und rufen Sie die Nummer niemals an."],
        ["#videoFakePopupScans", `<div class="video-walkthrough-label">Offizielles 3-Minuten-Warnvideo der FTC ansehen (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=wuj5tvnbJwg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Tech-Support-Betrug erkennen & vermeiden</span><span class="video-pill-meta">FTC Offiziell &bull; 3 Min. &nearr;</span></span></a></div>`],
        [".section-title", 2, "3. Kurz-Check & Meine Notizen"],
        [".bottom-grid .box:nth-child(1) h3", "Woran Sie merken, dass Sie vorbereitet sind"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Ich habe Zugang zu einer Zweitbank/Karte und einer diskreten Bargeldreserve."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Meine aktuellen Auszüge und echten Service-Nummern sind offline gesichert."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Wasser, Vorräte und Powerbank für 3–7 Tage stehen bereit und die Familie kennt die Betrugsregel."],
        [".bottom-grid .box:nth-child(2) h3", "Meine Vorsorge-Notizen"],
        ['label[for="pr_bank"]', "Zweitbank / Backup-Karte"],
        ['label[for="pr_records"]', "Aufbewahrungsort der Offline-Unterlagen"],
        ['label[for="pr_date"]', "Zuletzt geprüft am"],
        [".bottom-grid .box:nth-child(2) .tip", "Tipp: Prüfen Sie Offline-Auszüge, Wasser und Powerbank zweimal im Jahr."],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Sicherheits-Scans"],
        [".page-pager a:nth-child(2)", "Zurück zur Plan-Übersicht &rarr;"]
      ],
      placeholders: [
        ["#pr_bank", "z. B. Zweitkonto + Ersatzkarte"],
        ["#pr_records", "z. B. Haustresor + verschlüsselte Festplatte"],
        ["#pr_date", "TT.MM.JJJJ"]
      ]
    },

    overview: {
      docTitle: "Persönlicher Cybersicherheitsplan — Übersicht",
      html: [
        [".top-bar .eyebrow", "Hier starten &bull; Persönlicher Fahrplan"],
        [".top-bar h1", "Persönlicher Cybersicherheitsplan"],
        [".top-bar .subtitle", "Fünf ruhige, ausdruckbare Kurz-Ratgeber zum Schutz Ihres <strong>Heimnetzwerks (Intern)</strong>, Ihrer <strong>Konten &amp; Identität (Extern)</strong> und Ihrer <strong>Offline-Vorsorge</strong>."],
        ["#emergencyStrip", `<span><strong>Schnelle Hilfe nötig?</strong> Auf einen Betrugslink geklickt, ein Passwort preisgegeben oder eine fremde Abbuchung entdeckt?</span><a href="hacked.html">Schnelle Rettungsschritte &rarr;</a>`],
        ["#quizFlow .eyebrow", "Persönlichen Plan in 15 Sekunden erstellen"],
        [".quiz-footer span", "100% privat — Ihre Antworten bleiben in Ihrem Browser und verlassen Ihr Gerät nie."],
        ["#quizBackBtn", "&larr; Zurück"],
        ["#planResult .eyebrow", "Auf Sie zugeschnitten"],
        ["#planResult .quiz-q-title", "Ihr Persönlicher Cybersicherheitsplan"],
        ["#quizRetakeBtn", "15-Sekunden-Check wiederholen"],
        [".plan-hero-action .path-pill", "Empfohlener erster Schritt"],
        [".plan-pick-box:nth-child(1) strong", "Ihr Router-Weg"],
        [".plan-pick-box:nth-child(2) strong", "Ihr Passwort-Manager"],
        [".section-title", 0, "So funktioniert Ihr Schutz"],
        [".compare .risk-card:nth-child(1) .badge", "Interner Schutz"],
        [".compare .risk-card:nth-child(1) h2", "Ihr Heimnetzwerk"],
        [".compare .risk-card:nth-child(1) p", "Ihr Router ist die Haustür für jedes Handy, jeden Laptop und jeden Fernseher im Haus. Den Anbieter-Router zu tauschen oder abzusichern schützt die ganze Familie auf einmal."],
        [".compare .risk-card:nth-child(2) .badge", "Externer Schutz"],
        [".compare .risk-card:nth-child(2) h2", "Ihre Online-Konten"],
        [".compare .risk-card:nth-child(2) p", "E-Mail, Bank und Online-Shops liegen außerhalb Ihres Hauses. Ein geprüfter Passwort-Manager, 2-Faktor-Schutz und Datenleck-Checks stoppen Kontoübernahmen."],
        ['[data-card-id="router"] .pillar-tag', "Intern &bull; Heimnetzwerk"],
        ['[data-card-id="router"] h2', "1. Router absichern"],
        ['[data-card-id="router"] p', "Ersetzen Sie den Anbieter-Router (entfernt den Fernzugriff) oder schalten Sie ihn in den strengen Bridge-Modus."],
        ['[data-card-id="passwords"] .pillar-tag', "Extern &bull; Konten"],
        ['[data-card-id="passwords"] h2', "2. Passwort-Manager & 2FA"],
        ['[data-card-id="passwords"] p', "Schluss mit doppelten Passwörtern. Richten Sie einen geprüften Tresor ein, schützen Sie Ihre Top-Konten mit 2FA und sichern Sie Notfall-Kopien."],
        ['[data-card-id="identity-defense"] .pillar-tag', "Extern &bull; Identität & Mobilfunk"],
        ['[data-card-id="identity-defense"] h2', "3. Kreditsperre & SIM-Swap-Schutz"],
        ['[data-card-id="identity-defense"] p', "Sperren Sie US-Kreditakten kostenlos, aktivieren Sie APC Experian Warnungen in Panama, schützen Sie Ihre Handynummer und prüfen Sie E-Mail-Weiterleitungen."],
        ['[data-card-id="scans"] .pillar-tag', "Checkup &bull; Laufende Sicherheit"],
        ['[data-card-id="scans"] h2', "4. Sicherheits-Scans & monatlicher Check"],
        ['[data-card-id="scans"] p', "Prüfen Sie Ihre E-Mail auf Datenlecks, kontrollieren Sie Ihr WLAN auf fremde Geräte und starten Sie kostenlose Malware-Scans."],
        ['[data-card-id="preparedness"] .pillar-tag', "Resilienz &bull; Offline-Vorsorge"],
        ['[data-card-id="preparedness"] h2', "5. Vorsorge für Cyber-Ausfälle"],
        ['[data-card-id="preparedness"] p', "Bleiben Sie ruhig, wenn Banken, Portale oder Versorger tagelang ausfallen — Zweitbank, Offline-Unterlagen, Hausvorrat und Betrugsschutz."],
        ["#videosHeading", "Lieber Videos ansehen? Vertrauenswürdige Kanäle"],
        ["#videoFeaturedPassword", `<div class="video-walkthrough-label">Empfohlenes Video &bull; Passwort-Sicherheit &amp; Datenlecks (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=SjgbEhu3Ppg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">3 Passwort-Manager in einem Monat gehackt. Ihren löschen?</span><span class="video-pill-meta">Cyber Alex &bull; 7 Min. &nearr;</span></span></a></div>`],
        [".video-card:nth-child(1) .video-badge", "Offiziell &bull; 1&ndash;2 Min. animiert"],
        [".video-card:nth-child(1) h3", "CISA &mdash; Secure Our World"],
        [".video-card:nth-child(1) p", "Kurze, ruhige Erklärvideos zu starken Passwörtern, 2-Faktor-Schutz, Phishing und Updates (Englisch mit Untertiteln) &mdash; ohne Werbung."],
        [".video-card:nth-child(1) .video-cta", "Auf YouTube ansehen &nearr;"],
        [".video-card:nth-child(2) .video-badge", "Für Senioren &bull; Gemeinnützig"],
        [".video-card:nth-child(2) h3", "Cyber-Seniors"],
        [".video-card:nth-child(2) p", "Geduldige Schritt-für-Schritt-Kurse speziell für Senioren zu Alltagsbetrug, Smartphone-Sicherheit und Passwörtern (Englisch mit Untertiteln)."],
        [".video-card:nth-child(2) .video-cta", "Auf YouTube ansehen &nearr;"],
        [".video-card:nth-child(3) .video-badge", "Klare Erklärungen &bull; Schritt für Schritt"],
        [".video-card:nth-child(3) h3", "All Things Secured"],
        [".video-card:nth-child(3) p", "Verständliche Video-Anleitungen zu Heim-WLAN, Bitwarden, 1Password und 2-Faktor-Anmeldung (Englisch mit Untertiteln)."],
        [".video-card:nth-child(3) .video-cta", "Auf YouTube ansehen &nearr;"],
        ["#videoPrivacyNote", "Datenschutz-Hinweis: Links öffnen YouTube in einem neuen Tab &mdash; wir betten hier keine Video-Player ein, damit diese Website 100% frei von Tracking-Cookies bleibt."]
      ]
    },

    calm: {
      docTitle: "Sie schaffen das! — Ruhiger Start & Beruhigung",
      html: [
        [".calm-hero .eyebrow", "Einmal tief durchatmen &bull; Kein Technikwissen nötig"],
        [".calm-hero h1", "Sie schaffen das!"],
        [".calm-hero .subtitle", "Cybersicherheit klingt meistens nur deshalb einschüchternd, weil die Technikwelt komplizierte Wörter für einfache Gewohnheiten benutzt. Sie müssen weder alles verstehen noch heute fertig werden — schon <strong>ein kleiner Schritt</strong> macht Sie sicherer als gestern."],
        [".diagram-card figcaption", "<strong>Ganz in Ruhe:</strong> Machen Sie sich eine Tasse Kaffee oder Tee, suchen Sie sich ein einzelnes Kästchen aus und gehen Sie in Ihrem eigenen Tempo vor."],
        [".section-title", 0, "3 beruhigende Wahrheiten vor dem Start"],
        [".truths-grid .truth-card:nth-child(1) h3", "Sie machen nichts „kaputt“"],
        [".truths-grid .truth-card:nth-child(1) p", "Wirkt ein Menü unübersichtlich, schließen Sie einfach den Tab, machen eine Pause oder starten den Router neu. Router-Einstellungen lassen sich immer zurücksetzen — sichern Sie lediglich Ihr Master-Passwort gut, bevor Sie Ihren Tresor schließen."],
        [".truths-grid .truth-card:nth-child(2) h3", "Ein einziger Schritt heute ist schon ein Gewinn"],
        [".truths-grid .truth-card:nth-child(2) p", "Ihr Fortschritt wird automatisch in diesem Browser gespeichert. Haken Sie heute ruhig nur ein Kästchen ab und machen Sie weiter, wann es Ihnen passt."],
        [".truths-grid .truth-card:nth-child(3) h3", "Kein Fachbegriff-Test"],
        [".truths-grid .truth-card:nth-child(3) p", "Jeder unbekannte Begriff hat eine einfache Erklärung zum Antippen — und einen Freund oder ein Familienmitglied um Hilfe zu bitten, ist immer eine gute Idee."],
        [".section-title", 1, "Etwas angespannt? Probieren Sie diese kurzen Techniken"],
        [".technique-list li:nth-child(1) h3", "Box-Atmung (4 &ndash; 4 &ndash; 4 &ndash; 4)"],
        [".technique-list li:nth-child(1) p", "Nutzen Sie den geführten Kreis oben — oder zählen Sie leise: 4 Sekunden ruhig einatmen, 4 sanft halten, 4 langsam ausatmen und 4 pausieren. Langsames Ausatmen signalisiert Ihrem Nervensystem Ruhe und Kontrolle."],
        [".technique-list li:nth-child(2) h3", "5-4-3-2-1 Erdungspause"],
        [".technique-list li:nth-child(2) p", "Schauen Sie kurz vom Bildschirm weg und benennen Sie <strong>5</strong> Dinge, die Sie sehen, <strong>4</strong>, die Sie spüren (Füße am Boden, Ihr Stuhl), <strong>3</strong> Geräusche, <strong>2</strong> Gerüche und <strong>1</strong> Sache, für die Sie heute dankbar sind."],
        [".technique-list li:nth-child(3) h3", "Einen „Nur 10 Minuten“-Timer stellen"],
        [".technique-list li:nth-child(3) p", "Sagen Sie sich: <em>„Ich mache heute genau 10 Minuten und höre dann auf.“</em> Ein klares Ende nimmt sofort den Druck — und 10 Minuten reichen meist schon für Schritt 1 eines Ratgebers."],
        [".technique-list li:nth-child(4) h3", "Schultern fallen lassen & Kiefer lockern"],
        [".technique-list li:nth-child(4) p", "Technik-Stress setzt sich unbemerkt in die Haltung. Atmen Sie einmal tief aus, lassen Sie die Schultern sinken, entspannen Sie den Kiefer und trinken Sie ein Glas Wasser."],
        [".technique-list li:nth-child(5) h3", "Bei einer Tasse Kaffee gemeinsam erledigen"],
        [".technique-list li:nth-child(5) p", "Klicken Sie bei jedem Ratgeber auf <strong>Drucken / Als PDF speichern</strong> und gehen Sie ihn entspannt mit Freunden oder Familie durch. Zu zweit fühlt sich Technik zehnmal leichter an."],
        [".section-title", 2, "Bereit für einen kleinen Schritt? Wählen Sie den leichtesten"],
        [".next-wins a:nth-child(1)", "1. Router absichern &rarr;"],
        [".next-wins a:nth-child(2)", "2. Passwort-Manager &rarr;"],
        [".next-wins a:nth-child(3)", "3. Schneller Datenleck-Check &rarr;"],
        [".next-wins a:nth-child(4)", "Zurück zur Plan-Übersicht"]
      ]
    },

    disclaimer: {
      docTitle: "Nutzungsbedingungen & Haftungsausschluss — Persönlicher Cybersicherheitsplan",
      html: [
        [".top-bar .eyebrow", "Rechtliches & Transparenz &bull; Stand: 16. Dezember 2026"],
        [".top-bar h1", "Nutzungsbedingungen & Haftungsausschluss"],
        [".top-bar .subtitle", "Klare, verständliche Hinweise dazu, wie dieser kostenlose Ratgeber funktioniert, was wir garantieren können und nicht können — und wie wir Ihre Privatsphäre schützen."],
        [".legal-summary", "<strong>Kurzfassung:</strong> Diese Website ist ein kostenloser, unabhängiger Informationsratgeber für Privatpersonen. Sie wird <strong>„wie besehen“</strong> ohne Gewährleistung bereitgestellt und ersetzt keine professionelle IT-, Rechts- oder Finanzberatung. Ihr gesamter Fortschritt bleibt privat in Ihrem Browser — nichts wird an einen Server gesendet."],
        [".legal-card:nth-child(1) h2", "1. Nur zu Bildungs- und Informationszwecken"],
        [".legal-card:nth-child(1) p", "Alle Checklisten, Diagramme, Router-Anleitungen und Werkzeug-Empfehlungen im <strong>Persönlichen Cybersicherheitsplan</strong> dienen ausschließlich der allgemeinen Information. Nichts auf dieser Website stellt professionelle IT-Sicherheitsberatung, technischen Support, Rechts-, Medizin-/Psychologieberatung (einschließlich Atemübungen) oder Finanzberatung dar. Bei Firmennetzen, hohen Risiken oder akutem Sicherheitsvorfall wenden Sie sich bitte an qualifizierte Fachleute."],
        [".legal-card:nth-child(2) h2", "2. Keine Gewährleistung & sich wandelnde Technik"],
        [".legal-card:nth-child(2) p", "Bedrohungen, Router-Menüs, Anbieter-Richtlinien, App-Preise und Marken ändern sich laufend. Obwohl wir unsere Empfehlungen sorgfältig prüfen, wird diese Website <strong>„WIE BESEHEN“ und „NACH VERFÜGBARKEIT“</strong> ohne jegliche Garantie bereitgestellt. Diese Schritte reduzieren alltägliche Risiken erheblich, doch <strong>kein Ratgeber und kein Tool kann 100% Schutz garantieren</strong>."],
        [".legal-card:nth-child(3) h2", "3. Ihre Verantwortung & Risikoübernahme"],
        [".legal-card:nth-child(3) p", "Sie allein tragen die Verantwortung für alle Änderungen, die Sie an Ihrem Heimnetzwerk, Router, Ihren Konten, Geräten oder Backups vornehmen. Insbesondere gilt:"],
        [".legal-card:nth-child(3) ul li:nth-child(1)", "<strong>Änderungen an Router & Anbieter-Geräten:</strong> Das Ändern von Admin-Passwörtern, Abschalten von WLAN oder Aktivieren des Bridge-Modus kann Ihr Internet kurzzeitig unterbrechen oder Hilfe Ihres Anbieters (Tigo, +Móvil u. a.) erfordern. Die gezeigten Ansichten sind Beispiel-Illustrationen; genaue Menüpunkte variieren je nach Modell und Firmware."],
        [".legal-card:nth-child(3) ul li:nth-child(2)", "<strong>Passwort-Manager & Backups:</strong> Der Verlust Ihres Master-Passworts, Secret Keys oder Ihrer lokalen Datei (z. B. einer KeePassXC-<code>.kdbx</code>-Datei) kann zum dauerhaften Verlust des Kontozugangs führen. Prüfen Sie Backups immer sorgfältig, bevor Sie alte Zugänge löschen."],
        [".legal-card:nth-child(3) ul li:nth-child(3)", "<strong>Offline-Vorsorge:</strong> Entscheidungen über Bankkonten, Vorräte und Bargeld im Haus sind rein persönlich und sollten zu Ihrem Haushalt, den örtlichen Gesetzen und Ihrer Sicherheitslage passen."],
        [".legal-card:nth-child(4) h2", "4. Unabhängige Empfehlungen & Marken Dritter"],
        [".legal-card:nth-child(4) p", "Alle genannten Produkt-, Dienst- und Anbieternamen (einschließlich Ubiquiti UniFi, Firewalla, Bitwarden, 1Password, Proton Pass, KeePassXC, Brother, Have I Been Pwned, Malwarebytes, ESET, VirusTotal, Fing, GRC ShieldsUP!, Tigo, +Móvil / Cable &amp; Wireless, Starlink, Arris, Technicolor, Sagemcom, Hitron, Huawei, ZTE und Sercomm) gehören ihren jeweiligen Eigentümern. Eine Nennung bedeutet keine Partnerschaft oder Empfehlung seitens der Hersteller. Wir erhalten <strong>keinerlei Affiliate-Provisionen oder Bezahlung</strong> und haften nicht für externe Websites."],
        [".legal-card:nth-child(5) h2", "5. Datenschutz & lokaler Browser-Speicher"],
        [".legal-card:nth-child(5) p", "Diese Website ist 100% statisch und läuft nur in Ihrem Browser. Wir verwenden <strong>keine</strong> Benutzerkonten, keine Tracking-Cookies, keine Analyse-Tools und keine Server-Datenbanken — wir sammeln und verkaufen keine Daten. Ihre Häkchen, Notizen, Quiz-Antworten und Sicherheitsstufe werden ausschließlich lokal in Ihrem Browser (<code>localStorage</code>) gespeichert. Sie können alles jederzeit über <strong>Zurücksetzen</strong> oder die Browser-Einstellungen löschen. <em>Tragen Sie niemals echte Passwörter oder sensible Nummern in die Notizfelder ein.</em>"],
        [".legal-card:nth-child(6) h2", "6. Haftungsbeschränkung"],
        [".legal-card:nth-child(6) p", "Soweit gesetzlich zulässig, haften die Ersteller und Mitwirkenden des Persönlichen Cybersicherheitsplans nicht für direkte, indirekte, zufällige oder Folgeschäden — einschließlich Datenverlust, Kontosperrungen, Internetausfällen oder finanziellen Verlusten — aus der Nutzung dieser Website oder externer Links."],
        [".legal-card:nth-child(7) h2", "7. Zustimmung & Aktualisierungen"],
        [".legal-card:nth-child(7) p", "Mit der Nutzung dieser Website bestätigen Sie, dass Sie diese Nutzungsbedingungen und den Haftungsausschluss gelesen und akzeptiert haben. Wir können Inhalte und Hinweise bei Bedarf aktualisieren; das Datum oben zeigt den letzten Stand."],
        [".page-pager a:nth-child(1)", "&larr; Zurück zur Plan-Übersicht"],
        [".page-pager a:nth-child(2)", "Weiter zu Router absichern &rarr;"]
      ]
    },

    "identity-defense": {
      docTitle: "Leitfaden 3 — Kreditsperre & SIM-Swap-Schutz",
      html: [
        [".top-bar .eyebrow", "Persönlicher Cybersicherheitsplan &bull; Extern (Identität & Mobilfunk)"],
        [".top-bar h1", "Leitfaden 3: Kreditsperre & SIM-Swap-Schutz"],
        [".top-bar .subtitle", "Verhindern Sie, dass Betrüger Kredite auf Ihren Namen abschließen oder Ihre Handynummer übernehmen, um Bank-SMS abzufangen."],
        [".section-title", 0, "1. Die Gefahr (Warum das wichtig ist)"],
        [".risk-card.high .badge", "Hohes Risiko"],
        [".risk-card.high h2", "Ungeschützte Kreditakte & ungesicherte Handynummer"],
        [".risk-card.high p", `Mit gestohlenen persönlichen Daten können Kriminelle neue Karten oder Kredite in Ihrem Namen beantragen &mdash; oder Ihren Mobilfunkanbieter austricksen, um Ihre Nummer auf deren SIM-Karte zu übertragen (<span class="jargon-tip" data-term="simswap">SIM-Swapping</span>) und Bank-Codes abzufangen.`],
        [".risk-card.low .badge", "Sehr geringes Risiko"],
        [".risk-card.low h2", "Gesperrte Kreditakte + geschützte Handynummer"],
        [".risk-card.low p", `Eine kostenlose <span class="jargon-tip" data-term="creditfreeze">Kreditsperre</span> stoppt betrügerische Kredite sofort (ohne Ihre bestehenden Karten zu beeinträchtigen), während Anbieter-PIN und App-2FA SIM-Diebstahl wirkungslos machen.`],
        [".scenario-box", "<strong>Beruhigender Fakt:</strong> Eine Kreditsperre sperrt <strong>nicht</strong> Ihre vorhandenen Karten, verschlechtert <strong>nicht</strong> Ihren Score und lässt sich bei einem echten Kreditantrag in 2 Minuten vorübergehend aufheben."],
        [".section-title", 1, "2. Ihr Schutz in 4 Schritten"],
        [".steps > li:nth-child(1) .step-title", "Schritt 1: Kredit sperren (USA) & APC-Warnungen aktivieren (Panama)"],
        [".steps > li:nth-child(1) .step-desc", `<strong>Falls Sie eine US-Kredithistorie haben:</strong> Richten Sie eine <strong>100% kostenlose</strong> Sperre bei allen 3 Auskunfteien ein (bezahlte Abos ignorieren): <a href="https://www.equifax.com/personal/credit-report-services/credit-freeze/" target="_blank" rel="noopener noreferrer">Equifax</a> (1-888-298-0045), <a href="https://www.experian.com/freeze/center.html" target="_blank" rel="noopener noreferrer">Experian</a> (1-888-397-3742) und <a href="https://www.transunion.com/credit-freeze" target="_blank" rel="noopener noreferrer">TransUnion</a> (1-800-916-8800).<br /><strong>In Panama:</strong> Besuchen Sie <a href="https://apcexperian.com" target="_blank" rel="noopener noreferrer">apcexperian.com</a> (oder die offizielle <strong>APC Experian</strong>-App, Tel. +507 261-8161), prüfen Sie Ihre Historie und schalten Sie <strong>APC Alertas</strong> ein, um sofort per E-Mail gewarnt zu werden, falls jemand Ihre Akte abfragt oder einen neuen Vertrag eröffnet.`],
        ["#videoCreditFreeze", `<div class="video-walkthrough-label">Lieber als Video ansehen? Kurzanleitung für US-Kreditsperren (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=FA6pXv_fgEU" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Kredit kostenlos bei allen 3 Auskunfteien sperren</span><span class="video-pill-meta">Financial Tutor &bull; 3 Min. &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(2) .step-title", "Schritt 2: Handynummer mit Portierungs- & SIM-PIN schützen"],
        [".steps > li:nth-child(2) .step-desc", `Verhindern Sie, dass Ihre Nummer auf ein fremdes Handy übertragen wird: <strong>In Panama (Tigo / +Móvil):</strong> Kontaktieren Sie den Support oder eine Filiale, um eine Sicherheits-PIN / SIM-Wechselsperre auf Ihrem Konto zu hinterlegen, und aktivieren Sie eine <strong>SIM-PIN</strong> in den Handy-Einstellungen, damit ein gestohlener Chip in keinem anderen Handy funktioniert. <strong>US-Anbieter:</strong> Aktivieren Sie <em>Number Lock</em> (Verizon), <em>Transfer Passcode</em> (AT&amp;T) oder <em>Block SIM Changes</em> (T-Mobile) &mdash; oder öffnen Sie unsere <a href="boost_mobile_number_lock_guide.html">Boost Mobile Anleitung für Rufnummernsperre &amp; SIM-PIN &rarr;</a>.`],
        ["#videoSimSwap", `<div class="video-walkthrough-label">Wie SIM-Swapping funktioniert und wie Sie es stoppen (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=3YEvMPe-h98" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">So schützen Sie sich vor SIM-Swapping</span><span class="video-pill-meta">NBCLA News &bull; 4 Min. &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(3) .step-title", "Schritt 3: Prüfen, dass Ihre 3 wichtigsten Konten nicht mehr von SMS abhängen"],
        [".steps > li:nth-child(3) .step-desc", `Falls Sie in <a href="passwords.html#step-3">Leitfaden 2</a> bereits eine Authenticator-App oder einen Passkey eingerichtet haben, prüfen Sie, ob SMS-Fallback abgeschaltet werden kann; andernfalls stellen Sie <strong>Haupt-E-Mail</strong>, <strong>Bank</strong> und <strong>Apple-/Google-Konto</strong> von SMS auf eine <strong>Authenticator-App</strong> (wie Apple Passwörter, Google Authenticator, Ente Auth oder Aegis) oder einen <strong>Passkey</strong> um.<span data-max-level="intermediate"> <button type="button" class="level-upgrade-inline adv" data-select-level="advanced">Hardware-Schlüssel ansehen? (Experte)</button></span><span data-min-level="advanced"> <strong>Experten-Option:</strong> Nutzen Sie zwei physische Sicherheitsschlüssel (z. B. <em>YubiKey</em> &mdash; einen für den Alltag, einen als Reserve im Tresor) &mdash; siehe unsere <a href="yubikey-walkthrough.html">YubiKey-Schritt-für-Schritt-Anleitung (Google, Yahoo &amp; Microsoft) &rarr;</a></span>`],
        [".steps > li:nth-child(4) .step-title", "Schritt 4: E-Mail-Weiterleitungen & Wiederherstellung prüfen"],
        [".steps > li:nth-child(4) .step-desc", `Öffnen Sie einmal im Jahr die Sicherheitseinstellungen Ihrer Haupt-E-Mail und prüfen Sie 3 Punkte: (1) keine fremden <strong>automatischen Weiterleitungen</strong>, (2) Ihre <strong>Wiederherstellungs-E-Mail und -Telefonnummer</strong> gehören noch Ihnen, und (3) melden Sie <strong>alte oder unbekannte Geräte</strong> ab.<span data-max-level="basic"> <button type="button" class="level-upgrade-inline" data-select-level="intermediate">Auch verbundene Apps prüfen (Fortgeschritten)</button></span><span data-min-level="intermediate"> Entziehen Sie zudem alten Apps unter „Mit Google / Apple anmelden“ den Zugriff, wenn Sie sie nicht mehr nutzen.</span>`],
        ["#emailForwardingGuide summary", `So prüfen Sie automatische Weiterleitungen & versteckte Regeln (Gmail, Outlook, Yahoo, iCloud) <span class="chevron" aria-hidden="true">&#9656;</span>`],
        ["#emailForwardingGuide .provider-grid", `<div class="provider-card"><h4>Gmail (Webbrowser)</h4><ol><li>Klicken Sie oben rechts auf das <strong>Zahnrad (Einstellungen)</strong> &rarr; <strong>Alle Einstellungen aufrufen</strong>.</li><li>Öffnen Sie <strong>Weiterleitung und POP/IMAP</strong> &rarr; wählen Sie <strong>Weiterleitung deaktivieren</strong> (fremde Adressen löschen) &rarr; <strong>Änderungen speichern</strong>.</li><li>Prüfen Sie auch <strong>Filter und blockierte Adressen</strong> und löschen Sie jeden Filter mit <em>„Weiterleiten an...“</em></li></ol></div><div class="provider-card"><h4>Outlook / Hotmail (Web)</h4><ol><li>Klicken Sie oben rechts auf das <strong>Zahnrad (Einstellungen)</strong>.</li><li>Gehen Sie zu <strong>E-Mail</strong> &rarr; <strong>Weiterleitung</strong> &rarr; deaktivieren, fremde Adressen löschen und <strong>Speichern</strong>.</li><li>Gehen Sie zu <strong>E-Mail</strong> &rarr; <strong>Regeln</strong> und löschen Sie alle verdächtigen Weiterleitungs- oder Verschiebe-Regeln.</li></ol></div><div class="provider-card"><h4>Yahoo Mail (Web)</h4><ol><li>Klicken Sie auf das <strong>Zahnrad (Einstellungen)</strong> &rarr; <strong>Weitere Einstellungen</strong>.</li><li>Öffnen Sie <strong>Postfächer</strong> &rarr; Konto wählen &rarr; <strong>Weiterleitung</strong> entfernen &amp; ausschalten.</li><li>Öffnen Sie <strong>Filter</strong> und löschen Sie unbekannte Weiterleitungs- oder Sortierregeln.</li></ol></div><div class="provider-card"><h4>Apple iCloud Mail (icloud.com/mail)</h4><ol><li>Melden Sie sich unter <strong>icloud.com/mail</strong> an und klicken Sie auf das <strong>Zahnrad</strong> &rarr; <strong>Einstellungen</strong>.</li><li>Wählen Sie <strong>E-Mail-Weiterleitung</strong> &rarr; entfernen Sie das Häkchen bei <strong>„E-Mails weiterleiten an“</strong> &rarr; <strong>Fertig</strong>.</li><li>Öffnen Sie <strong>Regeln</strong> und löschen Sie jede Regel, die Sie nicht kennen.</li></ol></div>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Schritte</span><span class="rollback-heading">Sperre aufheben, SIM-PIN entfernen oder E-Mail-Regeln wiederherstellen?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>US-Kreditsperre vorübergehend pausieren oder aufheben:</strong> Melden Sie sich jederzeit bei Equifax, Experian oder TransUnion an &mdash; ein zeitweises Öffnen oder dauerhaftes Aufheben ist <strong>100% kostenlos</strong> und dauert meist unter 5 Minuten.</li><li><strong>APC Experian Warnungen (Panama) abschalten:</strong> Melden Sie sich unter <code>apcexperian.com</code> (oder in der APC-App) an, um E-Mail-Benachrichtigungen jederzeit zu deaktivieren oder zu kündigen.</li><li><strong>Anbieter-Portierungssperre / SIM-PIN entfernen:</strong> Schalten Sie <strong>Number Lock / Transfer PIN</strong> in der Anbieter-App (oder mit Ausweis beim Tigo-/+Móvil-Support) vorübergehend aus, wenn Sie den Anbieter wechseln. Die Handy-<strong>SIM-PIN</strong> schalten Sie in den Mobilfunk-Einstellungen wieder aus <em>(Achtung: Nach 3 Fehlversuchen wird der PUK-Code Ihres Anbieters verlangt)</em>.</li><li><strong>Gelöschte E-Mail-Regel wiederherstellen:</strong> Falls Sie versehentlich einen eigenen Filter entfernt haben, legen Sie ihn unter <strong>Einstellungen &rarr; Filter / Regeln</strong> einfach neu an.</li><li><strong>Umstellung weg von SMS rückgängig machen:</strong> Lassen Sie Fenster A offen, während Sie die neue Authenticator-App oder den Sicherheitsschlüssel testen; klappt es nicht, entfernen Sie die neue Methode wieder, bevor Sie SMS deaktivieren.</li></ul>`],
        [".section-title", 2, "3. Kurz-Check & Meine Notizen"],
        [".bottom-grid .box:nth-child(1) h3", "Woran Sie merken, dass es geklappt hat"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-child(1) span", "Meine US-Kreditakten sind gesperrt (und/oder meine Panama APC Experian Warnungen sind aktiv)."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-child(2) span", "Mein Mobilfunkanbieter hat eine Sicherheits-PIN / SIM-Wechselsperre aktiviert."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-child(3) span", "Meine Haupt-E-Mail hat keine fremden Weiterleitungen und nutzt App-2FA."],
        [".bottom-grid .box:nth-child(2) h3", "Meine Identitätsschutz-Notizen"],
        ['label[for="id_credit"]', "Gesperrte Auskunfteien / Aktive Warnungen"],
        ['label[for="id_carrier"]', "Bestätigte Sperre beim Mobilfunkanbieter"],
        ['label[for="id_date"]', "Erledigt am"],
        [".bottom-grid .box:nth-child(2) .tip", "Tipp: Speichern Sie Auskunftei-Logins und PINs in Ihrem Passwort-Manager — schreiben Sie hier niemals echte PINs hinein."],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Passwort-Manager"],
        [".page-pager a:nth-child(2)", "Weiter: Sicherheits-Scans &rarr;"]
      ],
      placeholders: [
        ["#id_credit", "z. B. APC Experian + Equifax, Experian, TransUnion"],
        ["#id_carrier", "z. B. Tigo / +Móvil Konto-Sicherheits-PIN"],
        ["#id_date", "TT.MM.JJJJ"]
      ]
    },

    hacked: {
      docTitle: "Notfall: Ich glaube, ich wurde gehackt! — Persönlicher Cybersicherheitsplan",
      html: [
        [".top-bar .eyebrow", "Notfall &bull; Einmal ruhig durchatmen"],
        [".top-bar h1", "Ich glaube, ich wurde gehackt!"],
        [".top-bar .subtitle", "Keine Panik — ruhiges Handeln in der richtigen Reihenfolge stoppt fast jeden Schaden. Gehen Sie diese <strong>5 Schritte genau der Reihe nach</strong> durch."],
        [".emergency-banner", "<strong>Erste 10 Sekunden:</strong> Wenn ein lautes Fenster auf Ihrem Bildschirm meldet <em>„Virus erkannt — Rufen Sie Microsoft / Apple an!“</em>, rufen Sie <strong>NICHT</strong> dort an und lassen Sie niemanden per Fernzugriff auf Ihren Computer. Schließen Sie einfach den Browser oder starten Sie neu — Sie wurden nicht gehackt, es ist nur eine falsche Anzeige."],
        ["#videoFakePopup", `<div class="video-walkthrough-label">Falsche „Virus-Alarm!“-Meldung gesehen? Kurze offizielle Warnvideos (Englisch &bull; Untertitel verfügbar)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=wuj5tvnbJwg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Tech-Support-Betrug vermeiden</span><span class="video-pill-meta">FTC Offiziell &bull; 3 Min. &nearr;</span></span></a><a class="video-pill" href="https://www.youtube.com/watch?v=NeHl-A2SPUU" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Tech-Support-Betrug einfach erklärt</span><span class="video-pill-meta">Cyber-Seniors &bull; 8 Min. &nearr;</span></span></a></div>`],
        [".section-title", 0, "Ihre 5-Schritte-Notfallliste (Der Reihe nach)"],
        [".steps > li:nth-child(1) .step-title", "Schritt 1: Verdächtiges Gerät trennen & sauberes Gerät nutzen"],
        [".steps > li:nth-child(1) .step-desc", "Wenn Sie eine verdächtige Datei geöffnet, Fremde auf Ihren Bildschirm gelassen haben oder der Computer sich seltsam verhält, schalten Sie dort sofort das <strong>WLAN aus</strong> (oder ziehen das Netzwerkkabel). Führen Sie die Schritte 2 bis 4 von einem <strong>anderen, sauberen Gerät</strong> aus (z. B. Ihrem Handy oder einem Familien-Tablet), damit niemand Ihre neuen Passwörter mitlesen kann."],
        [".steps > li:nth-child(2) .step-title", "Schritt 2: Zuerst Ihr Geld schützen (Nummer auf der Bankkarte anrufen)"],
        [".steps > li:nth-child(2) .step-desc", "Falls Bankkonto, Kredit-/Debitkarte, Yappy oder Zelle betroffen sein könnten, <strong>rufen Sie sofort die offizielle Nummer auf der Rückseite Ihrer physischen Karte an</strong>. Lassen Sie betroffene Karten sperren, offene Überweisungen prüfen und alle Online-Banking-Sitzungen abmelden. <em>(Vertrauen Sie niemals Telefonnummern aus SMS oder E-Mails.)</em> <strong>Warum schnelles Anrufen zählt:</strong> In den USA schützt eine Meldung innerhalb von <strong>2 Werktagen</strong> Ihren Schutz nach Regulation E; in Kanada verlangt die Online-Sicherheitsgarantie der Bank eine sofortige Meldung."],
        [".steps > li:nth-child(3) .step-title", "Schritt 3: Zuerst Haupt-E-Mail und betroffene Passwörter ändern"],
        [".steps > li:nth-child(3) .step-desc", `Ändern Sie auf dem sauberen Gerät zuerst das Passwort Ihrer <strong>Haupt-E-Mail</strong> (sie steuert fast alle Passwort-Resets), danach das betroffene Konto UND <strong>alle anderen Websites, auf denen Sie dasselbe Passwort genutzt haben</strong>. Aktivieren Sie die <span class="jargon-tip" data-term="2fa">2-Faktor-Bestätigung (2FA)</span> und klicken Sie auf <strong>„Auf allen anderen Geräten abmelden“</strong>.`],
        [".steps > li:nth-child(4) .step-title", "Schritt 4: Versteckte Hintertüren in E-Mail & Handy entfernen"],
        [".steps > li:nth-child(4) .step-desc", `Angreifer hinterlassen oft unauffällige Hintertüren. Prüfen Sie Ihre E-Mail-Einstellungen und löschen Sie fremde <strong>automatische Weiterleitungen</strong>, unbekannte Filter oder fremde <strong>Wiederherstellungs-Adressen/-Nummern</strong>. Zeigt Ihr Handy plötzlich <em>„Kein Netz / Nur SOS“</em>, rufen Sie sofort Ihren Mobilfunkanbieter an, um einen möglichen <span class="jargon-tip" data-term="simswap">SIM-Swap</span> zu prüfen.`],
        ["#emailForwardingGuide summary", `Wo Sie automatische Weiterleitungen & versteckte Regeln finden (Gmail, Outlook, Yahoo, iCloud) <span class="chevron" aria-hidden="true">&#9656;</span>`],
        ["#emailForwardingGuide .provider-grid", `<div class="provider-card"><h4>Gmail (Webbrowser)</h4><ol><li>Klicken Sie auf das <strong>Zahnrad (Einstellungen)</strong> &rarr; <strong>Alle Einstellungen aufrufen</strong>.</li><li>Öffnen Sie <strong>Weiterleitung und POP/IMAP</strong> &rarr; <strong>Weiterleitung deaktivieren</strong> (fremde Adressen löschen) &rarr; <strong>Änderungen speichern</strong>.</li><li>Prüfen Sie <strong>Filter und blockierte Adressen</strong> und löschen Sie jeden Filter mit <em>„Weiterleiten an...“</em></li></ol></div><div class="provider-card"><h4>Outlook / Hotmail (Web)</h4><ol><li>Klicken Sie oben rechts auf das <strong>Zahnrad (Einstellungen)</strong>.</li><li>Gehen Sie zu <strong>E-Mail</strong> &rarr; <strong>Weiterleitung</strong> &rarr; ausschalten, fremde Adressen entfernen und <strong>Speichern</strong>.</li><li>Gehen Sie zu <strong>E-Mail</strong> &rarr; <strong>Regeln</strong> und löschen Sie verdächtige Weiterleitungs- oder Verschiebe-Regeln.</li></ol></div><div class="provider-card"><h4>Yahoo Mail (Web)</h4><ol><li>Klicken Sie auf das <strong>Zahnrad (Einstellungen)</strong> &rarr; <strong>Weitere Einstellungen</strong>.</li><li>Öffnen Sie <strong>Postfächer</strong> &rarr; Konto wählen &rarr; <strong>Weiterleitung</strong> löschen &amp; ausschalten.</li><li>Öffnen Sie <strong>Filter</strong> und löschen Sie verdächtige Regeln.</li></ol></div><div class="provider-card"><h4>Apple iCloud Mail (icloud.com/mail)</h4><ol><li>Melden Sie sich unter <strong>icloud.com/mail</strong> an &rarr; <strong>Zahnrad</strong> &rarr; <strong>Einstellungen</strong>.</li><li>Öffnen Sie <strong>E-Mail-Weiterleitung</strong> &rarr; Häkchen bei <strong>„E-Mails weiterleiten an“</strong> entfernen &rarr; <strong>Fertig</strong>.</li><li>Öffnen Sie <strong>Regeln</strong> und löschen Sie unbekannte Regeln.</li></ol></div>`],
        [".steps > li:nth-child(5) .step-title", "Schritt 5: Gerät scannen, Kredit schützen & Familie kurz warnen"],
        [".steps > li:nth-child(5) .step-desc", `Bevor ein verdächtiger Computer wieder online geht, führen Sie einen vollständigen Scan mit <strong>Windows-Sicherheit (Defender)</strong> plus <strong>Malwarebytes Free</strong> aus (oder lassen Sie das System von einer Vertrauensperson neu aufsetzen, falls Fremde Fernzugriff hatten). Sperren Sie US-Kredite / prüfen Sie <strong>APC Experian</strong> (<a href="identity-defense.html">Leitfaden 3</a>) und warnen Sie enge Familie kurz, falls E-Mail, Facebook oder WhatsApp betroffen waren, damit niemand auf gefälschte Geldbitten hereinfällt.`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Fehlalarm oder Rückgängig</span><span class="rollback-heading">Fehlalarm oder Fehler gemacht? Was sich rückgängig machen lässt</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Computer nach einem Fehlalarm wieder verbinden (Schritt 1):</strong> Wenn Sie das WLAN ausgeschaltet haben und sich herausstellt, dass es nur eine falsche Browser-Meldung war (und Ihre Scans sauber sind), schalten Sie das WLAN einfach wieder ein &mdash; es entstand kein Schaden.</li><li><strong>Karte entsperren vs. dauerhafte Sperrung (Schritt 2):</strong> Eine <strong>vorübergehende Kartensperre</strong> in der Banking-App lässt sich sofort wieder aufheben. Das dauerhafte <strong>Sperren &amp; Neuausstellen</strong> einer Karte ist hingegen endgültig (die Bank sendet einfach eine neue Karte).</li><li><strong>„Auf allen Geräten abmelden“ rückgängig machen (Schritt 3):</strong> Völlig harmlos &mdash; melden Sie sich auf Ihren eigenen Geräten einfach wieder mit dem neuen Passwort an.</li><li><strong>Vor dem Löschen von Nachrichten kurz innehalten (Schritt 4):</strong> Das Löschen verdächtiger SMS, E-Mails oder Bankwarnungen ist meist <strong>unumkehrbar</strong> &mdash; machen Sie zuerst Screenshots für Bank oder Polizei und prüfen Sie Weiterleitungsregeln vor dem Löschen.</li><li><strong>Vorsorgliche Scans oder Sperren zurücknehmen (Schritt 5):</strong> Wurde eine harmlose Datei in Quarantäne verschoben, öffnen Sie <strong>Schutzverlauf / Quarantäne</strong> und klicken auf <strong>Wiederherstellen</strong>; eine vorsorgliche Kreditsperre lässt sich jederzeit <strong>100% kostenlos</strong> wieder öffnen (siehe <a href="scans.html">Leitfaden 4</a> und <a href="identity-defense.html">Leitfaden 3</a>).</li></ul>`],
        [".section-title", 1, "Vorfalls-Protokoll (Hilfreich für das Gespräch mit der Bank)"],
        [".bottom-grid .box:nth-child(1) h3", "Was passiert ist und wann"],
        ['label[for="hk_what"]', "Betroffenes Konto / Karte / Gerät"],
        ['label[for="hk_when"]', "Ungefähres Datum & Uhrzeit"],
        [".bottom-grid .box:nth-child(2) h3", "Fall- oder Referenznummern der Bank / Hotline"],
        ['label[for="hk_case"]', "Fall- oder Referenznummer"],
        [".bottom-grid .box:nth-child(2) .tip", "Tipp: Machen Sie Screenshots von verdächtigen Nachrichten, E-Mails oder fremden Abbuchungen, bevor Sie etwas löschen."],
        [".page-pager a:nth-child(1)", "&larr; 1 Minute ruhig durchatmen?"],
        [".page-pager a:nth-child(2)", "Weiter zu Kreditsperre & SIM-Schutz &rarr;"]
      ],
      placeholders: [
        ["#hk_what", "z. B. Gmail, Karte mit Endziffern 1234, Laptop"],
        ["#hk_when", "z. B. 16. Dez. gegen 14:30 Uhr"],
        ["#hk_case", "z. B. Fall #98421 (Gespräch mit Maria)"]
      ]
    },

    "boost-mobile": {
      docTitle: "Boost Mobile: Handynummer & SIM-PIN sperren — Persönlicher Cybersicherheitsplan",
      html: [
        [".top-bar .eyebrow", "Persönlicher Cybersicherheitsplan &bull; Leitfaden 3 &bull; Anbieter-Anleitung"],
        [".top-bar h1", "Boost Mobile: Handynummer & SIM-PIN sperren"],
        [".top-bar .subtitle", "Wie Portierungsschutz, Konto-Sicherheits-PIN und Handy-SIM-PIN bei Boost Mobile zusammenwirken, um SIM-Swapping zu stoppen &mdash; einfach erklärt."],
        [".boost-pill", "Boost Mobile Sicherheit einfach erklärt"],
        [".boost-hero h2", "3 getrennte Schlösser schützen Ihre Nummer bei <span>Boost Mobile</span>"],
        [".boost-hero p", "Anders als Anbieter mit einem eigenen &bdquo;Number Lock&ldquo;-Schalter in der App kombiniert Boost Mobile einen <strong>eingebauten Portierungsschutz</strong>, Ihre <strong>4-stellige Konto-Sicherheits-PIN</strong> und eine optionale <strong>SIM-PIN</strong> direkt auf dem Handy."],
        [".boost-quick-links a:nth-child(1)", "Die 3 Schutzebenen &darr;"],
        [".boost-quick-links a:nth-child(2)", "PINs vergleichen"],
        [".boost-quick-links a:nth-child(3)", "Checkliste"],
        [".boost-quick-links a:nth-child(4)", "Rückgängig & PUK"],
        [".boost-mini-card:nth-child(1) .boost-badge", "Standardmäßig aktiv"],
        [".boost-mini-card:nth-child(1) h3", "1. Portierungsschutz"],
        [".boost-mini-card:nth-child(1) p", "Boost schützt Rufnummern-Portierungen standardmäßig &mdash; es gibt keinen App-Schalter. Ein Anbieterwechsel erfordert einen Anruf beim Support für eine zeitlich begrenzte Portierungs-PIN."],
        [".boost-mini-card:nth-child(2) .boost-badge", "In der Boost-App"],
        [".boost-mini-card:nth-child(2) h3", "2. Konto-Sicherheits-PIN"],
        [".boost-mini-card:nth-child(2) p", `Eine starke 4-stellige PIN verhindert, dass Betrüger sich am Telefon als Sie ausgeben, um einen <span class="jargon-tip" data-term="simswap">SIM-Swap</span> oder eine Portierungs-PIN zu beantragen.`],
        [".boost-mini-card:nth-child(3) .boost-badge", "Auf Ihrem Handy"],
        [".boost-mini-card:nth-child(3) h3", "3. Geräte-SIM-PIN"],
        [".boost-mini-card:nth-child(3) p", "Sperrt Ihre physische SIM oder eSIM, sodass ein Dieb Ihren Chip weder in einem anderen Handy nutzen &mdash; noch nach einem Neustart SMS empfangen &mdash; kann."],
        ["#boost-layers", "1. So funktionieren die 3 Schutzebenen bei Boost Mobile"],
        ["#copyBoostPhoneBtn", "Nummer kopieren"],
        ["#boost-compare", "2. Kurzübersicht: Verwechseln Sie diese 4 Begriffe nicht"],
        ["#boost-checklist", "3. Ihre Boost-Mobile-Sicherheits-Checkliste"],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Schritte &amp; PUK</span><span class="rollback-heading">SIM-PIN entfernen, nach Sperre entsperren oder Anbieter wechseln?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Nummer zum Anbieterwechsel entsperren &amp; mitnehmen:</strong> Rufen Sie den Boost-Support unter <strong>(833) 502-6678</strong> (oder <strong>611</strong>) an, bestätigen Sie Ihre Identität mit der Konto-Sicherheits-PIN und fordern Sie Ihre <strong>Kontonummer</strong> (meist 12-stellig; ältere Konten teils 9-stellig), eine <strong>zeitlich begrenzte Portierungs-PIN</strong> sowie die Freigabe eventueller Sperren an. Die Frist ist kurz (oft <strong>24 Stunden bis 7 Tage</strong> &mdash; beim Support nachfragen). <em>Unumkehrbare Warnung:</em> <strong>Kündigen Sie Ihren Boost-Tarif NICHT selbst</strong>, bevor die Portierung abgeschlossen ist; sonst geht Ihre Nummer dauerhaft verloren.</li><li><strong>Geräte-SIM-PIN wieder ausschalten:</strong> Gehen Sie zu <strong>Einstellungen &rarr; Mobilfunk &rarr; SIM-PIN</strong> (iPhone), <strong>Einstellungen &rarr; Sicherheit &amp; Datenschutz &rarr; Weitere Sicherheit &rarr; SIM-Sperre</strong> (Pixel) oder <strong>Einstellungen &rarr; Sicherheit &amp; Datenschutz &rarr; Weitere Sicherheitseinstellungen &rarr; SIM-Kartensperre einrichten</strong> (Samsung), schalten Sie sie aus und geben Sie Ihre aktuelle SIM-PIN ein.</li><li><strong>Gesperrt nach 3 falschen SIM-PIN-Versuchen (PUK-Hilfe):</strong> Geben Sie den <strong>8-stelligen PUK-Code</strong> von Ihrer ursprünglichen SIM-Verpackung ein oder rufen Sie Boost unter <strong>(833) 502-6678</strong> von einem anderen Telefon an (oder Chat unter <strong>boostmobile.com/support</strong>). <em>Unumkehrbare Warnung:</em> <strong>10 falsche PUK-Eingaben machen die SIM dauerhaft unbrauchbar</strong> &mdash; raten Sie den PUK niemals.</li><li><strong>Konto-Sicherheits-PIN ändern oder zurücksetzen:</strong> Jederzeit anpassbar unter <strong>Settings &rarr; Security &rarr; Change PIN</strong> in der Boost-Mobile-App oder auf <strong>boostmobile.com</strong>, oder telefonisch unter <strong>(833) 502-6678</strong>.</li></ul>`],
        [".boost-tip-banner h3", "Beste zusätzliche Absicherung: Weg von SMS-Codes"],
        [".boost-tip-banner p", "Anbieter-Sperren senken das Risiko stark, aber der beste Schutz gegen SIM-Swapping ist der Wechsel Ihrer wichtigsten Konten (E-Mail, Bank, Passwort-Manager) von SMS-Codes zu einer <strong>Authenticator-App</strong> oder einem <strong>physischen Sicherheitsschlüssel</strong>."],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Kreditsperre & SIM-Schutz"],
        [".page-pager a:nth-child(2)", "Weiter: Weg von SMS-Codes &rarr;"]
      ]
    },

    "dns-hijacking": {
      docTitle: 'Warum "amazon.com" nicht existiert — DNS-Hijacking erklärt (1-Seiten-Grafik)',
      html: [
        [".top-bar .eyebrow", "1-Seiten-Infografik &bull; DNS-Sicherheit einfach erklärt"],
        [".top-bar h1", "Warum &bdquo;amazon.com&ldquo; eigentlich gar nicht existiert"],
        [".top-bar .subtitle", "Wie Domainnamen nur als Nachschlageschlüssel für IP-Adressen dienen, wie ein ISP-Hack DNS-Hijacking ermöglicht und 4 ruhige Schutzmaßnahmen."],
        ["#dnsBannerTitle", "Warum <code>amazon.com</code> gar nicht wirklich existiert"],
        ["#dnsBannerSub", "Domainnamen sind Nachschlageschlüssel &mdash; wie ein ISP-Hack DNS-Hijacking ermöglicht &amp; wie Sie sich schützen"],
        ["#dnsBadgePill", `<span class="big">1-Seiten-Grafik</span><span class="small">DNS-Sicherheit &bull; Klar erklärt</span>`],
        ["#dnsTruthStrip", `<strong>Die versteckte Wahrheit des Internets:</strong> Im Netzwerk gibt es keinen Ort namens <span class="dns-mono">amazon.com</span>. Computer sprechen nur mit numerischen <strong>IP-Adressen</strong> (z.&nbsp;B. <span class="dns-mono">54.239.28.85</span>). Ein Webseiten-Name ist nur ein <strong>Nachschlageschlüssel</strong> &mdash; wie ein Kontaktname im Handy &mdash; für einen <strong>DNS-Übersetzer</strong>. <strong>Wer den Übersetzer kontrolliert, bestimmt, wo Ihr Browser landet.</strong>`],
        ["#dnsSafeTitle", `<span class="dns-tag">Teil 1 &bull; Normal</span><span>Wie eine normale Abfrage funktioniert (Vertrauenswürdiger Übersetzer)</span>`],
        ["#dnsSafeSub", "Ihr Name wird in die echte IP-Adresse übersetzt"],
        ["#dnsSvgSafeWrap", `<svg class="dns-svg" viewBox="0 0 700 96" role="img" aria-label="Grafik einer normalen DNS-Abfrage: Sie tippen amazon.com ein, der DNS-Übersetzer liefert die echte IP 54.239.28.85 und der Browser verbindet sich sicher mit Amazon."><defs><marker id="arrowGreenDe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#15803d"/></marker></defs><rect x="4" y="6" width="146" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="4" y="6" width="146" height="22" rx="8" fill="#dcfce7"/><rect x="4" y="20" width="146" height="8" fill="#dcfce7"/><text x="77" y="21" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">1. SCHLÜSSEL TIPPEN</text><rect x="18" y="37" width="118" height="21" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/><text x="77" y="51" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#0f172a">amazon.com</text><text x="77" y="74" text-anchor="middle" font-size="8.4" fill="#475569">Nur ein Name &mdash; noch keine</text><text x="77" y="84" text-anchor="middle" font-size="8.4" fill="#475569">echte Netzwerk-Adresse</text><line x1="152" y1="48" x2="180" y2="48" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrowGreenDe)"/><rect x="184" y="6" width="174" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="184" y="6" width="174" height="22" rx="8" fill="#dcfce7"/><rect x="184" y="20" width="174" height="8" fill="#dcfce7"/><text x="271" y="21" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">2. DNS-ÜBERSETZER</text><text x="271" y="42" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f172a">Internet-Telefonbuch</text><rect x="196" y="49" width="150" height="20" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/><text x="271" y="62.5" text-anchor="middle" font-size="9.2" font-weight="700" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#065f46">amazon.com &#8594; 54.239.28.85</text><text x="271" y="82" text-anchor="middle" font-size="8.3" fill="#475569">Liefert echte Ziel-IP zurück</text><line x1="360" y1="48" x2="388" y2="48" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrowGreenDe)"/><rect x="392" y="6" width="132" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="392" y="6" width="132" height="22" rx="8" fill="#dcfce7"/><rect x="392" y="20" width="132" height="8" fill="#dcfce7"/><text x="458" y="21" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">3. ECHTE IP-ADRESSE</text><rect x="404" y="38" width="108" height="21" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/><text x="458" y="52" text-anchor="middle" font-size="10.5" font-weight="800" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#1d4ed8">54.239.28.85</text><text x="458" y="74" text-anchor="middle" font-size="8.4" fill="#475569">Browser wählt diese</text><text x="458" y="84" text-anchor="middle" font-size="8.4" fill="#475569">Nummer direkt an</text><line x1="526" y1="48" x2="554" y2="48" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrowGreenDe)"/><rect x="558" y="6" width="138" height="84" rx="8" fill="#166534" stroke="#14532d" stroke-width="1.6"/><text x="627" y="27" text-anchor="middle" font-size="9.5" font-weight="800" fill="#bbf7d0">4. ECHTES AMAZON</text><text x="627" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">&#128274; Gültiges HTTPS</text><text x="627" y="65" text-anchor="middle" font-size="8.4" fill="#dcfce7">Zertifikat stimmt überein</text><text x="627" y="77" text-anchor="middle" font-size="8.4" font-weight="700" fill="#86efac">Sichere Verbindung &#10003;</text></svg>`],
        ["#dnsSafeCaption", `<strong>Kernaussage:</strong> Bei jedem Webseiten-Aufruf fragt Ihr Gerät still einen DNS-Übersetzer: &bdquo;Welche IP-Nummer gehört zu diesem Namen?&ldquo; Standardmäßig betreibt Ihr <strong>Internetanbieter (ISP)</strong> diesen Übersetzer.`],
        ["#dnsAttackTitle", `<span class="dns-tag">Teil 2 &bull; Angriff</span><span>Ein gehackter Anbieter ermöglicht DNS-Hijacking</span>`],
        ["#dnsAttackSub", "Exakt richtig getippt &bull; Falscher Übersetzer &bull; Falsche IP"],
        ["#dnsSvgAttackWrap", `<svg class="dns-svg" viewBox="0 0 700 108" role="img" aria-label="Grafik zu DNS-Hijacking: Sie tippen amazon.com fehlerfrei ein, der gehackte ISP oder Router leitet die Anfrage an den Übersetzer des Angreifers um, der die falsche IP 198.51.100.66 zurückgibt."><defs><marker id="arrowRedDe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#dc2626"/></marker></defs><rect x="4" y="8" width="136" height="92" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.6"/><rect x="4" y="8" width="136" height="22" rx="8" fill="#fee2e2"/><rect x="4" y="22" width="136" height="8" fill="#fee2e2"/><text x="72" y="23" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">1. RICHTIG GETIPPT</text><rect x="15" y="40" width="114" height="21" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/><text x="72" y="54" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#0f172a">amazon.com</text><text x="72" y="77" text-anchor="middle" font-size="8.4" font-weight="700" fill="#991b1b">Kein Tippfehler! Kein</text><text x="72" y="88" text-anchor="middle" font-size="8.4" fill="#475569">Phishing-Link geklickt</text><line x1="142" y1="54" x2="164" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowRedDe)"/><rect x="168" y="8" width="152" height="92" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.8"/><rect x="168" y="8" width="152" height="22" rx="8" fill="#ffedd5"/><rect x="168" y="22" width="152" height="8" fill="#ffedd5"/><text x="244" y="23" text-anchor="middle" font-size="8.8" font-weight="800" fill="#9a3412">2. ISP / ROUTER GEHACKT</text><text x="244" y="45" text-anchor="middle" font-size="8.4" font-weight="700" fill="#7c2d12">Anbieter kompromittiert</text><text x="244" y="57" text-anchor="middle" font-size="8.4" font-weight="700" fill="#7c2d12">oder Fernzugriff (TR-069)</text><rect x="178" y="66" width="132" height="24" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/><text x="244" y="76" text-anchor="middle" font-size="8" font-weight="700" fill="#b91c1c">Leitet DNS unbemerkt zum</text><text x="244" y="86" text-anchor="middle" font-size="8" font-weight="700" fill="#b91c1c">Übersetzer des Angreifers</text><line x1="322" y1="54" x2="344" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowRedDe)"/><rect x="348" y="8" width="176" height="92" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/><rect x="348" y="8" width="176" height="22" rx="8" fill="#dc2626"/><rect x="348" y="22" width="176" height="8" fill="#dc2626"/><text x="436" y="23" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">3. ANGREIFER-ÜBERSETZER</text><text x="436" y="44" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">Manipuliertes DNS lügt!</text><rect x="358" y="51" width="156" height="21" rx="4" fill="#fef2f2" stroke="#f87171" stroke-width="1.2"/><text x="436" y="65" text-anchor="middle" font-size="8.9" font-weight="800" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#b91c1c">amazon.com &#8594; 198.51.100.66</text><text x="436" y="86" text-anchor="middle" font-size="8.1" fill="#7f1d1d">Gibt falsche Angreifer-IP aus</text><line x1="526" y1="54" x2="548" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowRedDe)"/><rect x="552" y="8" width="144" height="92" rx="8" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.8"/><text x="624" y="27" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fecaca">4. FALSCHER SERVER</text><rect x="566" y="34" width="116" height="19" rx="4" fill="rgba(255,255,255,0.14)"/><text x="624" y="47" text-anchor="middle" font-size="9.6" font-weight="800" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#ffffff">198.51.100.66</text><text x="624" y="67" text-anchor="middle" font-size="8.4" font-weight="700" fill="#fef2f2">Täuschend echte Kopie</text><text x="624" y="79" text-anchor="middle" font-size="8.2" fill="#fecaca">Greift Passwörter,</text><text x="624" y="90" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fde047">Karten &amp; 2FA-Codes ab &#10007;</text></svg>`],
        ["#dnsAttackCaption", `<strong>Warum ein ISP-Hack so gefährlich ist:</strong> Gemietete Anbieter-Router nutzen standardmäßig das Anbieter-DNS und behalten Fernzugriff, sodass Angreifer DNS-Abfragen tausender Haushalte umleiten können, selbst wenn Sie die Adresse völlig korrekt eintippen.`],
        ["#dnsPersistNote", `<strong>Entfernt das Aussperren der Hacker beim Anbieter sie automatisch von Ihrem Router? Nein.</strong> Während des Zugriffs können Angreifer geänderte DNS-Server, versteckte Admin-Konten, umgeleitete Verwaltungs-URLs oder manipulierte Firmware auf Mietboxen hinterlassen. Ein <strong>Neustart</strong> löscht nur flüchtige RAM-Schadsoftware; ein <strong>Werksreset</strong> entfernt manipulierte Einstellungen, und <strong>ein eigener Router</strong> ist der einzige saubere Schnitt.`],
        ["#dnsMitigateHead", `<h3>Teil 3 &bull; So wehren Sie DNS-Hijacking ab</h3><span>4 Schutzebenen &mdash; Anbieter-Übersetzer umgehen &amp; echtes Ziel prüfen</span>`],
        ["#dnsMitigateGrid", `<div class="dns-card"><div class="dns-card-top"><div class="dns-num">1</div><h4>DNS im Browser verschlüsseln (DoH)</h4></div><p>Aktivieren Sie <strong>DNS-over-HTTPS (Sicheres DNS)</strong> in Chrome, Edge, Brave oder Firefox. <strong>Browser</strong>-Abfragen laufen verschlüsselt an Router und Anbieter vorbei (auch im Hotel-WLAN) &mdash; <strong>aber es schützt nur diesen Browser</strong>, keine anderen Apps, Updates, Smart-TVs oder Drucker.</p><div class="dns-card-action"><strong>Wählen:</strong> <strong>Quad9</strong> oder <strong>Cloudflare (1.1.1.1)</strong>. <strong>Grenze:</strong> Stoppt kein WLAN-Abtasten durch einen gehackten ISP-Router.</div></div><div class="dns-card"><div class="dns-card-top"><div class="dns-num">2</div><h4>Anbieter-Router ersetzen (oder Bridge-Modus)</h4></div><p>Ein eigener Router (UniFi oder Firewalla) schließt die Lücken, die Browser-DoH offen lässt: entfernt die ISP-Hintertür, stoppt lokales Abtasten Ihrer Geräte im WLAN und schützt <strong>alle</strong> Apps, Smart-TVs, Drucker und Updates gleichzeitig.</p><div class="dns-card-action"><strong>Beste Kombi:</strong> Router-DNS auf <strong>Quad9 (<code>9.9.9.9</code>)</strong> oder <strong>Cloudflare (<code>1.1.1.2</code>)</strong> + Browser-DoH als zweiten Gurt.</div></div><div class="dns-card"><div class="dns-card-top"><div class="dns-num">3</div><h4>Nur-HTTPS aktivieren &amp; Warnungen ernst nehmen</h4></div><p>Selbst bei umgeleitetem DNS auf <span class="dns-mono">198.51.100.66</span> fehlt dem Angreifer das echte Sicherheitszertifikat von Amazon oder Ihrer Bank. Ihr Browser stoppt ihn mit <em>&bdquo;Ihre Verbindung ist nicht privat&ldquo;</em>.</p><div class="dns-card-action"><strong>Feste Regel:</strong> Auf jeder echten Website <strong>SOFORT stoppen &amp; Tab schließen</strong> &mdash; niemals <em>Erweitert &rarr; Weiter</em>.</div></div><div class="dns-card"><div class="dns-card-top"><div class="dns-num">4</div><h4>Passwort-Manager + Passkeys / YubiKey nutzen</h4></div><p>Selbst wenn Betrüger eine ähnliche Domain (wie <span class="dns-mono">arnazon.com</span>) verwenden, verweigert Ihr Passwort-Manager das Ausfüllen und <strong>Passkeys / Sicherheitsschlüssel</strong> prüfen kryptografisch die echte Domain.</p><div class="dns-card-action"><strong>Ergebnis:</strong> Gefälschtes DNS oder Kopien scheitern an E-Mail und Online-Banking.</div></div>`],
        ["#dnsQuickStrip", `<div class="dns-quick-title">60-Sekunden-Schutz direkt jetzt (oben in die Browser-Adresszeile einfügen)</div><div class="dns-quick-chips"><div class="dns-chip"><strong>Chrome / Brave</strong><code>chrome://settings/security</code><br />Sicheres DNS (Quad9/Cloudflare) + HTTPS</div><div class="dns-chip"><strong>Microsoft Edge</strong><code>edge://settings/privacy/security</code><br />Sicheres DNS + Automatisches HTTPS EIN</div><div class="dns-chip"><strong>Mozilla Firefox</strong><code>about:preferences#privacy</code><br />DNS über HTTPS (Max) + Nur-HTTPS</div></div>`],
        ["#dnsFooterRule", `<span><strong>Goldene Regel:</strong> Trauen Sie keinem unverschlüsselten Anbieter-Telefonbuch &mdash; Sicheres DNS + Nur-HTTPS aktivieren, eigenen Router nutzen und Zertifikatswarnungen niemals wegklicken.</span><span>personal-cybersecurity.com &bull; 1-Seiten-Grafik</span>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Umkehrbare Einstellungen</span><span class="rollback-heading">Sicheres Browser-DNS oder Router-DNS wieder rückgängig machen?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Sicheres Browser-DNS (DoH) oder Nur-HTTPS zurücksetzen:</strong> Öffnen Sie die Sicherheits-Einstellungen Ihres Browsers (<code>chrome://settings/security</code>, <code>edge://settings/privacy/security</code> oder <code>about:preferences#privacy</code>) und stellen Sie Sicheres DNS in 10 Sekunden wieder auf <strong>Automatisch</strong> (oder Nur-HTTPS AUS), falls ein Hotel-Login oder eine alte Website einmal nicht lädt.</li><li><strong>Router-DNS zurücksetzen:</strong> Stellen Sie in den Internet/WAN-Einstellungen Ihres Routers DNS von Quad9 (<code>9.9.9.9</code>) oder Cloudflare (<code>1.1.1.2</code>) wieder zurück auf <strong>Automatisch (ISP)</strong> und speichern Sie.</li><li><strong>Direkte Kopier-Buttons gesucht?</strong> Öffnen Sie den <a href="configure-isp.html#ispBrowserShieldBox">Wichtigen Browser-Schutz</a> unter Anbieter-Router absichern.</li></ul>`],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Risiken von Anbieter-Routern"],
        [".page-pager a:nth-child(2)", "Sicheres Browser-DNS aktivieren &rarr;"]
      ]
    },

    "firewall-behind-isp": {
      docTitle: "Eigene Firewall hinter dem Anbieter-Router? — Verständliche 1-Seiten-Grafik",
      html: [
        [".top-bar .eyebrow", "1-Seiten-Grafik &bull; Heimnetz-Optionen einfach erklärt"],
        [".top-bar h1", "Kann ich eine eigene Firewall hinter den Anbieter-Router stellen?"],
        [".top-bar .subtitle", "Ruhig und ohne Fachchinesisch erklärt: Vor- und Nachteile und ob Ihr eigener Router oder Ihre Firewall hinter der Anbieter-Box genauso gut schützt wie ein kompletter Tausch."],
        ["#fwBannerTitle", "Eigene Firewall hinter der Anbieter-Box"],
        ["#fwBannerSub", "Genauso sicher wie ein kompletter Router-Tausch? Verständliche Vor-, Nachteile &amp; 3 einfache Regeln"],
        ["#fwBadgePill", `<span class="big">1-Seiten-Grafik</span><span class="small">Heim-WLAN &bull; Klar erklärt</span>`],
        ["#fwTruthStrip", `<strong>Das einfache Bild:</strong> Stellen Sie sich den Router Ihres Internetanbieters wie eine gemietete Haustür vor, zu der der Anbieter noch einen Zweitschlüssel hat. Ein Austausch entfernt diesen Zweitschlüssel völlig. Wenn Sie die Anbieter-Box nicht abstecken dürfen, baut <strong>Ihr eigener Router oder Ihre Firewall</strong> direkt dahinter eine <strong>starke private Innentür</strong>, die der Anbieter nicht öffnen kann &mdash; fast derselbe Schutz.`],
        ["#fwBridgeTitle", `<span class="fw-tag">Option 1 &bull; Beste</span><span>Durchleitungs-Modus (Bridge-Modus) &mdash; Fast identisch zum Kompletttausch</span>`],
        ["#fwBridgeSub", "Anbieter-Box wird zur reinen Leitung &bull; Ihr Gerät steuert alles"],
        ["#fwSvgBridgeWrap", `<svg class="fw-svg" viewBox="0 0 700 94" role="img" aria-label="Grafik Bridge-Modus: Die Anbieter-Box schaltet ihr WLAN aus und leitet das Internet direkt an Ihren eigenen Router oder Ihre Firewall weiter, die Ihr privates Heim-WLAN schützt."><defs><marker id="fwArrowGreenDe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#15803d"/></marker></defs><rect x="4" y="5" width="146" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="4" y="5" width="146" height="22" rx="8" fill="#dcfce7"/><rect x="4" y="19" width="146" height="8" fill="#dcfce7"/><text x="77" y="20" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">1. ISP-BOX (STUMM)</text><rect x="16" y="34" width="122" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/><text x="77" y="47.5" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Reine Durchleitung</text><text x="77" y="70" text-anchor="middle" font-size="8.3" fill="#475569">Altes ISP-WLAN AUS</text><text x="77" y="81" text-anchor="middle" font-size="8.3" fill="#475569">Steuert Ihr Heim nicht</text><line x1="152" y1="47" x2="176" y2="47" stroke="#15803d" stroke-width="2.2" marker-end="url(#fwArrowGreenDe)"/><rect x="180" y="5" width="174" height="84" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/><rect x="180" y="5" width="174" height="22" rx="8" fill="#15803d"/><rect x="180" y="19" width="174" height="8" fill="#15803d"/><text x="267" y="20" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">2. IHR ROUTER / FIREWALL</text><text x="267" y="40" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f172a">Ihre private Haustür</text><rect x="192" y="47" width="150" height="20" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/><text x="267" y="60.5" text-anchor="middle" font-size="8.4" font-weight="700" fill="#065f46">Schutz + Auto-Updates</text><text x="267" y="80" text-anchor="middle" font-size="8.2" fill="#475569">UniFi oder Firewalla aktiv</text><line x1="356" y1="47" x2="380" y2="47" stroke="#15803d" stroke-width="2.2" marker-end="url(#fwArrowGreenDe)"/><rect x="384" y="5" width="144" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="384" y="5" width="144" height="22" rx="8" fill="#dcfce7"/><rect x="384" y="19" width="144" height="8" fill="#dcfce7"/><text x="456" y="20" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">3. IHR HEIM-WLAN</text><rect x="396" y="34" width="120" height="20" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/><text x="456" y="47.5" text-anchor="middle" font-size="8.7" font-weight="800" fill="#1d4ed8">Haupt- &amp; Gäste-WLAN</text><text x="456" y="70" text-anchor="middle" font-size="8.3" fill="#475569">Alle Handys, PCs &amp; TVs</text><text x="456" y="81" text-anchor="middle" font-size="8.3" fill="#475569">verbinden sich nur hier</text><line x1="530" y1="47" x2="554" y2="47" stroke="#15803d" stroke-width="2.2" marker-end="url(#fwArrowGreenDe)"/><rect x="558" y="5" width="138" height="84" rx="8" fill="#166534" stroke="#14532d" stroke-width="1.6"/><text x="627" y="25" text-anchor="middle" font-size="9.2" font-weight="800" fill="#bbf7d0">4. IHRE FAMILIE</text><text x="627" y="45" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">&#128274; Privates Netz</text><text x="627" y="63" text-anchor="middle" font-size="8.3" fill="#dcfce7">Ruhig &amp; problemlos</text><text x="627" y="76" text-anchor="middle" font-size="8.2" font-weight="700" fill="#86efac">Fast wie Kompletttausch &#10003;</text></svg>`],
        ["#fwBridgeCaption", `<strong>Warum das fast gleichwertig ist:</strong> Im <strong>Bridge-Modus</strong> (mit ausgeschaltetem Anbieter-WLAN) wird die Anbieter-Box zur bloßen Internet-Leitung. Ihr eigener Router übernimmt Sicherheit, WLAN und Updates sauber allein.`],
        ["#fwDoubleTitle", `<span class="fw-tag">Option 2 &bull; Weiterhin Stark</span><span>Ohne Bridge-Modus (&bdquo;Zwei Türen hintereinander&ldquo; / Doppel-NAT)</span>`],
        ["#fwDoubleSub", "Schützt Ihr Zuhause trotzdem &bull; Kleine Einschränkungen"],
        ["#fwSvgDoubleWrap", `<svg class="fw-svg" viewBox="0 0 700 100" role="img" aria-label="Grafik Zwei Türen (Doppel-NAT): Die Anbieter-Box bleibt Außentür, Ihre eigene Firewall bildet eine private Innentür zum Schutz Ihrer Geräte; Geräte im alten Anbieter-WLAN umgehen Ihre Firewall."><defs><marker id="fwArrowAmberDe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#b45309"/></marker></defs><rect x="4" y="6" width="148" height="88" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.6"/><rect x="4" y="6" width="148" height="22" rx="8" fill="#ffedd5"/><rect x="4" y="20" width="148" height="8" fill="#ffedd5"/><text x="78" y="21" text-anchor="middle" font-size="8.7" font-weight="800" fill="#9a3412">1. ISP-BOX (AUSSENTÜR)</text><text x="78" y="42" text-anchor="middle" font-size="8.4" font-weight="700" fill="#7c2d12">Bleibt außen aktiv</text><rect x="16" y="49" width="124" height="19" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/><text x="78" y="62" text-anchor="middle" font-size="8.1" font-weight="700" fill="#92400e">Anbieter erreicht sie noch</text><text x="78" y="83" text-anchor="middle" font-size="8.1" fill="#7c2d12">WLAN unbedingt AUS!</text><line x1="154" y1="50" x2="176" y2="50" stroke="#b45309" stroke-width="2.2" marker-end="url(#fwArrowAmberDe)"/><rect x="180" y="6" width="166" height="88" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/><rect x="180" y="6" width="166" height="22" rx="8" fill="#1d4ed8"/><rect x="180" y="20" width="166" height="8" fill="#1d4ed8"/><text x="263" y="21" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">2. IHRE INNENTÜR</text><text x="263" y="42" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0f172a">Ihr Router / Firewall</text><rect x="192" y="49" width="142" height="19" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/><text x="263" y="62" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e3a8a">Blockt Zugriffe vom ISP</text><text x="263" y="83" text-anchor="middle" font-size="8.1" fill="#334155">Behandelt ISP wie Internet</text><line x1="348" y1="50" x2="370" y2="50" stroke="#b45309" stroke-width="2.2" marker-end="url(#fwArrowAmberDe)"/><rect x="374" y="6" width="154" height="88" rx="8" fill="#f0fdf4" stroke="#4ade80" stroke-width="1.6"/><rect x="374" y="6" width="154" height="22" rx="8" fill="#dcfce7"/><rect x="374" y="20" width="154" height="8" fill="#dcfce7"/><text x="451" y="21" text-anchor="middle" font-size="8.7" font-weight="800" fill="#166534">3. GESCHÜTZTES HEIM</text><text x="451" y="44" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">Sicher hinter Ihrer Box</text><text x="451" y="59" text-anchor="middle" font-size="8.1" fill="#166534">E-Mail, Banking, Zoom &amp;</text><text x="451" y="71" text-anchor="middle" font-size="8.1" fill="#166534">Streaming laufen normal</text><text x="451" y="85" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">Geräte geschützt &#10003;</text><line x1="538" y1="12" x2="538" y2="88" stroke="#fca5a5" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="548" y="6" width="148" height="88" rx="8" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.6"/><text x="622" y="25" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fecaca">FALLE VERMEIDEN &#9888;</text><rect x="560" y="33" width="124" height="19" rx="4" fill="rgba(255,255,255,0.14)"/><text x="622" y="46" text-anchor="middle" font-size="8.3" font-weight="800" fill="#ffffff">Altes ISP-WLAN / Ports</text><text x="622" y="67" text-anchor="middle" font-size="8.1" font-weight="700" fill="#fef2f2">Jedes Gerät im alten</text><text x="622" y="78" text-anchor="middle" font-size="8.1" fill="#fecaca">Anbieter-WLAN umgeht</text><text x="622" y="89" text-anchor="middle" font-size="8.1" font-weight="700" fill="#fde047">Ihre Firewall völlig &#10007;</text></svg>`],
        ["#fwDoubleCaption", `<strong>Beruhigende Wahrheit:</strong> Selbst wenn Ihr Anbieter keinen Bridge-Modus erlaubt, schützt Ihr eigener Router oder Ihre Firewall dahinter weiterhin jedes angeschlossene Gerät &mdash; eine gehackte Anbieter-Box kommt nicht durch Ihre Innentür.`],
        ["#fwCalmNote", `<strong>Wie merken Sie &bdquo;Zwei Türen&ldquo; (Doppel-NAT) im Alltag?</strong> Für 95&nbsp;% aller Haushalte &mdash; Surfen, Banking, Streaming und Videoanrufe &mdash; gar nicht. Kleine Hürden zeigen sich nur bei Extras wie einem eigenen Heim-VPN auf Reisen oder strengen Spielkonsolen.`],
        ["#fwCompareHead", `<h3>Teil 3 &bull; Ehrliche Vor- &amp; Nachteile im Vergleich</h3><span>Firewall hinter der Anbieter-Box vs. kompletter Router-Tausch</span>`],
        ["#fwCompareGrid", `<div class="fw-card pro"><div class="fw-card-top"><div class="fw-num">+</div><h4>Vorteile dieser Lösung</h4></div><ul><li><strong>Klappt bei Zwangs-Boxen:</strong> Ideal für Glasfaser- oder Telefon-/TV-Kombi-Boxen, die Ihr Anbieter nicht entfernen lässt.</li><li><strong>Schützt alle Geräte zugleich:</strong> Handys, Laptops, Smart-TVs und Drucker sitzen hinter Ihrer eigenen Firewall mit Auto-Updates und sicherem DNS.</li><li><strong>Kein Streit mit dem Support:</strong> Fällt das Internet aus, schließen Sie kurz einen Laptop direkt an die Anbieter-Box an, um die Leitung zu prüfen.</li></ul><div class="fw-card-action"><strong>Optimal:</strong> <strong>Bridge-Modus</strong> einschalten + Anbieter-WLAN ausschalten.</div></div><div class="fw-card con"><div class="fw-card-top"><div class="fw-num">&minus;</div><h4>Nachteile gegenüber Kompletttausch</h4></div><ul><li><strong>Zwei Boxen im Regal:</strong> Etwas mehr Platz und Strom, und im Störungsfall zwei Geräte zum Neustarten.</li><li><strong>Eventuelle Mietgebühr:</strong> Verlangt Ihr Anbieter monatliche Miete für seine Box, läuft diese Gebühr weiter.</li><li><strong>Leicht versehentlich umgangen:</strong> Bleibt das alte Anbieter-WLAN an, verbinden sich Handys oder TVs oft unbemerkt wieder dort.</li></ul><div class="fw-card-action"><strong>Wichtig:</strong> Altes Anbieter-WLAN immer abschalten, damit niemand zurückwechselt.</div></div><div class="fw-card"><div class="fw-card-top"><div class="fw-num">A</div><h4>Kompletttausch wählen, wenn&hellip;</h4></div><ul><li>Aus der Wand ein normales Netzwerkkabel (<span class="jargon-tip" data-term="rj45">RJ45</span>) kommt oder Sie bei Kabel-Internet ein einfaches eigenes Modem kaufen und die Mietbox zurückgeben können.</li><li>Sie die sauberste Lösung mit genau 1 Box wünschen.</li></ul><div class="fw-card-action"><strong>Nächster Schritt:</strong> <a href="buying-router.html" style="font-weight:700; text-decoration:underline;">Eigenen Router kaufen &rarr;</a></div></div><div class="fw-card"><div class="fw-card-top"><div class="fw-num">B</div><h4>Firewall hinter ISP wählen, wenn&hellip;</h4></div><ul><li>Ihr Anbieter seine Glasfaser- oder Telefon-/TV-Box vorschreibt (häufig bei Tigo, +Móvil oder AT&amp;T) oder Sie schnell starken Schutz ohne Anbieter-Diskussion möchten.</li><li>Sie ~95&nbsp;% der Sicherheit eines Kompletttauschs mit minimalem Aufwand wollen.</li></ul><div class="fw-card-action"><strong>Nächster Schritt:</strong> <a href="configure-isp.html" style="font-weight:700; text-decoration:underline;">Bridge-Modus-Schritte ansehen &rarr;</a></div></div>`],
        ["#fwQuickStrip", `<div class="fw-quick-title">3 einfache Regeln für den sicheren Anschluss</div><div class="fw-quick-chips"><div class="fw-chip"><span class="fw-chip-head">1. Anbieter-Box stumm schalten</span>Schalten Sie das <strong>WLAN</strong> der Anbieter-Box (und öffentliche Hotspots) <strong>AUS</strong>. Wenn möglich <strong>Bridge-Modus</strong> aktivieren.</div><div class="fw-chip"><span class="fw-chip-head">2. Genau ein Kabel</span>Nur <strong>ein Kabel</strong> verbindet Anbieter-Box und Ihren Router/Firewall. Alles andere von der Anbieter-Box abziehen.</div><div class="fw-chip"><span class="fw-chip-head">3. Nur Ihr neues WLAN nutzen</span>Alle Handys, PCs und TVs mit Ihrem neuen Router verbinden, Auto-Updates aktivieren und Quad9- oder Cloudflare-DNS nutzen.</div></div>`],
        ["#fwFooterRule", `<span><strong>Goldene Regel:</strong> Tauschen Sie den Anbieter-Router, wenn möglich; wenn nicht, bietet Ihr eigener Router/Firewall dahinter (mit Anbieter-WLAN AUS) fast denselben Schutz.</span><span>personal-cybersecurity.com &bull; 1-Seiten-Grafik</span>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Sicherheitsnetz &bull; Vollständig umkehrbar</span><span class="rollback-heading">Möchten Sie den Aufbau wieder rückgängig machen?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Internet während der Einrichtung weg? 30-Sekunden-Zurück:</strong> Stecken Sie Ihren neuen Router/Firewall einfach wieder ab. Falls der Bridge-Modus noch nicht aktiv war, reicht es, das WLAN der Anbieter-Box wieder einzuschalten &mdash; nichts ist dauerhaft verändert.</li><li><strong>Bridge- / Bypass-Modus rückgängig machen:</strong> Bei <strong>Starlink</strong> einfach in der App den <strong>Bypass-Modus ausschalten</strong>. Bei <strong>Tigo, +Móvil oder anderen Anbieter-Boxen</strong> drücken Sie mit einer Büroklammer <strong>10&ndash;15 Sekunden</strong> in das Reset-Loch hinten an der Box (oder bitten den Support um Rückstellung auf normalen <em>Router-Modus</em>), um das Werks-WLAN vom Aufkleber zurückzuholen.</li><li><strong>Später auf Kompletttausch wechseln:</strong> Nichts geht verloren &mdash; bei einem späteren Anbieterwechsel oder direktem Ethernet-Anschluss nutzen Sie denselben UniFi- oder Firewalla-Router einfach direkt weiter.</li></ul>`],
        [".page-pager a:nth-child(1)", "&larr; Zurück: Risiken von Anbieter-Routern"],
        [".page-pager a:nth-child(2)", "Weiter: Anbieter-Router absichern &rarr;"]
      ]
    }
  };

  window.CyberI18n.registerPack("de", {
    htmlLang: "de",
    ui: UI_DE,
    pages: PAGE_DE
  });
})();
