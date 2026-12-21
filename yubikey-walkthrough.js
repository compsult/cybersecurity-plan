// Calm, anxiety-friendly 6-screen Yubico (YubiKey) walkthrough for Google, Yahoo & Microsoft
// Trilingual (English, Panamanian Spanish & German), compact single-screen slides with
// progressive-disclosure step drawers, friendly bespoke SVGs, Two-Window verification, and undo steps.
(function () {
  const STATE_KEY = "cyber_yubikey_walkthrough_v1";
  const TOTAL_STEPS = 6;

  function getLang() {
    return (window.CyberI18n && typeof window.CyberI18n.getLang === "function")
      ? window.CyberI18n.getLang()
      : "en";
  }

  function t3(en, es, de) {
    const l = getLang();
    if (l === "es") return es;
    if (l === "de") return de;
    return en;
  }

  function readState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "{}");
      return {
        step: Number.isInteger(raw.step) && raw.step >= 0 && raw.step < TOTAL_STEPS ? raw.step : 0,
        done: raw.done && typeof raw.done === "object" ? raw.done : {},
        checks: raw.checks && typeof raw.checks === "object" ? raw.checks : {}
      };
    } catch (e) {
      return { step: 0, done: {}, checks: {} };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  let state = readState();

  // ---------- BESPOKE FRIENDLY TRILINGUAL SVG ILLUSTRATIONS ----------

  function svgMeetKeys() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 245" role="img" aria-label="${t3("Friendly drawing of two YubiKey hardware security keys: Key #1 Daily and Key #2 Backup", "Dibujo amigable de dos llaves físicas YubiKey: Llave #1 Diaria y Llave #2 Respaldo", "Freundliche Zeichnung zweier YubiKey-Sicherheitsschlüssel: Schlüssel #1 Alltag und Schlüssel #2 Ersatz")}">
        <defs>
          <linearGradient id="ykBg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eff6ff"/>
            <stop offset="100%" stop-color="#ecfdf5"/>
          </linearGradient>
        </defs>
        <rect width="640" height="245" rx="18" fill="url(#ykBg1)"/>

        <!-- Primary YubiKey Card -->
        <rect x="46" y="34" width="246" height="176" rx="16" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
        <rect x="64" y="48" width="118" height="24" rx="12" fill="#eff6ff"/>
        <text x="123" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">${t3("KEY #1 • DAILY", "LLAVE #1 • DIARIA", "SCHLÜSSEL #1 • ALLTAG")}</text>
        <!-- YubiKey body -->
        <rect x="82" y="92" width="120" height="52" rx="10" fill="#1e293b"/>
        <rect x="202" y="102" width="38" height="32" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <line x1="214" y1="110" x2="232" y2="110" stroke="#64748b" stroke-width="2"/>
        <line x1="214" y1="126" x2="232" y2="126" stroke="#64748b" stroke-width="2"/>
        <!-- Gold touch disc -->
        <circle cx="144" cy="118" r="16" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="144" cy="118" r="22" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 4" opacity="0.7"/>
        <text x="144" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#78350f">y</text>
        <!-- Keyring hole -->
        <circle cx="98" cy="118" r="6" fill="#f8fafc"/>
        <text x="169" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">${t3("Tap gold disc to sign in", "Toca el círculo dorado", "Gold-Kreis kurz antippen")}</text>
        <text x="169" y="194" text-anchor="middle" font-size="11.5" fill="#64748b">${t3("USB / NFC • Carry or keep at desk", "USB / NFC • Uso diario", "USB / NFC • Für den Alltag")}</text>

        <!-- Plus connector -->
        <circle cx="320" cy="122" r="20" fill="#ffffff" stroke="#10b981" stroke-width="2.5"/>
        <text x="320" y="129" text-anchor="middle" font-size="22" font-weight="800" fill="#059669">+</text>

        <!-- Backup YubiKey Card -->
        <rect x="348" y="34" width="246" height="176" rx="16" fill="#ffffff" stroke="#86efac" stroke-width="2"/>
        <rect x="366" y="48" width="132" height="24" rx="12" fill="#ecfdf5"/>
        <text x="432" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">${t3("KEY #2 • BACKUP", "LLAVE #2 • RESPALDO", "SCHLÜSSEL #2 • ERSATZ")}</text>
        <!-- Safe icon + spare key -->
        <rect x="384" y="92" width="120" height="52" rx="10" fill="#334155"/>
        <rect x="504" y="102" width="38" height="32" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="446" cy="118" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="446" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#713f12">y</text>
        <circle cx="400" cy="118" r="6" fill="#f8fafc"/>
        <text x="471" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">${t3("Register BOTH on every account", "Registra AMBAS en cada cuenta", "BEIDE in jedem Konto speichern")}</text>
        <text x="471" y="194" text-anchor="middle" font-size="11.5" fill="#64748b">${t3("Store in a safe — never locked out", "Guárdala en caja fuerte", "Sicher verwahren — kein Aussperren")}</text>
      </svg>
    `;
  }

  function svgProviderFlow(accentColor, softBg, providerName, menuPath, criticalNote) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 230" role="img" aria-label="${providerName} YubiKey setup flow">
        <rect width="640" height="230" rx="18" fill="${softBg}"/>
        <!-- Step 1: Browser window -->
        <rect x="32" y="34" width="262" height="162" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="32" y="34" width="262" height="30" rx="14" fill="#f1f5f9"/>
        <circle cx="50" cy="49" r="4.5" fill="#fca5a5"/>
        <circle cx="64" cy="49" r="4.5" fill="#fcd34d"/>
        <circle cx="78" cy="49" r="4.5" fill="#86efac"/>
        <text x="163" y="53" text-anchor="middle" font-size="11.5" font-weight="800" fill="${accentColor}">${providerName}</text>

        <rect x="48" y="80" width="230" height="34" rx="8" fill="${softBg}" stroke="${accentColor}" stroke-width="1.5"/>
        <text x="163" y="101" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${menuPath}</text>

        <rect x="48" y="126" width="230" height="52" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
        <text x="163" y="148" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${t3("KEY TIP", "DETALLE CLAVE", "WICHTIGER HINWEIS")}</text>
        <text x="163" y="166" text-anchor="middle" font-size="11.5" font-weight="600" fill="#78350f">${criticalNote}</text>

        <!-- Arrow -->
        <path d="M 306 115 L 348 115" stroke="${accentColor}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 340 106 L 352 115 L 340 124" fill="none" stroke="${accentColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Step 2: Plug in & tap -->
        <rect x="364" y="34" width="244" height="162" rx="14" fill="#ffffff" stroke="${accentColor}" stroke-width="2"/>
        <text x="486" y="60" text-anchor="middle" font-size="12.5" font-weight="800" fill="${accentColor}">${t3("Plug In → Enter PIN → Tap", "Conecta → PIN → Toca", "Anstecken → PIN → Tippen")}</text>

        <!-- YubiKey graphic -->
        <rect x="410" y="78" width="110" height="46" rx="9" fill="#1e293b"/>
        <rect x="520" y="87" width="32" height="28" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="468" cy="101" r="14" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/>
        <circle cx="468" cy="101" r="20" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 4"/>
        <text x="468" y="105" text-anchor="middle" font-size="10.5" font-weight="800" fill="#78350f">y</text>

        <!-- Repeat badge -->
        <rect x="384" y="142" width="204" height="36" rx="10" fill="#ecfdf5" stroke="#86efac" stroke-width="1.5"/>
        <text x="486" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">${t3("✓ Repeat right away for Key #2", "✓ Repite enseguida con Llave #2", "✓ Direkt für Schlüssel #2 wiederholen")}</text>
      </svg>
    `;
  }

  function svgTwoWindowTest() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 230" role="img" aria-label="${t3("Two-Window safety rule: keep Window A signed in while testing both YubiKeys in Private Window B", "Regla de Dos Ventanas: mantén abierta la Ventana A mientras pruebas ambas llaves en la Ventana Privada B", "Zwei-Fenster-Regel: Fenster A angemeldet lassen und beide Schlüssel in Privatfenster B testen")}">
        <rect width="640" height="230" rx="18" fill="#f0fdf4"/>
        <!-- Window A -->
        <rect x="34" y="30" width="256" height="170" rx="14" fill="#ffffff" stroke="#16a34a" stroke-width="2.2"/>
        <rect x="34" y="30" width="256" height="34" rx="14" fill="#dcfce7"/>
        <text x="162" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#166534">${t3("WINDOW A • STAY LOGGED IN", "VENTANA A • NO LA CIERRES", "FENSTER A • ANGEMELDET BLEIBEN")}</text>
        <circle cx="162" cy="110" r="24" fill="#dcfce7"/>
        <text x="162" y="118" text-anchor="middle" font-size="24" font-weight="800" fill="#16a34a">&#10003;</text>
        <text x="162" y="156" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">${t3("Your safety net stays open", "Tu red de seguridad sigue abierta", "Ihr Sicherheitsnetz bleibt offen")}</text>
        <text x="162" y="176" text-anchor="middle" font-size="11.5" fill="#475569">${t3("Undo any key here in 5 seconds", "Puedes borrar una llave en 5 seg.", "Jeden Schlüssel in 5 Sek. löschen")}</text>

        <!-- Window B -->
        <rect x="350" y="30" width="256" height="170" rx="14" fill="#1e293b" stroke="#3b82f6" stroke-width="2.2"/>
        <rect x="350" y="30" width="256" height="34" rx="14" fill="#0f172a"/>
        <text x="478" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#93c5fd">${t3("WINDOW B • PRIVATE / INCOGNITO", "VENTANA B • PRIVADA / INCÓGNITO", "FENSTER B • PRIVAT / INKOGNITO")}</text>
        <rect x="378" y="84" width="200" height="34" rx="9" fill="#334155"/>
        <text x="478" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fbbf24">${t3("1. Test Key #1 (Daily) ✓", "1. Prueba Llave #1 (Diaria) ✓", "1. Schlüssel #1 testen ✓")}</text>
        <rect x="378" y="130" width="200" height="34" rx="9" fill="#334155"/>
        <text x="478" y="152" text-anchor="middle" font-size="12.5" font-weight="700" fill="#86efac">${t3("2. Test Key #2 (Backup) ✓", "2. Prueba Llave #2 (Respaldo) ✓", "2. Schlüssel #2 testen ✓")}</text>
        <text x="478" y="185" text-anchor="middle" font-size="11" fill="#cbd5e1">${t3("Close Window A only after both pass", "Cierra A solo al pasar ambas", "Fenster A erst danach schließen")}</text>
      </svg>
    `;
  }

  function svgCelebrateKeys() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 220" role="img" aria-label="${t3("Celebration shield showing hardware security keys protecting Google, Yahoo, and Microsoft", "Escudo de celebración mostrando llaves físicas protegiendo Google, Yahoo y Microsoft", "Schutzschild mit Hardware-Sicherheitsschlüsseln für Google, Yahoo und Microsoft")}">
        <defs>
          <linearGradient id="ykCelBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ecfdf5"/>
            <stop offset="100%" stop-color="#eff6ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="220" rx="18" fill="url(#ykCelBg)"/>
        <path d="M 320 28 L 392 54 L 392 114 C 392 156 360 184 320 198 C 280 184 248 156 248 114 L 248 54 Z" fill="#16a34a" opacity="0.14" stroke="#16a34a" stroke-width="3"/>
        <circle cx="320" cy="108" r="32" fill="#16a34a"/>
        <path d="M 305 108 L 315 119 L 337 96" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="64" y="88" width="144" height="40" rx="20" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
        <text x="136" y="113" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">${t3("Key #1: Daily", "Llave #1: Diaria", "Schlüssel #1: Alltag")}</text>
        <rect x="432" y="88" width="144" height="40" rx="20" fill="#ffffff" stroke="#86efac" stroke-width="2"/>
        <text x="504" y="113" text-anchor="middle" font-size="12.5" font-weight="800" fill="#166534">${t3("Key #2: Safe", "Llave #2: Caja Fuerte", "Schlüssel #2: Tresor")}</text>
      </svg>
    `;
  }

  // ---------- 6 COMPACT SLIDES ----------

  function getSteps() {
    return [
      {
        id: "prep",
        phase: t3("Part 1 of 5 • Before You Start", "Parte 1 de 5 • Antes de Empezar", "Teil 1 von 5 • Bevor Sie starten"),
        title: t3("Meet your YubiKeys & the Two-Window safety net", "Conoce tus YubiKeys y la regla de Dos Ventanas", "Lernen Sie Ihre YubiKeys & die Zwei-Fenster-Regel kennen"),
        body: t3(
          "A <strong>YubiKey</strong> is a tiny physical deadbolt for your accounts: even if a scammer steals your password on a fake website, they still cannot sign in without physically touching your key. Always register <strong>two keys</strong> (Key #1 Daily + Key #2 Backup) and keep your signed-in window open while testing.",
          "Una <strong>YubiKey</strong> es un cerrojo físico para tus cuentas: aunque un estafador robe tu contraseña en un sitio falso, no podrá entrar sin tocar físicamente tu llave. Registra siempre <strong>dos llaves</strong> (Llave #1 Diaria + Llave #2 Respaldo) y mantén tu ventana abierta al probar.",
          "Ein <strong>YubiKey</strong> ist ein kleiner physischer Riegel für Ihre Konten: Selbst wenn Betrüger Ihr Passwort auf einer gefälschten Seite stehlen, kommen sie ohne Berührung Ihres Schlüssels nicht hinein. Registrieren Sie immer <strong>zwei Schlüssel</strong> (Alltag + Ersatz) und lassen Sie beim Testen Ihr angemeldetes Fenster offen."
        ),
        svg: svgMeetKeys(),
        drawerTitle: t3("Show me the 1-minute prep checklist", "Muéstrame la lista rápida de preparación (1 min)", "Zeig mir die 1-Minuten-Vorbereitung"),
        drawerSub: t3("What to have on your desk before registering Google, Yahoo, or Microsoft", "Qué tener a mano antes de registrar Google, Yahoo o Microsoft", "Was Sie vor Google, Yahoo oder Microsoft bereitlegen sollten"),
        drawerSteps: [
          t3("<strong>Two FIDO2 YubiKeys on your desk:</strong> Label one <em>Key #1 (Daily)</em> and one <em>Key #2 (Backup)</em> with a tiny sticker or colored ring so you never mix them up.", "<strong>Dos YubiKeys FIDO2 a mano:</strong> Marca una como <em>Llave #1 (Diaria)</em> y otra como <em>Llave #2 (Respaldo)</em> para no confundirlas.", "<strong>Zwei FIDO2-YubiKeys griffbereit:</strong> Markieren Sie einen als <em>Schlüssel #1 (Alltag)</em> und einen als <em>Schlüssel #2 (Ersatz)</em>."),
          t3("<strong>Use a modern desktop browser:</strong> Chrome, Edge, Firefox, or Safari work cleanly on Windows, Mac, and Linux. <em>(On Ubuntu Linux with Firefox Snap, ensure <code>libu2f-udev</code> is installed or test in Chrome.)</em>", "<strong>Usa un navegador moderno:</strong> Chrome, Edge, Firefox o Safari funcionan sin problemas en Windows, Mac y Linux.", "<strong>Nutzen Sie einen modernen Browser:</strong> Chrome, Edge, Firefox oder Safari funktionieren auf Windows, Mac und Linux."),
          t3("<strong>Keep your password manager / recovery folder open:</strong> You will create a short <strong>YubiKey PIN</strong> (used only to unlock the physical key) and save each account’s one-time <strong>Recovery / Backup Codes</strong>.", "<strong>Ten listo tu gestor de contraseñas / respaldo offline:</strong> Crearás un <strong>PIN de YubiKey</strong> corto (solo para esa llave) y guardarás los <strong>Códigos de Respaldo</strong> de cada cuenta.", "<strong>Halten Sie Passwort-Manager / Notfall-Ablage bereit:</strong> Sie legen eine kurze <strong>YubiKey-PIN</strong> fest und speichern die <strong>Wiederherstellungscodes</strong> jedes Kontos."),
          t3("<strong>Go one account at a time:</strong> You do not have to finish Google, Yahoo, and Microsoft in one sitting — pause or skip any account you don’t use.", "<strong>Haz una cuenta a la vez:</strong> No tienes que hacer Google, Yahoo y Microsoft hoy mismo — puedes saltar cualquier cuenta que no uses.", "<strong>Ein Konto nach dem anderen:</strong> Sie müssen nicht alle drei heute erledigen — überspringen Sie Konten, die Sie nicht nutzen.")
        ],
        whatIsTitle: t3("What is a YubiKey FIDO2 PIN — is it my email password?", "¿Qué es el PIN FIDO2 de la YubiKey? ¿Es la clave de mi correo?", "Was ist eine YubiKey-FIDO2-PIN — ist das mein E-Mail-Passwort?"),
        whatIsBody: t3(
          "<strong>No!</strong> The YubiKey PIN is a separate short PIN (4+ digits or letters) stored <em>inside the physical key itself</em> so someone who finds your lost key on the street cannot use it. Save it in your password manager / offline backup. <em>Note:</em> 8 wrong PIN guesses lock the key’s FIDO2 module (requiring a reset of the key).",
          "<strong>¡No!</strong> El PIN de tu YubiKey es un PIN propio guardado <em>dentro de la llave física</em> para que nadie pueda usarla si la pierdes en la calle. Guárdalo en tu gestor de contraseñas o respaldo offline. <em>Nota:</em> 8 intentos erróneos bloquean el módulo FIDO2 de la llave.",
          "<strong>Nein!</strong> Die YubiKey-PIN wird <em>direkt im physischen Schlüssel</em> gespeichert, damit ein Finder ihn nicht nutzen kann. Speichern Sie sie im Passwort-Manager / Offline-Backup. <em>Hinweis:</em> 8 falsche Versuche sperren das FIDO2-Modul des Schlüssels."
        ),
        undoText: t3(
          "Nothing on your accounts changes on this prep screen. You can remove or rename any registered YubiKey later in seconds.",
          "En esta pantalla no cambia nada en tus cuentas. Más adelante podrás quitar o renombrar cualquier llave en segundos.",
          "Auf dieser Vorbereitungsseite wird nichts verändert. Registrierte Schlüssel lassen sich später jederzeit in Sekunden entfernen."
        ),
        ctaLabel: t3("Keys ready — Start with Google →", "Llaves listas — Empezar con Google →", "Schlüssel bereit — Mit Google starten →")
      },
      {
        id: "google",
        phase: t3("Part 2 of 5 • Google Account", "Parte 2 de 5 • Cuenta de Google", "Teil 2 von 5 • Google-Konto"),
        title: t3("Register both YubiKeys on Google (Gmail / Android)", "Registra ambas YubiKeys en Google (Gmail / Android)", "Beide YubiKeys bei Google registrieren (Gmail / Android)"),
        body: t3(
          "Open <a href='https://myaccount.google.com/security' target='_blank' rel='noopener noreferrer'>myaccount.google.com/security &nearr;</a> in your main window (Window A). When Google asks where to save the passkey, choose <strong>Use another device → Security Key</strong> so it saves onto your physical YubiKey instead of your laptop.",
          "Abre <a href='https://myaccount.google.com/security' target='_blank' rel='noopener noreferrer'>myaccount.google.com/security &nearr;</a> en tu ventana principal (Ventana A). Cuando Google pregunte dónde guardar la passkey, elige <strong>Usar otro dispositivo → Llave de seguridad</strong> para guardarla en tu YubiKey física.",
          "Öffnen Sie <a href='https://myaccount.google.com/security' target='_blank' rel='noopener noreferrer'>myaccount.google.com/security &nearr;</a> in Ihrem Hauptfenster (Fenster A). Wählen Sie bei der Speicherort-Frage <strong>Anderes Gerät verwenden → Sicherheitsschlüssel</strong>, damit der Zugang direkt auf dem YubiKey landet."
        ),
        svg: svgProviderFlow(
          "#1d4ed8",
          "#eff6ff",
          "Google Account Security",
          t3("Security → Passkeys & security keys", "Seguridad → Llaves de acceso y seguridad", "Sicherheit → Passkeys & Sicherheitsschlüssel"),
          t3("Choose: Use another device → Security Key", "Elige: Usar otro dispositivo → Llave física", "Wählen: Anderes Gerät → Sicherheitsschlüssel")
        ),
        drawerTitle: t3("Show me step-by-step Google YubiKey setup", "Muéstrame paso a paso cómo agregar YubiKey en Google", "Zeig mir die Google-YubiKey-Schritte"),
        drawerSub: t3("6 clear steps • Takes about 3 minutes for both keys", "6 pasos claros • Toma unos 3 minutos para ambas llaves", "6 klare Schritte • Dauert ca. 3 Minuten für beide Schlüssel"),
        drawerSteps: [
          t3("Go to <a href='https://myaccount.google.com/security' target='_blank' rel='noopener noreferrer'>myaccount.google.com/security &nearr;</a>, scroll to <strong>How you sign in to Google</strong>, and make sure <strong>2-Step Verification</strong> is turned ON.", "Entra a <a href='https://myaccount.google.com/security' target='_blank' rel='noopener noreferrer'>myaccount.google.com/security &nearr;</a>, baja a <strong>Cómo accedes a Google</strong> y verifica que <strong>Verificación en 2 pasos</strong> esté encendida.", "Öffnen Sie <a href='https://myaccount.google.com/security' target='_blank' rel='noopener noreferrer'>myaccount.google.com/security &nearr;</a>, prüfen Sie unter <strong>So melden Sie sich bei Google an</strong>, dass <strong>Bestätigung in zwei Schritten</strong> EIN ist."),
          t3("Click <strong>Passkeys and security keys</strong> (re-enter your Google password if asked) → click <strong>Create a passkey</strong> (or <em>Add security key</em>).", "Toca <strong>Llaves de acceso y llaves de seguridad</strong> (confirma tu contraseña si la pide) → toca <strong>Crear llave de acceso</strong> (o <em>Agregar llave de seguridad</em>).", "Klicken Sie auf <strong>Passkeys und Sicherheitsschlüssel</strong> → <strong>Passkey erstellen</strong> (oder <em>Sicherheitsschlüssel hinzufügen</em>)."),
          t3("<strong>Crucial click:</strong> Choose <strong>Use another device</strong> → select <strong>Security Key</strong> → click <strong>Next</strong>.", "<strong>Paso clave:</strong> Elige <strong>Usar otro dispositivo</strong> → selecciona <strong>Llave de seguridad</strong> → <strong>Siguiente</strong>.", "<strong>Wichtiger Klick:</strong> Wählen Sie <strong>Anderes Gerät verwenden</strong> → <strong>Sicherheitsschlüssel</strong> → <strong>Weiter</strong>."),
          t3("Insert <strong>YubiKey #1 (Daily)</strong> into USB (or tap NFC), create/enter your <strong>YubiKey PIN</strong> if prompted, and <strong>touch the blinking gold disc</strong>.", "Conecta tu <strong>YubiKey #1 (Diaria)</strong> por USB (o toca por NFC), escribe tu <strong>PIN de YubiKey</strong> si lo pide y <strong>toca el círculo dorado parpadeante</strong>.", "Stecken Sie <strong>YubiKey #1 (Alltag)</strong> an (oder NFC antippen), geben Sie ggf. Ihre <strong>YubiKey-PIN</strong> ein und <strong>berühren Sie den blinkenden Gold-Kreis</strong>."),
          t3("Name it clearly (e.g., <code>YubiKey-1-Daily</code>) → click <strong>Done</strong>, then <strong>repeat immediately</strong> for <strong>YubiKey #2 (Backup)</strong>.", "Ponle un nombre claro (ej. <code>YubiKey-1-Diaria</code>) → <strong>Listo</strong>, y <strong>repite enseguida</strong> con tu <strong>YubiKey #2 (Respaldo)</strong>.", "Benennen Sie ihn klar (z. B. <code>YubiKey-1-Alltag</code>) → <strong>Fertig</strong>, und <strong>wiederholen Sie sofort</strong> für <strong>YubiKey #2 (Ersatz)</strong>."),
          t3("Under <strong>2-Step Verification → Backup codes</strong>, generate and save Google’s <strong>10 one-time Backup Codes</strong> safely offline in your recovery file.", "En <strong>Verificación en 2 pasos → Códigos de respaldo</strong>, genera y guarda los <strong>10 Códigos de Respaldo</strong> de Google en tu archivo de recuperación offline.", "Erzeugen und speichern Sie unter <strong>Bestätigung in zwei Schritten → Backup-Codes</strong> die <strong>10 Einmal-Backup-Codes</strong> sicher offline.")
        ],
        whatIsTitle: t3("Why did my computer try to save the passkey on my laptop instead?", "¿Por qué mi computadora intentó guardar la llave en la laptop y no en la YubiKey?", "Warum wollte mein Computer den Passkey lokal speichern statt auf dem YubiKey?"),
        whatIsBody: t3(
          "Modern Windows, macOS, and Chrome default to saving passkeys in your device’s built-in keychain (Windows Hello / iCloud). Clicking <strong>Use another device → Security Key</strong> (or <em>Cancel</em> on the Windows Hello popup) tells the browser to talk to your physical USB/NFC YubiKey instead.",
          "Windows, macOS y Chrome intentan guardar las passkeys en el propio equipo por defecto (Windows Hello / iCloud). Al elegir <strong>Usar otro dispositivo → Llave de seguridad</strong> le indicas al navegador que use tu YubiKey física.",
          "Windows, macOS und Chrome schlagen standardmäßig den lokalen Speicher (Windows Hello / iCloud) vor. Mit <strong>Anderes Gerät verwenden → Sicherheitsschlüssel</strong> weisen Sie den Browser gezielt auf Ihren physischen YubiKey hin."
        ),
        undoText: t3(
          "<strong>Easy to undo:</strong> While Window A stays signed in, open <strong>Passkeys and security keys</strong> and click the <strong>Trash / Remove</strong> icon next to any misnamed or unwanted key. Your Google password and backup codes remain intact.",
          "<strong>Fácil de deshacer:</strong> Con la Ventana A abierta, entra a <strong>Llaves de acceso y seguridad</strong> y toca el ícono de <strong>Basura / Quitar</strong> junto a cualquier llave. Tu contraseña y códigos de respaldo siguen funcionando.",
          "<strong>Leicht rückgängig zu machen:</strong> Öffnen Sie in Fenster A <strong>Passkeys und Sicherheitsschlüssel</strong> und klicken Sie neben dem jeweiligen Schlüssel auf <strong>Entfernen / Papierkorb</strong>. Passwort und Backup-Codes bleiben erhalten."
        ),
        ctaLabel: t3("Google done (or skip) — Next: Yahoo →", "Google listo (o saltar) — Siguiente: Yahoo →", "Google fertig (oder weiter) — Weiter: Yahoo →")
      },
      {
        id: "yahoo",
        phase: t3("Part 3 of 5 • Yahoo Account", "Parte 3 de 5 • Cuenta de Yahoo", "Teil 3 von 5 • Yahoo-Konto"),
        title: t3("Register both YubiKeys on Yahoo Mail", "Registra ambas YubiKeys en Yahoo Mail", "Beide YubiKeys bei Yahoo Mail registrieren"),
        body: t3(
          "Open <a href='https://login.yahoo.com/myaccount/security/' target='_blank' rel='noopener noreferrer'>login.yahoo.com/myaccount/security &nearr;</a> in Window A. <strong>Heads-up for Yahoo:</strong> if <em>Yahoo Account Key</em> (phone tap login) is turned ON, turn it OFF first so the <strong>Security Key</strong> option appears under 2-step verification.",
          "Abre <a href='https://login.yahoo.com/myaccount/security/' target='_blank' rel='noopener noreferrer'>login.yahoo.com/myaccount/security &nearr;</a> en la Ventana A. <strong>Aviso importante de Yahoo:</strong> si tienes encendida <em>Yahoo Account Key</em>, apágala primero para que aparezca la opción de <strong>Llave de seguridad</strong> en Verificación en 2 pasos.",
          "Öffnen Sie <a href='https://login.yahoo.com/myaccount/security/' target='_blank' rel='noopener noreferrer'>login.yahoo.com/myaccount/security &nearr;</a> in Fenster A. <strong>Wichtig bei Yahoo:</strong> Falls <em>Yahoo Account Key</em> aktiv ist, schalten Sie ihn zuerst AUS, damit <strong>Sicherheitsschlüssel</strong> unter der 2-Schritt-Verifizierung erscheint."
        ),
        svg: svgProviderFlow(
          "#6d28d9",
          "#f5f3ff",
          "Yahoo Account Security",
          t3("Account Security → 2-Step → Security Key", "Seguridad → 2 pasos → Llave de seguridad", "Kontosicherheit → 2 Schritte → Sicherheitsschlüssel"),
          t3("Turn OFF Yahoo Account Key first if enabled", "Apaga Yahoo Account Key primero si está activo", "Yahoo Account Key zuerst ausschalten falls aktiv")
        ),
        drawerTitle: t3("Show me step-by-step Yahoo YubiKey setup", "Muéstrame paso a paso cómo agregar YubiKey en Yahoo", "Zeig mir die Yahoo-YubiKey-Schritte"),
        drawerSub: t3("6 clear steps • Includes mail-app App Password note", "6 pasos claros • Incluye aviso de Contraseña de App", "6 klare Schritte • Inkl. Hinweis für E-Mail-App-Passwort"),
        drawerSteps: [
          t3("Sign in at <a href='https://login.yahoo.com/myaccount/security/' target='_blank' rel='noopener noreferrer'>login.yahoo.com/myaccount/security &nearr;</a> (or click your Profile → <strong>Account Info</strong> → <strong>Account Security</strong>).", "Inicia sesión en <a href='https://login.yahoo.com/myaccount/security/' target='_blank' rel='noopener noreferrer'>login.yahoo.com/myaccount/security &nearr;</a> (o Perfil → <strong>Información de cuenta</strong> → <strong>Seguridad</strong>).", "Melden Sie sich unter <a href='https://login.yahoo.com/myaccount/security/' target='_blank' rel='noopener noreferrer'>login.yahoo.com/myaccount/security &nearr;</a> an (Profil → <strong>Kontoinformationen</strong> → <strong>Kontosicherheit</strong>)."),
          t3("If <strong>Yahoo Account Key</strong> is ON, turn it <strong>OFF</strong> first (Yahoo requires standard password + 2-step verification to add hardware security keys).", "Si <strong>Yahoo Account Key</strong> está encendida, <strong>apágala primero</strong> (Yahoo exige contraseña normal + 2 pasos para llaves físicas).", "Falls <strong>Yahoo Account Key</strong> eingeschaltet ist, schalten Sie ihn zuerst <strong>AUS</strong>."),
          t3("Under <strong>2-step verification</strong> (<em>Ways of signing in</em>), toggle it <strong>ON</strong> (Yahoo may verify your recovery phone number first) and choose <strong>Security Key → Add Security Key</strong>.", "En <strong>Verificación en 2 pasos</strong>, enciéndela (puede pedir validar un teléfono de recuperación primero) y elige <strong>Llave de seguridad → Agregar</strong>.", "Schalten Sie <strong>Verifizierung in zwei Schritten</strong> <strong>EIN</strong> und wählen Sie <strong>Sicherheitsschlüssel → Hinzufügen</strong>."),
          t3("Plug in <strong>YubiKey #1 (Daily)</strong> (or tap NFC), enter your YubiKey PIN if asked, <strong>touch the blinking gold disc</strong>, and name it <code>YubiKey-1-Daily</code>.", "Conecta <strong>YubiKey #1 (Diaria)</strong>, ingresa tu PIN de YubiKey si lo pide, <strong>toca el círculo dorado</strong> y nómbrala <code>YubiKey-1-Diaria</code>.", "Stecken Sie <strong>YubiKey #1 (Alltag)</strong> an, geben Sie ggf. die PIN ein, <strong>berühren Sie den Gold-Kreis</strong> und nennen ihn <code>YubiKey-1-Alltag</code>."),
          t3("<strong>Repeat immediately</strong> to register <strong>YubiKey #2 (Backup)</strong> (<code>YubiKey-2-Backup</code>) so you always have a spare.", "<strong>Repite enseguida</strong> para registrar <strong>YubiKey #2 (Respaldo)</strong> (<code>YubiKey-2-Respaldo</code>).", "<strong>Sofort wiederholen</strong> für <strong>YubiKey #2 (Ersatz)</strong> (<code>YubiKey-2-Ersatz</code>)."),
          t3("<strong>Mail app note:</strong> If Apple Mail, Outlook, or Thunderbird asks for a password after turning on 2-step verification, do <strong>not</strong> disable 2FA — click <strong>Generate app password</strong> in Yahoo Account Security and paste that one-time password into your mail app.", "<strong>Nota para apps de correo:</strong> Si Apple Mail, Outlook o Thunderbird pide clave después, <strong>no</strong> apagues 2FA — usa <strong>Generar contraseña de aplicación</strong> en Seguridad de Yahoo.", "<strong>Hinweis für E-Mail-Apps:</strong> Falls Apple Mail, Outlook oder Thunderbird nachfragt, 2FA <strong>nicht</strong> ausschalten — erstellen Sie ein <strong>App-Passwort</strong> in der Yahoo-Kontosicherheit.")
        ],
        whatIsTitle: t3("What is a Yahoo App Password (and when do I need one)?", "¿Qué es una Contraseña de Aplicación de Yahoo y cuándo la necesito?", "Was ist ein Yahoo-App-Passwort (und wann brauche ich es)?"),
        whatIsBody: t3(
          "Older mail programs (like Thunderbird or some desktop Outlook setups) don’t know how to ask for a YubiKey. Yahoo lets you create a special 16-letter <strong>App Password</strong> strictly for that one mail app while keeping your web login locked behind your YubiKey.",
          "Algunos programas de correo (como Thunderbird o versiones de Outlook) no saben pedir una YubiKey. Yahoo te permite crear una <strong>Contraseña de App</strong> de 16 letras solo para ese programa, manteniendo tu cuenta web protegida por YubiKey.",
          "Manche E-Mail-Programme (z. B. Thunderbird oder ältere Outlook-Versionen) unterstützen keinen YubiKey. Mit einem speziellen 16-stelligen <strong>App-Passwort</strong> funktioniert die App weiter, während Ihr Konto geschützt bleibt."
        ),
        undoText: t3(
          "<strong>Easy to undo:</strong> In Window A under <strong>Account Security → 2-step verification</strong>, click the trash/remove icon beside any YubiKey (or revoke any App Password under <em>Manage app passwords</em>).",
          "<strong>Fácil de deshacer:</strong> En la Ventana A bajo <strong>Seguridad de cuenta → Verificación en 2 pasos</strong>, quita cualquier llave con el ícono de borrar (o revoca Contraseñas de App cuando quieras).",
          "<strong>Leicht rückgängig zu machen:</strong> Entfernen Sie in Fenster A unter <strong>Kontosicherheit → Verifizierung in zwei Schritten</strong> jeden gewünschten Schlüssel (oder widerrufen Sie App-Passwörter jederzeit)."
        ),
        ctaLabel: t3("Yahoo done (or skip) — Next: Microsoft →", "Yahoo listo (o saltar) — Siguiente: Microsoft →", "Yahoo fertig (oder weiter) — Weiter: Microsoft →")
      },
      {
        id: "microsoft",
        phase: t3("Part 4 of 5 • Microsoft Account", "Parte 4 de 5 • Cuenta de Microsoft", "Teil 4 von 5 • Microsoft-Konto"),
        title: t3("Register both YubiKeys on Microsoft (Outlook / OneDrive)", "Registra ambas YubiKeys en Microsoft (Outlook / OneDrive)", "Beide YubiKeys bei Microsoft registrieren (Outlook / OneDrive)"),
        body: t3(
          "Open <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage &nearr;</a> in Window A. Just like Google, override any Windows Hello or iCloud prompt by choosing <strong>Use another device → Security Key</strong> so it registers on your physical YubiKey.",
          "Abre <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage &nearr;</a> en la Ventana A. Igual que en Google, si aparece Windows Hello o iCloud, elige <strong>Usar otro dispositivo → Llave de seguridad</strong> para guardarla en tu YubiKey.",
          "Öffnen Sie <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage &nearr;</a> in Fenster A. Überspringen Sie ggf. Windows Hello / iCloud über <strong>Anderes Gerät verwenden → Sicherheitsschlüssel</strong>."
        ),
        svg: svgProviderFlow(
          "#0f766e",
          "#f0fdfa",
          "Microsoft Security Options",
          t3("Add sign-in method → Passkey / Security Key", "Agregar método → Passkey / Llave de seguridad", "Anmeldemethode → Passkey / Sicherheitsschlüssel"),
          t3("Override Windows Hello → pick Security Key", "Cambia Windows Hello → Llave de seguridad", "Windows Hello umgehen → Sicherheitsschlüssel")
        ),
        drawerTitle: t3("Show me step-by-step Microsoft YubiKey setup", "Muéstrame paso a paso cómo agregar YubiKey en Microsoft", "Zeig mir die Microsoft-YubiKey-Schritte"),
        drawerSub: t3("6 clear steps • Works for Outlook, Hotmail, Xbox & OneDrive", "6 pasos claros • Sirve para Outlook, Hotmail, Xbox y OneDrive", "6 klare Schritte • Für Outlook, Hotmail, Xbox & OneDrive"),
        drawerSteps: [
          t3("Open <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage &nearr;</a> (Advanced Security Options) and verify your sign-in if prompted.", "Abre <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage &nearr;</a> (Opciones avanzadas de seguridad) y verifica tu acceso si lo pide.", "Öffnen Sie <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage &nearr;</a> (Erweiterte Sicherheitsoptionen) und bestätigen Sie Ihre Anmeldung."),
          t3("Click <strong>Add a new way to sign in or verify</strong> → select <strong>Face, fingerprint, PIN, or security key</strong> (sometimes labeled <em>Passkey</em> or <em>Security key</em>).", "Toca <strong>Agregar una nueva forma de iniciar sesión o comprobar</strong> → elige <strong>Rostro, huella, PIN o llave de seguridad</strong> (o <em>Passkey</em>).", "Klicken Sie auf <strong>Neue Anmelde- oder Überprüfungsmethode hinzufügen</strong> → <strong>Gesicht, Fingerabdruck, PIN oder Sicherheitsschlüssel</strong>."),
          t3("<strong>Crucial click:</strong> If your OS/browser tries to save locally (Windows Hello / iCloud), click <strong>Change</strong> or <strong>Use another device</strong> → select <strong>Security Key</strong>.", "<strong>Paso clave:</strong> Si tu equipo intenta guardarla en Windows Hello o iCloud, toca <strong>Cambiar</strong> o <strong>Usar otro dispositivo</strong> → <strong>Llave de seguridad</strong>.", "<strong>Wichtiger Klick:</strong> Falls Windows Hello / iCloud erscheint, klicken Sie auf <strong>Ändern</strong> oder <strong>Anderes Gerät verwenden</strong> → <strong>Sicherheitsschlüssel</strong>."),
          t3("Plug in <strong>YubiKey #1 (Daily)</strong>, enter or create your <strong>YubiKey PIN</strong>, <strong>touch the blinking gold disc</strong>, and name it <code>YubiKey-1-Daily</code>.", "Conecta <strong>YubiKey #1 (Diaria)</strong>, ingresa o crea tu <strong>PIN de YubiKey</strong>, <strong>toca el círculo dorado</strong> y nómbrala <code>YubiKey-1-Diaria</code>.", "Stecken Sie <strong>YubiKey #1 (Alltag)</strong> an, geben Sie Ihre <strong>YubiKey-PIN</strong> ein, <strong>berühren Sie den Gold-Kreis</strong> und nennen ihn <code>YubiKey-1-Alltag</code>."),
          t3("<strong>Repeat immediately</strong> to add <strong>YubiKey #2 (Backup)</strong> (<code>YubiKey-2-Backup</code>).", "<strong>Repite enseguida</strong> para registrar <strong>YubiKey #2 (Respaldo)</strong> (<code>YubiKey-2-Respaldo</code>).", "<strong>Sofort wiederholen</strong> für <strong>YubiKey #2 (Ersatz)</strong> (<code>YubiKey-2-Ersatz</code>)."),
          t3("Scroll to <strong>Recovery code</strong> on the same page, generate your <strong>25-character Microsoft Recovery Code</strong>, and store it safely offline.", "Baja a <strong>Código de recuperación</strong> en la misma página, genera tu <strong>código de 25 caracteres</strong> de Microsoft y guárdalo offline.", "Scrollen Sie zu <strong>Wiederherstellungscode</strong>, erstellen Sie den <strong>25-stelligen Code</strong> und bewahren Sie ihn sicher offline auf.")
        ],
        whatIsTitle: t3("Does adding a YubiKey delete my Microsoft password?", "¿Agregar una YubiKey borra mi contraseña de Microsoft?", "Löscht der YubiKey mein Microsoft-Passwort?"),
        whatIsBody: t3(
          "<strong>No.</strong> Registering a YubiKey simply adds a stronger sign-in option. Your password remains active unless you separately turn ON Microsoft’s optional <em>Passwordless account</em> setting (which we only recommend after both YubiKeys and your 25-character Recovery Code are tested and saved).",
          "<strong>No.</strong> Registrar una YubiKey solo añade un método más seguro. Tu contraseña sigue activa a menos que enciendas aparte la opción <em>Cuenta sin contraseña</em> (solo recomendable después de probar ambas llaves y guardar tu código de 25 caracteres).",
          "<strong>Nein.</strong> Ihre YubiKeys ergänzen lediglich eine stärkere Anmeldemethode. Ihr Passwort bleibt aktiv, solange Sie nicht separat die Option <em>Kennwortloses Konto</em> einschalten."
        ),
        undoText: t3(
          "<strong>Easy to undo:</strong> Reopen <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage</a> in Window A, expand the registered Security Key, and click <strong>Remove</strong>. Your password still signs you in normally.",
          "<strong>Fácil de deshacer:</strong> En <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage</a> (Ventana A), abre la Llave de seguridad registrada y toca <strong>Quitar</strong>. Tu contraseña sigue funcionando normal.",
          "<strong>Leicht rückgängig zu machen:</strong> Öffnen Sie <a href='https://account.live.com/proofs/manage' target='_blank' rel='noopener noreferrer'>account.live.com/proofs/manage</a> in Fenster A, klappen Sie den Sicherheitsschlüssel auf und klicken auf <strong>Entfernen</strong>."
        ),
        ctaLabel: t3("Microsoft done (or skip) — Test Both Keys →", "Microsoft listo — Probar Ambas Llaves →", "Microsoft fertig — Beide Schlüssel testen →")
      },
      {
        id: "verify",
        phase: t3("Part 5 of 5 • Safe Verification", "Parte 5 de 5 • Prueba Segura", "Teil 5 von 5 • Sicherer Test"),
        title: t3("Test BOTH YubiKeys safely before closing Window A", "Prueba AMBAS YubiKeys con calma antes de cerrar la Ventana A", "Testen Sie BEIDE YubiKeys sicher, bevor Sie Fenster A schließen"),
        body: t3(
          "For every account you registered, open a <strong>Private / Incognito window (Window B)</strong> and sign in once with <strong>Key #1</strong> and once with <strong>Key #2</strong>. Check each box below as it passes — your progress saves privately right here.",
          "Para cada cuenta que registraste, abre una <strong>ventana Privada / Incógnito (Ventana B)</strong> e inicia sesión una vez con la <strong>Llave #1</strong> y otra con la <strong>Llave #2</strong>. Marca cada casilla al confirmar que funciona.",
          "Öffnen Sie für jedes eingerichtete Konto ein <strong>Privat-/Inkognitofenster (Fenster B)</strong> und melden Sie sich einmal mit <strong>Schlüssel #1</strong> und einmal mit <strong>Schlüssel #2</strong> an. Haken Sie unten ab, was geklappt hat."
        ),
        svg: svgTwoWindowTest(),
        hasVerifyChecklist: true,
        whatIsTitle: t3("What if my browser says “Security key not recognized”?", "¿Qué hago si el navegador dice “No se reconoce la llave de seguridad”?", "Was tun, wenn der Browser „Sicherheitsschlüssel nicht erkannt“ meldet?"),
        whatIsBody: t3(
          "Try 3 calm fixes: (1) Unplug and firmly re-seat the YubiKey (avoid loose USB hubs), (2) on a phone via NFC, hold the key flat against the <strong>top back</strong> (iPhone) or <strong>center back</strong> (Android) for 2 seconds, or (3) test in Chrome or Edge. On Linux/Ubuntu Firefox Snap, connect <code>firefox:u2f-devices</code> or use Chrome.",
          "Prueba 3 soluciones rápidas: (1) Desconecta y vuelve a insertar bien la YubiKey directo al equipo (sin hubs flojos), (2) en celular por NFC, apóyala 2 segundos en la <strong>parte superior trasera</strong> (iPhone) o el <strong>centro</strong> (Android), o (3) prueba en Chrome o Edge.",
          "3 schnelle Lösungen: (1) YubiKey abziehen und fest direkt am Computer einstecken (ohne lockeren USB-Hub), (2) am Handy per NFC 2 Sekunden ruhig an die <strong>obere Rückseite</strong> (iPhone) oder <strong>Mitte</strong> (Android) halten, oder (3) kurz in Chrome/Edge testen."
        ),
        undoText: t3(
          "If a key fails in Window B, simply switch back to your still-logged-in <strong>Window A</strong>, remove that key, and re-register it calmly — zero lockout risk.",
          "Si una llave falla en la Ventana B, simplemente vuelve a tu <strong>Ventana A</strong> (que sigue abierta), borra esa llave y regístrala de nuevo sin ningún riesgo de bloqueo.",
          "Falls ein Schlüssel in Fenster B nicht klappt, wechseln Sie einfach zurück zu Ihrem noch offenen <strong>Fenster A</strong>, entfernen ihn und registrieren ihn in Ruhe neu."
        ),
        ctaLabel: t3("All tested — See Storage & Finish →", "Todo probado — Ver Almacenamiento →", "Alles getestet — Aufbewahrung & Abschluss →")
      },
      {
        id: "done",
        phase: t3("All Done! • Hardware-Protected", "¡Listo! • Protegido con Llave Física", "Geschafft! • Hardware-geschützt"),
        title: t3("Store Key #2 separately — you are now phishing-proof", "Guarda la Llave #2 aparte — ahora estás protegido contra phishing", "Schlüssel #2 getrennt aufbewahren — jetzt phishing-sicher"),
        body: t3(
          "Keep <strong>YubiKey #1 (Daily)</strong> on your keyring or desk, and place <strong>YubiKey #2 (Backup)</strong> in a separate safe location (like a home fireproof safe or a trusted family member’s safe) along with your offline recovery codes. <strong>Never carry both keys on the same keyring.</strong>",
          "Lleva tu <strong>YubiKey #1 (Diaria)</strong> en tu llavero o escritorio, y guarda la <strong>YubiKey #2 (Respaldo)</strong> en un lugar seguro aparte (como una caja fuerte en casa o con un familiar de confianza) junto a tus códigos de recuperación. <strong>Nunca lleves ambas en el mismo llavero.</strong>",
          "Behalten Sie <strong>YubiKey #1 (Alltag)</strong> am Schlüsselbund oder Schreibtisch und legen Sie <strong>YubiKey #2 (Ersatz)</strong> an einen getrennten sicheren Ort (z. B. Heim-Tresor oder bei einer Vertrauensperson) zu Ihren Wiederherstellungscodes. <strong>Tragen Sie niemals beide am selben Bund.</strong>"
        ),
        svg: svgCelebrateKeys(),
        isFinal: true
      }
    ];
  }

  // ---------- INLINE 4-4-4-4 CALM BREATHER ----------

  let breathTimer = null;
  let breathRunning = false;

  function stopBreather() {
    breathRunning = false;
    if (breathTimer) {
      clearTimeout(breathTimer);
      breathTimer = null;
    }
    const orb = document.getElementById("ykBreathOrb");
    const lbl = document.getElementById("ykBreathLabel");
    const btn = document.getElementById("ykBreathStartBtn");
    if (orb) orb.className = "guided-breath-orb";
    if (lbl) lbl.textContent = t3("Ready", "Listo", "Bereit");
    if (btn) btn.textContent = t3("Start Calm Breathing", "Iniciar Respiración Tranquila", "Ruhige Atmung starten");
  }

  function startBreather() {
    if (breathRunning) return;
    breathRunning = true;
    const orb = document.getElementById("ykBreathOrb");
    const lbl = document.getElementById("ykBreathLabel");
    const btn = document.getElementById("ykBreathStartBtn");
    if (btn) btn.textContent = t3("Pause Breathing", "Pausar Respiración", "Atmung pausieren");

    const phases = [
      { cls: "inhale", text: () => t3("Breathe in… 4s", "Inhala… 4s", "Einatmen… 4s"), ms: 4000 },
      { cls: "hold", text: () => t3("Hold gently… 4s", "Sostén suave… 4s", "Sanft halten… 4s"), ms: 4000 },
      { cls: "exhale", text: () => t3("Breathe out… 4s", "Exhala… 4s", "Ausatmen… 4s"), ms: 4000 },
      { cls: "rest", text: () => t3("Rest… 4s", "Descansa… 4s", "Ruhen… 4s"), ms: 4000 }
    ];
    let p = 0;

    function tick() {
      if (!breathRunning) return;
      const ph = phases[p % phases.length];
      if (orb) orb.className = "guided-breath-orb " + ph.cls;
      if (lbl) lbl.textContent = ph.text();
      p++;
      breathTimer = setTimeout(tick, ph.ms);
    }
    tick();
  }

  function syncChromeLanguage() {
    document.title = t3(
      "YubiKey Setup Walkthrough (Google, Yahoo & Microsoft) — Personal Cybersecurity Plan",
      "Guía Paso a Paso de YubiKey (Google, Yahoo y Microsoft) — Plan Personal de Ciberseguridad",
      "YubiKey-Einrichtung (Google, Yahoo & Microsoft) — Persönlicher Cybersicherheitsplan"
    );
    const map = [
      ["ykEyebrow", t3("Hardware Key Walkthrough • One Gentle Step at a Time", "Guía de Llave Física • Un Paso Suave a la Vez", "Hardware-Schlüssel-Guide • Ein sanfter Schritt nach dem anderen")],
      ["ykPageTitle", t3("Set Up Your YubiKeys (Google, Yahoo & Microsoft)", "Configura tus YubiKeys (Google, Yahoo y Microsoft)", "Richten Sie Ihre YubiKeys ein (Google, Yahoo & Microsoft)")],
      ["ykPageSub", t3("Phishing-proof hardware security without the stress. Every screen stays calm and compact — with Two-Window safety checks and clear undo steps.", "Seguridad física anti-phishing sin estrés. Cada pantalla es clara y compacta — con pruebas de Dos Ventanas y pasos para deshacer.", "Phishing-sicherer Hardware-Schutz ohne Stress. Jede Folie bleibt ruhig und kompakt — mit Zwei-Fenster-Test und Rückgängig-Schritten.")],
      ["ykBreatherToggle", t3("🌿 Need a 1-Minute Breather?", "🌿 ¿Necesitas 1 minuto para respirar?", "🌿 1 Minute Atempause gefällig?")],
      ["ykBreatherHeading", t3("Take a gentle 1-minute pause right here", "Toma una pausa tranquila de 1 minuto aquí mismo", "Nehmen Sie sich hier eine ruhige Minute Pause")],
      ["ykBreatherDesc", t3("Your spot is saved. Follow the soft circle for a few slow breaths — inhale 4 seconds, hold 4, exhale 4, rest 4 — then continue only when you feel ready.", "Tu lugar está guardado. Sigue el círculo suave por unas respiraciones lentas — inhala 4 segundos, sostén 4, exhala 4, descansa 4 — y sigue solo cuando te sientas listo.", "Ihre Stelle ist gespeichert. Folgen Sie dem sanften Kreis für einige ruhige Atemzüge — 4 Sekunden ein, 4 halten, 4 aus, 4 ruhen — und machen Sie erst weiter, wenn Sie bereit sind.")],
      ["ykBreathCloseBtn", t3("I’m ready to continue", "Ya estoy listo para seguir", "Ich bin bereit weiterzumachen")]
    ];
    map.forEach(([id, txt]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    });
    if (!breathRunning) {
      const lbl = document.getElementById("ykBreathLabel");
      const btn = document.getElementById("ykBreathStartBtn");
      if (lbl) lbl.textContent = t3("Ready", "Listo", "Bereit");
      if (btn) btn.textContent = t3("Start Calm Breathing", "Iniciar Respiración Tranquila", "Ruhige Atmung starten");
    }
  }

  // ---------- RENDER CURRENT SLIDE ----------

  function render() {
    syncChromeLanguage();
    const stage = document.getElementById("ykStage");
    if (!stage) return;

    const steps = getSteps();
    const idx = Math.max(0, Math.min(state.step, steps.length - 1));
    const cur = steps[idx];

    const dotsHtml = steps.map((s, i) => {
      const cls = i === idx ? "active" : (state.done[s.id] ? "done" : "");
      return `<button type="button" class="guided-dot ${cls}" data-goto-step="${i}" aria-label="${t3(`Go to step ${i + 1}`, `Ir al paso ${i + 1}`, `Zu Schritt ${i + 1}`)}" ${i === idx ? 'aria-current="step"' : ""}></button>`;
    }).join("");

    const actionDrawerHtml = cur.drawerSteps ? `
      <details class="guided-action-drawer" id="ykStepsDrawer">
        <summary>
          <span class="guided-action-icon" aria-hidden="true">&#128273;</span>
          <span class="guided-action-text">
            <strong>${cur.drawerTitle}</strong>
            <span>${cur.drawerSub}</span>
          </span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-action-body">
          <ol class="yk-steps-list">
            ${cur.drawerSteps.map(s => `<li>${s}</li>`).join("")}
          </ol>
        </div>
      </details>
    ` : "";

    const verifyProviders = [
      { key: "google", name: "Google" },
      { key: "yahoo", name: "Yahoo" },
      { key: "microsoft", name: "Microsoft" }
    ];

    const verifyChecklistHtml = cur.hasVerifyChecklist ? `
      <details class="guided-action-drawer" id="ykVerifyDrawer" open>
        <summary>
          <span class="guided-action-icon" aria-hidden="true">&#10003;</span>
          <span class="guided-action-text">
            <strong>${t3("My Two-Window Test Checklist", "Mi Lista de Prueba en Dos Ventanas", "Meine Zwei-Fenster-Testliste")}</strong>
            <span>${t3("Check off each account after both keys pass in a Private window", "Marca cada cuenta al confirmar ambas llaves en ventana privada", "Haken Sie jedes Konto ab, sobald beide Schlüssel im Privatfenster klappen")}</span>
          </span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-action-body">
          <div class="yk-verify-grid" id="ykVerifyGrid">
            ${verifyProviders.map(p => `
              <div class="yk-verify-card">
                <div class="yk-verify-name">${p.name}</div>
                <label class="yk-verify-row">
                  <input type="checkbox" data-yk-check="${p.key}_k1" ${state.checks[p.key + "_k1"] ? "checked" : ""} />
                  <span>${t3("Key #1 tested in Window B", "Llave #1 probada en B", "Schlüssel #1 in B getestet")}</span>
                </label>
                <label class="yk-verify-row">
                  <input type="checkbox" data-yk-check="${p.key}_k2" ${state.checks[p.key + "_k2"] ? "checked" : ""} />
                  <span>${t3("Key #2 tested in Window B", "Llave #2 probada en B", "Schlüssel #2 in B getestet")}</span>
                </label>
                <label class="yk-verify-row">
                  <input type="checkbox" data-yk-check="${p.key}_rec" ${state.checks[p.key + "_rec"] ? "checked" : ""} />
                  <span>${t3("Backup/recovery codes saved", "Códigos de respaldo guardados", "Notfall-Codes gespeichert")}</span>
                </label>
              </div>
            `).join("")}
          </div>
        </div>
      </details>
    ` : "";

    const whatIsHtml = cur.whatIsTitle ? `
      <details class="guided-explainer" id="ykExplainer">
        <summary>
          <span class="guided-explainer-q">?</span>
          <span>${cur.whatIsTitle}</span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-explainer-body">${cur.whatIsBody}</div>
      </details>
    ` : "";

    const undoHtml = cur.undoText ? `
      <details class="guided-undo" id="ykUndoDrawer">
        <summary>
          <span>${t3("&#128737; Made a mistake or want to undo? How to remove a key safely", "&#128737; ¿Cometiste un error? Cómo quitar una llave con seguridad", "&#128737; Fehler gemacht? So entfernen Sie einen Schlüssel sicher")}</span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-undo-body">${cur.undoText}</div>
      </details>
    ` : "";

    const verifiedCount = verifyProviders.filter(p => state.checks[p.key + "_k1"] && state.checks[p.key + "_k2"]).length;
    const footerHtml = cur.isFinal
      ? `
        <div class="guided-final-summary">
          <p>${t3(
            `You verified both YubiKeys on <strong>${verifiedCount} of 3</strong> accounts (Google, Yahoo, Microsoft) so far. You can come back anytime to add another account at your own pace.`,
            `Verificaste ambas YubiKeys en <strong>${verifiedCount} de 3</strong> cuentas (Google, Yahoo, Microsoft) hasta ahora. Puedes volver cuando quieras para agregar otra cuenta sin prisa.`,
            `Sie haben bisher beide YubiKeys für <strong>${verifiedCount} von 3</strong> Konten (Google, Yahoo, Microsoft) getestet. Kommen Sie jederzeit für weitere Konten zurück.`
          )}</p>
          <div class="guided-final-actions">
            <a class="guided-next-btn" href="identity-defense.html#step-3">${t3("Back to Guide 5: Move Off SMS →", "Volver a Guía 5: Dejar SMS →", "Zurück zu Leitfaden 5: Weg von SMS →")}</a>
            <button type="button" class="guided-back-btn" id="ykRestartBtn">${t3("↺ Review Again from Step 1", "↺ Ver de Nuevo desde el Paso 1", "↺ Ab Schritt 1 erneut ansehen")}</button>
          </div>
        </div>
      `
      : `
        <div class="guided-nav-row">
          <div class="guided-nav-left">
            <button type="button" class="guided-back-btn" id="ykBackBtn" ${idx === 0 ? "hidden" : ""}>${t3("← Back", "← Paso anterior", "← Zurück")}</button>
            <button type="button" class="guided-skip-btn" id="ykSkipBtn">${t3("Skip for now", "Saltar por ahora", "Vorerst überspringen")}</button>
          </div>
          <button type="button" class="guided-next-btn" id="ykNextBtn">${cur.ctaLabel}</button>
        </div>
      `;

    stage.innerHTML = `
      <article class="guided-card">
        <div class="guided-card-top">
          <span class="guided-phase-pill">${cur.phase}</span>
          <span class="guided-step-count">${t3(`Step ${idx + 1} of ${steps.length}`, `Paso ${idx + 1} de ${steps.length}`, `Schritt ${idx + 1} von ${steps.length}`)}</span>
        </div>

        <div class="guided-dots-row" aria-label="${t3("Step progress", "Progreso de pasos", "Schritt-Fortschritt")}">${dotsHtml}</div>

        <h2 class="guided-card-title">${cur.title}</h2>
        <p class="guided-card-body">${cur.body}</p>

        <div class="guided-art-frame">${cur.svg}</div>

        ${actionDrawerHtml}
        ${verifyChecklistHtml}
        ${whatIsHtml}
        ${undoHtml}
        ${footerHtml}

        <p class="guided-reassurance">${t3(
          "Your spot and verification checks save privately in your own browser — nothing is ever sent to a server.",
          "Tu avance y pruebas se guardan en privado solo en tu navegador — nada se envía a ningún servidor.",
          "Ihr Fortschritt wird nur privat in Ihrem Browser gespeichert — nichts wird an einen Server gesendet."
        )}</p>
      </article>
    `;

    // Bind navigation & checklist
    stage.querySelectorAll("[data-goto-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.step = Number(btn.dataset.gotoStep);
        saveState(state);
        render();
      });
    });

    stage.querySelectorAll("[data-yk-check]").forEach(cb => {
      cb.addEventListener("change", () => {
        state.checks[cb.dataset.ykCheck] = cb.checked;
        saveState(state);
      });
    });

    stage.querySelector("#ykBackBtn")?.addEventListener("click", () => {
      if (state.step > 0) {
        state.step--;
        saveState(state);
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    stage.querySelector("#ykSkipBtn")?.addEventListener("click", () => {
      if (state.step < steps.length - 1) {
        state.step++;
        saveState(state);
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    stage.querySelector("#ykNextBtn")?.addEventListener("click", () => {
      state.done[cur.id] = true;
      if (state.step < steps.length - 1) {
        state.step++;
      }
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    stage.querySelector("#ykRestartBtn")?.addEventListener("click", () => {
      state.step = 0;
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Bind inline breather toggle
  const breatherBtn = document.getElementById("ykBreatherToggle");
  const breatherPanel = document.getElementById("ykBreatherPanel");
  const startBtn = document.getElementById("ykBreathStartBtn");
  const closeBtn = document.getElementById("ykBreathCloseBtn");

  breatherBtn?.addEventListener("click", () => {
    const isHidden = breatherPanel.hidden;
    breatherPanel.hidden = !isHidden;
    breatherBtn.setAttribute("aria-expanded", String(isHidden));
    if (!isHidden) stopBreather();
  });

  startBtn?.addEventListener("click", () => {
    if (breathRunning) stopBreather();
    else startBreather();
  });

  closeBtn?.addEventListener("click", () => {
    stopBreather();
    breatherPanel.hidden = true;
    breatherBtn?.setAttribute("aria-expanded", "false");
  });

  window.addEventListener("cyber:langchange", () => render());
  render();
})();
