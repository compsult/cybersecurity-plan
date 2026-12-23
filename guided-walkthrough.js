// Calm, anxiety-friendly visual guided walkthrough — Basic (9 screens) + Intermediate (8 screens) + Advanced (6 screens)
// Trilingual (English, Panamanian Spanish & German). Saves spot privately in localStorage,
// includes friendly trilingual SVGs, "What is this?" explainers, inline 4-4-4-4 breather,
// and per-screen Rollback / Undo safety nets.
(function () {
  const STATE_KEY = "cyber_guided_walkthrough_v1";
  const TOTAL_BASIC_STEPS = 9;
  const TOTAL_INTER_STEPS = 8;
  const TOTAL_ADV_STEPS = 6;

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

  const PM_IDS = ["bitwarden", "1password", "protonpass"];
  const DNS_IDS = ["quad9", "cf-sec", "cf-family"];

  function readState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "{}");
      const hashTrack = window.location.hash === "#advanced"
        ? "advanced"
        : (window.location.hash === "#intermediate" ? "intermediate" : null);
      const savedTrack = (raw.track === "advanced" || raw.track === "intermediate") ? raw.track : "basic";
      return {
        track: hashTrack || savedTrack,
        step: Number.isInteger(raw.step) && raw.step >= 0 && raw.step < TOTAL_BASIC_STEPS ? raw.step : 0,
        interStep: Number.isInteger(raw.interStep) && raw.interStep >= 0 && raw.interStep < TOTAL_INTER_STEPS ? raw.interStep : 0,
        advStep: Number.isInteger(raw.advStep) && raw.advStep >= 0 && raw.advStep < TOTAL_ADV_STEPS ? raw.advStep : 0,
        routerPath: raw.routerPath === "own" ? "own" : "isp",
        selectedIp: typeof raw.selectedIp === "string" && raw.selectedIp ? raw.selectedIp : "192.168.0.1",
        selectedPm: PM_IDS.includes(raw.selectedPm) ? raw.selectedPm : "bitwarden",
        selectedDns: DNS_IDS.includes(raw.selectedDns) ? raw.selectedDns : "quad9",
        done: raw.done && typeof raw.done === "object" ? raw.done : {},
        interDone: raw.interDone && typeof raw.interDone === "object" ? raw.interDone : {},
        advDone: raw.advDone && typeof raw.advDone === "object" ? raw.advDone : {}
      };
    } catch (e) {
      return {
        track: "basic",
        step: 0,
        interStep: 0,
        advStep: 0,
        routerPath: "isp",
        selectedIp: "192.168.0.1",
        selectedPm: "bitwarden",
        selectedDns: "quad9",
        done: {},
        interDone: {},
        advDone: {}
      };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  let state = readState();

  // ---------- BESPOKE FRIENDLY TRILINGUAL SVG ILLUSTRATIONS ----------

  function svgRouterMeet() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${t3("Friendly drawing of a home router with green lights connecting a phone and laptop", "Dibujo amigable de un router de casa con luces verdes conectando un celular y una laptop", "Freundliche Zeichnung eines Heim-Routers mit grünen Lampen, der Handy und Laptop verbindet")}">
        <defs>
          <linearGradient id="gwBg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eff6ff"/>
            <stop offset="100%" stop-color="#f0fdf4"/>
          </linearGradient>
        </defs>
        <rect width="640" height="280" rx="18" fill="url(#gwBg1)"/>
        <!-- Soft shelf line -->
        <rect x="44" y="218" width="552" height="10" rx="5" fill="#cbd5e1"/>
        <!-- Wall outlet on left -->
        <rect x="64" y="138" width="52" height="72" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
        <rect x="81" y="156" width="18" height="18" rx="4" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.8"/>
        <text x="90" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">${t3("Wall Internet", "Cable de pared", "Wandanschluss")}</text>
        <!-- Gentle cable from wall to router -->
        <path d="M 99 165 C 145 165, 145 198, 210 198" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
        <!-- Friendly router body -->
        <line x1="258" y1="158" x2="246" y2="86" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
        <line x1="362" y1="158" x2="374" y2="86" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
        <circle cx="246" cy="86" r="5" fill="#3b82f6"/>
        <circle cx="374" cy="86" r="5" fill="#3b82f6"/>
        <!-- Soft Wi-Fi arcs -->
        <path d="M 282 94 Q 310 68 338 94" fill="none" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
        <path d="M 266 76 Q 310 40 354 76" fill="none" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        <rect x="210" y="156" width="200" height="62" rx="16" fill="#ffffff" stroke="#1e40af" stroke-width="2.5"/>
        <rect x="226" y="172" width="168" height="30" rx="8" fill="#f8fafc"/>
        <!-- Friendly green lights -->
        <circle cx="252" cy="187" r="6" fill="#22c55e"/>
        <circle cx="276" cy="187" r="6" fill="#22c55e"/>
        <circle cx="300" cy="187" r="6" fill="#38bdf8"/>
        <text x="348" y="191" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">WI-FI</text>
        <text x="310" y="246" text-anchor="middle" font-size="14" font-weight="800" fill="#0f2f6b">${t3("Your Router (Your Front Door)", "Tu Router (La Puerta Principal)", "Ihr Router (Ihre Haustür)")}</text>
        <!-- Friendly phone + laptop on right -->
        <path d="M 412 162 Q 454 148 486 156" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>
        <rect x="492" y="118" width="84" height="58" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <rect x="500" y="126" width="68" height="40" rx="4" fill="#dbeafe"/>
        <rect x="480" y="176" width="108" height="9" rx="4.5" fill="#64748b"/>
        <rect x="454" y="150" width="32" height="56" rx="7" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <rect x="459" y="158" width="22" height="36" rx="3" fill="#dcfce7"/>
        <text x="524" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">${t3("Your Home Devices", "Tus equipos seguros", "Ihre Geräte zuhause")}</text>
      </svg>`;
  }

  function svgRouterSticker() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${t3("Drawing of the bottom sticker on a router highlighting IP address, username, and password", "Dibujo de la calcomanía debajo del router señalando dirección IP, usuario y contraseña", "Zeichnung des Aufklebers unter dem Router mit IP-Adresse, Benutzername und Passwort")}">
        <rect width="640" height="280" rx="18" fill="#f8fafc"/>
        <rect x="44" y="72" width="196" height="128" rx="18" fill="#e2e8f0" stroke="#64748b" stroke-width="2.2"/>
        <rect x="74" y="98" width="136" height="76" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="88" y1="116" x2="178" y2="116" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
        <line x1="88" y1="134" x2="162" y2="134" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
        <line x1="88" y1="152" x2="188" y2="152" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
        <text x="142" y="226" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">${t3("Look on the bottom or back", "Mira debajo o atrás de la caja", "Unter oder hinter der Box")}</text>
        <path d="M 210 102 L 288 42" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 5"/>
        <path d="M 210 172 L 288 232" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 5"/>
        <rect x="288" y="34" width="312" height="208" rx="16" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.5"/>
        <rect x="288" y="34" width="312" height="38" rx="14" fill="#eff6ff"/>
        <text x="308" y="59" font-size="13.5" font-weight="800" fill="#1e40af">${t3("FACTORY STICKER (EXAMPLE)", "CALCOMANÍA DE FÁBRICA (EJEMPLO)", "WERKS-AUFKLEBER (BEISPIEL)")}</text>
        <rect x="306" y="84" width="276" height="40" rx="9" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8"/>
        <circle cx="326" cy="104" r="11" fill="#16a34a"/>
        <text x="326" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">1</text>
        <text x="346" y="100" font-size="11.5" font-weight="700" fill="#166534">${t3("Admin / Gateway Address:", "Dirección / IP de Acceso:", "Admin- / Gateway-Adresse:")}</text>
        <text x="346" y="116" font-size="13.5" font-weight="800" fill="#0f172a">http://192.168.0.1</text>
        <rect x="306" y="132" width="276" height="40" rx="9" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.8"/>
        <circle cx="326" cy="152" r="11" fill="#2563eb"/>
        <text x="326" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">2</text>
        <text x="346" y="148" font-size="11.5" font-weight="700" fill="#1e40af">${t3("Admin Username:", "Usuario de Admin:", "Admin-Benutzername:")}</text>
        <text x="346" y="164" font-size="13.5" font-weight="800" fill="#0f172a">admin</text>
        <rect x="306" y="180" width="276" height="44" rx="9" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.8"/>
        <circle cx="326" cy="202" r="11" fill="#d97706"/>
        <text x="326" y="206" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">3</text>
        <text x="346" y="198" font-size="11.5" font-weight="700" fill="#92400e">${t3("Admin Password (or Pre-Shared Key):", "Contraseña de Admin (o Pre-Shared Key):", "Admin-Passwort (oder Pre-Shared Key):")}</text>
        <text x="346" y="215" font-size="13.5" font-weight="800" fill="#0f172a">aB7x-92kM  (${t3("yours is unique", "la tuya será única", "Ihres ist einmalig")})</text>
      </svg>`;
  }

  function svgOwnRouterPlug() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${t3("Drawing showing the wall Ethernet cable plugged directly into your new router while the old ISP box sits unplugged", "Dibujo mostrando el cable Ethernet conectado directo a tu router nuevo mientras la caja vieja queda desconectada", "Zeichnung des Wandkabels direkt im neuen Router, während die alte Anbieter-Box abgesteckt daneben liegt")}">
        <rect width="640" height="280" rx="18" fill="#f0fdf4"/>
        <rect x="52" y="106" width="70" height="86" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/>
        <rect x="74" y="132" width="26" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="87" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">${t3("Wall Cable", "Cable de pared", "Wandkabel")}</text>
        <path d="M 100 144 C 165 144, 170 154, 240 154" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
        <polygon points="234,145 250,154 234,163" fill="#16a34a"/>
        <rect x="252" y="96" width="166" height="106" rx="20" fill="#ffffff" stroke="#15803d" stroke-width="2.8"/>
        <rect x="274" y="136" width="60" height="32" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1.8"/>
        <text x="304" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">WAN</text>
        <circle cx="372" cy="144" r="7" fill="#22c55e"/>
        <circle cx="394" cy="144" r="7" fill="#22c55e"/>
        <text x="335" y="119" text-anchor="middle" font-size="13" font-weight="800" fill="#0f2f6b">${t3("YOUR NEW ROUTER", "TU ROUTER NUEVO", "IHR NEUER ROUTER")}</text>
        <text x="335" y="226" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">${t3("Click cable into WAN / Internet port", "Enchufa el cable en el puerto WAN", "Kabel in den WAN-Port stecken")}</text>
        <rect x="466" y="116" width="126" height="74" rx="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="529" y="150" text-anchor="middle" font-size="12.5" font-weight="700" fill="#64748b">${t3("Old ISP Box", "Caja vieja", "Alte Box")}</text>
        <text x="529" y="168" text-anchor="middle" font-size="11.5" fill="#64748b">${t3("(kept handy for rollback)", "(guardada por si acaso)", "(für alle Fälle griffbereit)")}</text>
      </svg>`;
  }

  function svgBrowserIp(ip) {
    const isStarlink = ip === "starlink";
    const displayUrl = isStarlink ? "Starlink App → Settings" : `http://${ip}`;
    return `
      <svg class="guided-svg" viewBox="0 0 640 296" role="img" aria-label="${t3("Friendly drawing of a web browser with a green arrow pointing to the top address bar", "Dibujo de un navegador web con una flecha verde señalando la barra de direcciones arriba", "Zeichnung eines Webbrowsers mit einem grünen Pfeil auf die obere Adresszeile")}">
        <rect width="640" height="296" rx="18" fill="#eff6ff"/>
        <rect x="42" y="54" width="556" height="218" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>
        <path d="M 42 68 Q 42 54 56 54 L 584 54 Q 598 54 598 68 L 598 112 L 42 112 Z" fill="#f1f5f9"/>
        <circle cx="66" cy="83" r="6" fill="#fca5a5"/>
        <circle cx="86" cy="83" r="6" fill="#fcd34d"/>
        <circle cx="106" cy="83" r="6" fill="#86efac"/>
        <rect x="130" y="66" width="446" height="34" rx="17" fill="#ffffff" stroke="#16a34a" stroke-width="3"/>
        <text x="150" y="88" font-size="15" font-weight="800" fill="#0f172a" font-family="ui-monospace, monospace">${displayUrl}</text>
        <rect x="488" y="72" width="80" height="22" rx="11" fill="#16a34a"/>
        <text x="528" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">Enter ↵</text>
        <rect x="128" y="10" width="384" height="32" rx="16" fill="#16a34a"/>
        <text x="320" y="31" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">${isStarlink
          ? t3("For Starlink, open the Starlink App on your phone", "En Starlink, abre la App de Starlink en tu celular", "Bei Starlink einfach die Starlink-App am Handy öffnen")
          : t3("↓ Type the number UP HERE (Top Address Bar)", "↓ Escribe el número AQUÍ ARRIBA (Barra de direcciones)", "↓ Nummer HIER OBEN eingeben (Adresszeile)")}</text>
        <polygon points="312,42 328,42 320,56" fill="#16a34a"/>
        <text x="320" y="152" text-anchor="middle" font-size="18" font-weight="800" fill="#cbd5e1">Search</text>
        <rect x="172" y="166" width="296" height="38" rx="19" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="320" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#94a3b8">${t3("Don’t type it in the middle Google search box", "No lo escribas en el buscador de Google", "Nicht im Google-Suchfeld in der Mitte eingeben")}</text>
        <rect x="86" y="220" width="468" height="34" rx="10" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.5"/>
        <text x="320" y="241" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">${t3("✓ When the login box appears, sign in with the sticker username &amp; password.", "✓ Al abrirse, inicia sesión con el usuario y clave de la calcomanía.", "✓ Sobald das Anmeldefenster erscheint, mit den Aufkleber-Daten anmelden.")}</text>
      </svg>`;
  }

  function svgOwnRouterApp() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${t3("Drawing of a phone app setting up your new Wi-Fi name and password", "Dibujo de una app móvil configurando el nombre y contraseña del Wi-Fi nuevo", "Zeichnung einer Handy-App beim Einrichten von neuem WLAN-Namen und Passwort")}">
        <rect width="640" height="280" rx="18" fill="#eff6ff"/>
        <rect x="206" y="20" width="228" height="240" rx="26" fill="#ffffff" stroke="#1e3a8a" stroke-width="3"/>
        <rect x="288" y="30" width="64" height="6" rx="3" fill="#cbd5e1"/>
        <text x="320" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#0f2f6b">${t3("Your New Router App", "App de tu Router Nuevo", "App Ihres neuen Routers")}</text>
        <text x="228" y="88" font-size="11.5" font-weight="700" fill="#475569">${t3("1. New Wi-Fi Name", "1. Nombre nuevo de Wi-Fi", "1. Neuer WLAN-Name")}</text>
        <rect x="226" y="96" width="188" height="34" rx="9" fill="#f8fafc" stroke="#93c5fd" stroke-width="2"/>
        <text x="238" y="118" font-size="13" font-weight="700" fill="#0f172a">Casa-Segura-WiFi</text>
        <text x="228" y="152" font-size="11.5" font-weight="700" fill="#475569">${t3("2. Strong Password (WPA3)", "2. Contraseña fuerte (WPA3)", "2. Starkes Passwort (WPA3)")}</text>
        <rect x="226" y="160" width="188" height="34" rx="9" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>
        <text x="238" y="182" font-size="13" font-weight="700" fill="#166534">mango-river-74-cedar</text>
        <rect x="226" y="208" width="188" height="36" rx="10" fill="#1d4ed8"/>
        <text x="320" y="231" text-anchor="middle" font-size="13.5" font-weight="800" fill="#ffffff">${t3("Save &amp; Connect ✓", "Guardar y Conectar ✓", "Speichern &amp; Verbinden ✓")}</text>
      </svg>`;
  }

  function svgRouterSwitches(ownPath) {
    const row3Label = ownPath
      ? t3("Automatic Security Updates", "Actualizaciones Automáticas", "Automatische Sicherheitsupdates")
      : t3("Remote Management &amp; WPS", "Acceso Remoto y WPS", "Fernverwaltung &amp; WPS");
    const row3Badge = ownPath
      ? t3("ON ✓", "ENCENDIDO ✓", "EIN ✓")
      : t3("OFF ✓", "APAGADO ✓", "AUS ✓");
    const row3TipTitle = ownPath
      ? t3("Why Turn ON Automatic Security Updates?", "¿Por Qué Encender Actualizaciones Automáticas?", "Warum Automatische Updates einschalten?")
      : t3("Why Turn OFF Remote Management &amp; WPS?", "¿Por Qué Apagar Acceso Remoto y WPS?", "Warum Fernverwaltung &amp; WPS ausschalten?");
    const row3TipBody = ownPath
      ? `<ul><li><strong>${t3("Automatic patches:", "Parches automáticos:", "Automatische Patches:")}</strong> ${t3("Installs security fixes automatically overnight so newly discovered router flaws are closed without you doing anything.", "Instala parches de seguridad de forma automática para cerrar fallas nuevas sin que tengas que hacerlo a mano.", "Installiert Sicherheits-Fixes automatisch über Nacht, sodass neue Schwachstellen ohne Ihr Zutun geschlossen werden.")}</li><li><strong>${t3("Remote Management OFF:", "Acceso Remoto APAGADO:", "Fernverwaltung AUS:")}</strong> ${t3("Keep outside internet admin login OFF so nobody outside your home can even reach your login screen.", "Mantén apagado el acceso externo para que nadie fuera de tu casa pueda llegar a la pantalla de inicio.", "Lassen Sie den Admin-Zugriff von außen AUS, damit niemand aus dem Internet Ihre Anmeldeseite erreicht.")}</li></ul>`
      : `<ul><li><strong>${t3("Remote Management OFF:", "Acceso Remoto APAGADO:", "Fernverwaltung AUS:")}</strong> ${t3("Locks the outside internet admin door so strangers can’t probe your router’s login page from abroad.", "Cierra la puerta de administración desde internet para que desconocidos no intenten entrar desde fuera.", "Schließt die Admin-Tür zum Internet, damit Fremde Ihre Router-Anmeldung nicht von außen testen können.")}</li><li><strong>${t3("WPS OFF:", "WPS APAGADO:", "WPS AUS:")}</strong> ${t3("Disables an older push-button shortcut with a weak 8-digit PIN — won’t affect your normal Wi-Fi at all.", "Desactiva un atajo antiguo con botón y PIN débil de 8 dígitos — no afecta tu Wi-Fi normal.", "Deaktiviert eine alte Schnellverbindungstaste mit schwacher 8-stelliger PIN — beeinträchtigt normales WLAN nicht.")}</li></ul>`;

    return `
      <div class="guided-switches-panel" role="region" aria-label="${t3("3 simple router safety switches with hover tips", "3 interruptores sencillos de seguridad del router con consejos al pasar el cursor", "3 einfache Router-Sicherheitsschalter mit Tipps beim Überfahren")}">
        <div class="guided-switches-card">
          <div class="guided-switches-head">
            <div>
              <span class="guided-switches-title">${t3("Just 3 Simple Switches (Nothing Else Needed)", "Solo 3 Ajustes Importantes (Nada Más)", "Nur 3 einfache Schalter (Mehr braucht es nicht)")}</span>
              <span class="guided-switches-hint">${t3("Hover or tap any row for tips", "Pasa el cursor o toca una fila", "Für Tipps über Zeile fahren/tippen")}</span>
            </div>
            <button type="button" class="gotchas-pill-btn" id="guidedGotchasBtn" aria-expanded="false" aria-controls="guidedGotchasBox">
              <span aria-hidden="true">&#128161;</span> ${t3("Common Gotchas", "Detalles a Cuidar", "Typische Stolperfallen")} <span class="gotchas-caret" aria-hidden="true">&#9662;</span>
            </button>
          </div>

          <div class="gotchas-panel" id="guidedGotchasBox" role="region" aria-label="${t3("Common router gotchas", "Detalles comunes de routers", "Typische Router-Stolperfallen")}" hidden>
            <div class="gotchas-panel-title">${t3("5 Quick Router Quirks (None of These Are Your Fault!)", "5 Detalles Comunes en Routers (¡Ninguno Es Tu Culpa!)", "5 typische Router-Eigenheiten (Keines davon ist Ihre Schuld!)")}</div>
            <ul class="gotchas-list">
              <li><strong>${t3("Hidden second “Apply” button (Save → Apply):", "Segundo botón “Aplicar” (Guardar → Aplicar):", "Zweiter „Übernehmen“-Knopf (Speichern → Übernehmen):")}</strong> ${t3("Clicking <strong>Save</strong> inside a password box sometimes returns you to a main screen where you must also click <strong>Apply</strong> — otherwise the router quietly reverts to the old password.", "Tocar <strong>Guardar</strong> dentro del cuadro de contraseña a veces te devuelve a una pantalla donde también debes tocar <strong>Aplicar</strong> — si no, el router regresa silenciosamente a la clave vieja.", "Nach einem Klick auf <strong>Speichern</strong> im Passwortfeld landen manche Router auf einer Übersichtsseite, auf der Sie zusätzlich <strong>Übernehmen / Apply</strong> klicken müssen — sonst springt das alte Passwort zurück.")}</li>
              <li><strong>${t3("Don’t touch WAN Setup / PPPoE passwords:", "No toques claves en WAN Setup / PPPoE:", "Keine Passwörter in WAN Setup / PPPoE ändern:")}</strong> ${t3("If you see a Username &amp; Password under <strong>WAN Setup</strong> (like <code>PPPoE+Vlan20</code>), leave it alone — that’s your ISP internet line login, <em>not</em> your router Admin login.", "Si ves Usuario y Contraseña dentro de <strong>WAN Setup</strong> (como <code>PPPoE+Vlan20</code>), no lo cambies — es tu conexión con el proveedor, <em>no</em> tu clave de Admin.", "Benutzername &amp; Passwort unter <strong>WAN Setup</strong> (z. B. <code>PPPoE+Vlan20</code>) unbedingt unverändert lassen — das ist Ihr Internetanschluss, <em>nicht</em> das Admin-Login.")}</li>
              <li><strong>${t3("Length &amp; “Weak” meter quirks:", "Largo y medidores de “Débil”:", "Länge &amp; „Schwach“-Warnungen:")}</strong> ${t3("Aim for <strong>14–16 characters</strong> with uppercase, lowercase, a number, and <strong>1–2 simple symbols</strong> (<code>! @ - _</code>) so strict meters turn green without hitting silent 15/16-char ISP caps.", "Usa <strong>14–16 caracteres</strong> con mayúsculas, minúsculas, números y <strong>1–2 símbolos simples</strong> (<code>! @ - _</code>) para pasar medidores estrictos sin sufrir recortes silenciosos.", "Nutzen Sie <strong>14–16 Zeichen</strong> mit Groß-/Kleinbuchstaben, Zahl und <strong>1–2 einfachen Symbolen</strong> (<code>! @ - _</code>), um „Schwach“-Warnungen und stille 15/16-Zeichen-Limits zu umgehen.")}</li>
              <li><strong>${t3("Password manager says “No login found” on 192.168.x.x:", "Tu gestor dice “No se encontró inicio de sesión” en 192.168.x.x:", "Passwort-Manager meldet „Kein Login gefunden“ bei 192.168.x.x:")}</strong> ${t3("Make sure the saved URL starts with <code>http://</code> (not <code>https://</code>), toggle the browser extension off and back on once to refresh its cache, or simply copy &amp; paste.", "Verifica que la dirección guardada empiece con <code>http://</code> (no <code>https://</code>), apaga y vuelve a encender la extensión del navegador una vez, o simplemente copia y pega.", "Prüfen Sie, dass die URL mit <code>http://</code> beginnt (nicht <code>https://</code>), schalten Sie die Browser-Erweiterung einmal kurz aus und wieder ein, oder kopieren Sie das Passwort einfach.")}</li>
              <li><strong>${t3("Wi-Fi disconnects right after saving:", "El Wi-Fi se desconecta al guardar:", "WLAN trennt sich sofort nach dem Speichern:")}</strong> ${t3("Completely normal when you change your Wi-Fi password — it means your new lock worked! (We reconnect devices on the next screen.)", "Totalmente normal al cambiar la clave Wi-Fi — ¡significa que tu candado nuevo funcionó! (Reconectamos en el siguiente paso.)", "Völlig normal nach dem Ändern des WLAN-Passworts — Ihr neues Schloss greift! (Im nächsten Schritt verbinden wir alles neu.)")}</li>
            </ul>
          </div>

          <div class="router-tip guided-switch-row safe" tabindex="0" role="button" aria-expanded="false">
            <span class="guided-switch-label">${t3("1. New unique Admin Password", "1. Contraseña de Administrador nueva", "1. Neues einzigartiges Admin-Passwort")}<span class="info-dot" aria-hidden="true">i</span></span>
            <span class="guided-switch-pill green">${t3("UPDATED ✓", "LISTO ✓", "GEÄNDERT ✓")}</span>
            <span class="tooltip-card" role="tooltip">
              <strong>${t3("What Makes a Strong Router Admin Password?", "¿Cómo Debe Ser la Contraseña de Administrador?", "Was macht ein starkes Admin-Passwort aus?")}</strong>
              <ul>
                <li><strong>${t3("ISP router sweet spot (14–16 chars):", "Largo ideal en routers (14–16 caract.):", "Ideal für Anbieter-Router (14–16 Zeichen):")}</strong> ${t3("Use uppercase + lowercase + numbers + <strong>1–2 simple symbols</strong> (<code>! @ - _</code>) so strict “Weak” meters turn green while avoiding silent 15/16-char truncation on ISP boxes.", "Usa mayúsculas + minúsculas + números + <strong>1–2 símbolos simples</strong> (<code>! @ - _</code>) para que no marque “Débil” ni se recorte a 15/16 caracteres.", "Groß-/Kleinbuchstaben + Zahlen + <strong>1–2 einfache Symbole</strong> (<code>! @ - _</code>) — verhindert „Schwach“-Warnungen und stille 15/16-Zeichen-Kürzung.")}</li>
                <li><strong>${t3("Avoid tricky symbols:", "Evita símbolos conflictivos:", "Kritische Zeichen meiden:")}</strong> ${t3("Skip spaces and <code>&lt; &gt; &quot; ' &amp; \\ $</code>. (Own routers like UniFi allow 12–128 chars; Firewalla uses app pairing.)", "Evita espacios y <code>&lt; &gt; &quot; ' &amp; \\ $</code>. (Routers propios como UniFi aceptan 12–128 caracteres; Firewalla usa app vinculada.)", "Keine Leerzeichen oder <code>&lt; &gt; &quot; ' &amp; \\ $</code>. (Eigene Router wie UniFi erlauben 12–128 Zeichen; Firewalla nutzt App-Kopplung.)")}</li>
                <li><strong>${t3("Save first &amp; check Save → Apply:", "Guarda primero y revisa Guardar → Aplicar:", "Zuerst sichern &amp; Speichern → Übernehmen:")}</strong> ${t3("Keep it separate from your Wi-Fi password, store it in your vault first, and watch for a second <strong>Apply</strong> button after clicking Save!", "Mantenla distinta al Wi-Fi, guárdala en tu bóveda primero y revisa si aparece un segundo botón <strong>Aplicar</strong> después de Guardar.", "Vom WLAN trennen, zuerst im Tresor sichern und auf einen zweiten <strong>Übernehmen / Apply</strong>-Knopf achten!")}</li>
              </ul>
            </span>
          </div>

          <div class="router-tip guided-switch-row safe" tabindex="0" role="button" aria-expanded="false">
            <span class="guided-switch-label">${t3("2. Strong Wi-Fi Password (WPA2 / WPA3)", "2. Wi-Fi fuerte (WPA2 / WPA3)", "2. Starkes WLAN-Passwort (WPA2 / WPA3)")}<span class="info-dot" aria-hidden="true">i</span></span>
            <span class="guided-switch-pill green">${t3("LOCKED ✓", "SEGURO ✓", "SICHER ✓")}</span>
            <span class="tooltip-card" role="tooltip">
              <strong>${t3("What Makes a Strong Wi-Fi Password?", "¿Cómo Debe Ser una Buena Clave de Wi-Fi?", "Was macht ein starkes WLAN-Passwort aus?")}</strong>
              <ul>
                <li><strong>${t3("Easy to type, hard to guess:", "Fácil de escribir, imposible de adivinar:", "Leicht zu tippen, schwer zu erraten:")}</strong> ${t3("Pick <strong>4 random words + a number</strong> (e.g., <code>sunny-mango-bridge-42</code>, 16+ characters) so typing it once on a TV remote isn’t painful.", "Elige <strong>4 palabras al azar + un número</strong> (ej., <code>sol-mango-puente-42</code>, 16+ caracteres) para poder escribirla fácil en un TV o celular.", "Wählen Sie <strong>4 zufällige Wörter + eine Zahl</strong> (z. B. <code>sonne-mango-bruecke-42</code>, 16+ Zeichen) — gut am Fernseher tippbar.")}</li>
                <li><strong>${t3("Security mode:", "Modo de seguridad:", "Sicherheitsmodus:")}</strong> ${t3("Pick <strong>WPA3</strong> or <strong>WPA2/WPA3</strong> (never WEP or Open).", "Elige <strong>WPA3</strong> o <strong>WPA2/WPA3</strong> (nunca WEP ni Abierto).", "Wählen Sie <strong>WPA3</strong> oder <strong>WPA2/WPA3</strong> (niemals WEP oder Offen).")}</li>
                <li><strong>${t3("Change Wi-Fi LAST:", "Cambia el Wi-Fi AL FINAL:", "WLAN ZULETZT ändern:")}</strong> ${t3("Saving drops your connection briefly — we reconnect devices on the next screen.", "Al guardar se desconecta un momento — reconectamos tus equipos en el siguiente paso.", "Beim Speichern trennt sich die Verbindung kurz — im nächsten Schritt verbinden wir alles neu.")}</li>
              </ul>
            </span>
          </div>

          <div class="router-tip guided-switch-row info" tabindex="0" role="button" aria-expanded="false">
            <span class="guided-switch-label">3. ${row3Label}<span class="info-dot" aria-hidden="true">i</span></span>
            <span class="guided-switch-pill blue">${row3Badge}</span>
            <span class="tooltip-card" role="tooltip">
              <strong>${row3TipTitle}</strong>
              ${row3TipBody}
            </span>
          </div>
        </div>
      </div>`;
  }

  function svgReconnectDevices() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${t3("Friendly drawing showing how to reconnect your phone, laptop, and TV one by one to your new Wi-Fi", "Dibujo amigable mostrando cómo reconectar tu celular, laptop y televisor uno por uno a tu nuevo Wi-Fi", "Freundliche Zeichnung zum schrittweisen Neuverbinden von Handy, Laptop und Fernseher mit dem neuen WLAN")}">
        <defs>
          <linearGradient id="gwBgReconnect" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0fdf4"/>
            <stop offset="100%" stop-color="#eff6ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="280" rx="18" fill="url(#gwBgReconnect)"/>
        <rect x="58" y="16" width="524" height="32" rx="16" fill="#dcfce7" stroke="#86efac" stroke-width="1.5"/>
        <text x="320" y="37" text-anchor="middle" font-size="12.5" font-weight="800" fill="#166534">${t3("✓ Disconnecting for a moment means your new Wi-Fi lock worked!", "✓ Si se desconectaron al cambiar la clave, ¡tu candado nuevo funcionó!", "✓ Kurze Trennung bedeutet: Ihr neues WLAN-Schloss funktioniert!")}</text>

        <rect x="34" y="66" width="178" height="190" rx="16" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>
        <rect x="92" y="82" width="62" height="92" rx="11" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
        <rect x="99" y="92" width="48" height="64" rx="5" fill="#dcfce7"/>
        <path d="M 112 124 L 120 132 L 135 114" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="123" y="198" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${t3("1. Your Phone", "1. Tu Celular", "1. Ihr Handy")}</text>
        <text x="123" y="216" text-anchor="middle" font-size="12" fill="#475569">${t3("Settings → Wi-Fi", "Ajustes → Wi-Fi", "Einstellungen → WLAN")}</text>
        <text x="123" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">${t3("Start here ✓", "Empieza aquí ✓", "Hier starten ✓")}</text>

        <rect x="231" y="66" width="178" height="190" rx="16" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>
        <rect x="271" y="92" width="98" height="66" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
        <rect x="279" y="100" width="82" height="48" rx="4" fill="#dbeafe"/>
        <path d="M 308 124 L 316 132 L 332 114" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="259" y="158" width="122" height="10" rx="5" fill="#64748b"/>
        <text x="320" y="198" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">2. Laptop / Tablet</text>
        <text x="320" y="216" text-anchor="middle" font-size="12" fill="#475569">${t3("Tap your Wi-Fi name", "Toca tu Wi-Fi nuevo", "WLAN-Namen antippen")}</text>
        <text x="320" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">${t3("Enter new password ✓", "Escribe clave nueva ✓", "Neues Passwort ✓")}</text>

        <rect x="428" y="66" width="178" height="190" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="466" y="92" width="102" height="64" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
        <rect x="474" y="100" width="86" height="48" rx="4" fill="#f1f5f9"/>
        <rect x="502" y="160" width="30" height="8" rx="4" fill="#94a3b8"/>
        <text x="517" y="198" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">${t3("3. TVs &amp; Printers", "3. TV e Impresoras", "3. TV &amp; Drucker")}</text>
        <text x="517" y="216" text-anchor="middle" font-size="12" fill="#64748b">${t3("Whenever you use them", "Hazlo después, sin prisa", "Später, ganz ohne Eile")}</text>
        <text x="517" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">${t3("No rush today", "Opcional hoy", "Heute optional")}</text>
      </svg>`;
  }

  function svgPasswordVault() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${t3("Drawing of one single master key opening a calm safe full of unique passwords", "Dibujo de una sola llave maestra abriendo una bóveda con claves únicas para cada cuenta", "Zeichnung eines einzelnen Hauptschlüssels, der einen Tresor voller einzigartiger Passwörter öffnet")}">
        <defs>
          <linearGradient id="gwBg5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f5f3ff"/>
            <stop offset="100%" stop-color="#eff6ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="280" rx="18" fill="url(#gwBg5)"/>
        <circle cx="114" cy="134" r="34" fill="#fef3c7" stroke="#d97706" stroke-width="3.5"/>
        <circle cx="114" cy="134" r="12" fill="#ffffff" stroke="#d97706" stroke-width="2.5"/>
        <rect x="148" y="128" width="66" height="12" rx="6" fill="#d97706"/>
        <rect x="184" y="140" width="10" height="14" rx="3" fill="#d97706"/>
        <rect x="200" y="140" width="10" height="10" rx="3" fill="#d97706"/>
        <text x="148" y="202" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">${t3("Just 1 Master Passphrase", "Solo 1 Frase Maestra", "Nur 1 Master-Passphrase")}</text>
        <text x="148" y="220" text-anchor="middle" font-size="11.5" fill="#64748b">${t3("(the only one you memorize)", "(la única que memorizas)", "(das einzige zum Merken)")}</text>
        <path d="M 232 134 L 274 134" stroke="#6d28d9" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="268,125 284,134 268,143" fill="#6d28d9"/>
        <rect x="292" y="42" width="298" height="196" rx="18" fill="#ffffff" stroke="#6d28d9" stroke-width="2.6"/>
        <text x="314" y="72" font-size="14" font-weight="800" fill="#4c1d95">${t3("Your Encrypted Password Vault", "Tu Bóveda Cifrada", "Ihr verschlüsselter Tresor")}</text>
        <rect x="314" y="88" width="120" height="58" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
        <text x="326" y="110" font-size="12.5" font-weight="800" fill="#1e40af">${t3("Email", "Correo", "E-Mail")}</text>
        <text x="326" y="130" font-size="11.5" font-family="ui-monospace, monospace" fill="#475569">9#kP!m2xQ...</text>

        <rect x="448" y="88" width="120" height="58" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
        <text x="460" y="110" font-size="12.5" font-weight="800" fill="#166534">${t3("Bank", "Banco", "Bank")}</text>
        <text x="460" y="130" font-size="11.5" font-family="ui-monospace, monospace" fill="#475569">T4@vR8$nL...</text>

        <rect x="314" y="158" width="120" height="58" rx="10" fill="#fffbeb" stroke="#fde68a"/>
        <text x="326" y="180" font-size="12.5" font-weight="800" fill="#92400e">${t3("Shopping", "Compras", "Einkaufen")}</text>
        <text x="326" y="200" font-size="11.5" font-family="ui-monospace, monospace" fill="#475569">W7!zC3&amp;bP...</text>

        <rect x="448" y="158" width="120" height="58" rx="10" fill="#f5f3ff" stroke="#ddd6fe"/>
        <text x="460" y="180" font-size="12.5" font-weight="800" fill="#5b21b6">${t3("Healthcare", "Salud / Portal", "Gesundheit")}</text>
        <text x="460" y="200" font-size="11.5" font-family="ui-monospace, monospace" fill="#475569">K2%hM9*qA...</text>
      </svg>`;
  }

  function svgBigThree2FA() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${t3("Your Big 3 accounts protected by a 6-digit phone verification code", "Las 3 cuentas clave protegidas con un código de 6 dígitos en tu celular", "Ihre 3 wichtigsten Konten geschützt durch einen 6-stelligen Handy-Code")}">
        <rect width="640" height="280" rx="18" fill="#f0fdf4"/>
        <rect x="48" y="40" width="290" height="56" rx="12" fill="#ffffff" stroke="#86efac" stroke-width="2"/>
        <circle cx="80" cy="68" r="15" fill="#16a34a"/>
        <text x="80" y="73" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">1</text>
        <text x="108" y="64" font-size="14" font-weight="800" fill="#0f172a">${t3("Your Primary Email", "Tu Correo Principal", "Ihre Haupt-E-Mail")}</text>
        <text x="108" y="82" font-size="12" fill="#475569">${t3("Do this first — it controls resets", "Haz este primero — controla el resto", "Zuerst sichern — steuert Resets")}</text>

        <rect x="48" y="112" width="290" height="56" rx="12" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
        <circle cx="80" cy="140" r="15" fill="#2563eb"/>
        <text x="80" y="145" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">2</text>
        <text x="108" y="136" font-size="14" font-weight="800" fill="#0f172a">${t3("Your Main Bank", "Tu Banco Principal", "Ihre Hauptbank")}</text>
        <text x="108" y="154" font-size="12" fill="#475569">${t3("Unique password + 2-Step Login", "Clave única + Verificación en 2 pasos", "Eigenes Passwort + 2-Faktor")}</text>

        <rect x="48" y="184" width="290" height="56" rx="12" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
        <circle cx="80" cy="212" r="15" fill="#7c3aed"/>
        <text x="80" y="217" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">3</text>
        <text x="108" y="208" font-size="14" font-weight="800" fill="#0f172a">${t3("Apple or Google Account", "Cuenta Apple o Google", "Apple- oder Google-Konto")}</text>
        <text x="108" y="226" font-size="12" fill="#475569">${t3("Protects your phone &amp; backups", "Protege tu celular y tus respaldos", "Schützt Handy &amp; Backups")}</text>

        <rect x="406" y="34" width="176" height="212" rx="24" fill="#ffffff" stroke="#0f2f6b" stroke-width="2.8"/>
        <rect x="468" y="44" width="52" height="5" rx="2.5" fill="#cbd5e1"/>
        <text x="494" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">${t3("2-STEP CODE (2FA)", "VERIFICACIÓN 2FA", "2-FAKTOR-CODE")}</text>
        <rect x="424" y="96" width="140" height="54" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
        <text x="494" y="131" text-anchor="middle" font-size="24" font-weight="800" letter-spacing="2" font-family="ui-monospace, monospace" fill="#1d4ed8">482 917</text>
        <text x="494" y="176" text-anchor="middle" font-size="12" fill="#475569">${t3("An extra deadbolt", "Un cerrojo extra", "Ein zweiter Riegel")}</text>
        <text x="494" y="194" text-anchor="middle" font-size="12" fill="#475569">${t3("refreshed every 30s", "que cambia cada 30s", "wechselt alle 30 Sek.")}</text>
      </svg>`;
  }

  function svgCreditSim() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 310" role="img" aria-label="${t3("Friendly drawings of two typical screens: turning on a free Security Freeze and toggling Number Lock ON in your mobile carrier app", "Dibujos amigables de dos pantallas típicas: congelar tu crédito gratis y encender el bloqueo de número en la app de tu operadora", "Zeichnungen zweier typischer Bildschirme: kostenlose Kreditsperre einschalten und Rufnummernsperre in der Mobilfunk-App aktivieren")}">
        <defs>
          <linearGradient id="gwBgCreditSim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffbeb"/>
            <stop offset="100%" stop-color="#eff6ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="310" rx="18" fill="url(#gwBgCreditSim)"/>

        <rect x="24" y="20" width="292" height="270" rx="16" fill="#ffffff" stroke="#d97706" stroke-width="2.4"/>
        <path d="M 24 36 Q 24 20 40 20 L 300 20 Q 316 20 316 36 L 316 58 L 24 58 Z" fill="#fef3c7"/>
        <circle cx="44" cy="39" r="4.5" fill="#f59e0b" opacity="0.7"/>
        <circle cx="58" cy="39" r="4.5" fill="#fbbf24" opacity="0.8"/>
        <text x="176" y="43" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${t3("TYPICAL CREDIT BUREAU SCREEN", "PANTALLA TÍPICA DE CRÉDITO", "TYPISCHE KREDIT-ANSICHT")}</text>

        <rect x="40" y="74" width="260" height="52" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="54" y="96" font-size="12" font-weight="700" fill="#94a3b8">${t3("Paid “Credit Lock” ($25/mo)", "“Credit Lock” ($25/mes)", "Bezahltes „Credit Lock“ (25 $/Mo.)")}</text>
        <text x="54" y="114" font-size="10.5" fill="#94a3b8">${t3("Optional upsell — not needed", "Anuncio pago — no hace falta", "Kostenpflichtig — nicht nötig")}</text>
        <rect x="236" y="88" width="52" height="24" rx="12" fill="#e2e8f0"/>
        <text x="262" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#64748b">${t3("Skip", "Omitir", "Ignorieren")}</text>

        <rect x="40" y="140" width="260" height="76" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
        <text x="54" y="164" font-size="13" font-weight="800" fill="#14532d">${t3("Security Freeze (Free)", "Security Freeze (Gratis)", "Security Freeze (Gratis)")}</text>
        <text x="54" y="182" font-size="11" fill="#166534">${t3("Blocks unauthorized loans", "Bloquea préstamos falsos", "Blockiert falsche Kredite")}</text>
        <text x="54" y="200" font-size="11" font-weight="700" fill="#15803d">${t3("✓ Zero credit score impact", "✓ Sin afectar tu puntaje", "✓ Kein Einfluss auf Score")}</text>
        <rect x="234" y="156" width="52" height="28" rx="14" fill="#16a34a"/>
        <circle cx="272" cy="170" r="10.5" fill="#ffffff"/>
        <text x="260" y="203" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">${t3("FROZEN", "ACTIVO", "GESPERRT")}</text>

        <rect x="40" y="228" width="260" height="44" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.5"/>
        <text x="170" y="247" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${t3("In Panama: APC Experian", "En Panamá: APC Experian", "In Panama: APC Experian")}</text>
        <text x="170" y="263" text-anchor="middle" font-size="11" fill="#78350f">${t3("Turn ON Email Credit Alerts ✓", "Enciende Alertas por correo ✓", "E-Mail-Warnungen einschalten ✓")}</text>

        <rect x="348" y="16" width="268" height="278" rx="28" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.8"/>
        <rect x="451" y="26" width="62" height="5" rx="2.5" fill="#cbd5e1"/>
        <rect x="364" y="42" width="236" height="34" rx="10" fill="#eff6ff"/>
        <text x="482" y="63" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">${t3("CARRIER APP → SECURITY", "APP OPERADORA → SEGURIDAD", "ANBIETER-APP → SICHERHEIT")}</text>

        <rect x="364" y="88" width="236" height="66" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
        <text x="378" y="111" font-size="12.5" font-weight="800" fill="#0f172a">${t3("Number Lock", "Bloqueo de Número", "Rufnummern-Sperre")}</text>
        <text x="378" y="128" font-size="11" fill="#166534">${t3("Blocks SIM / port-out", "Impide portar tu línea", "Blockiert SIM-Wechsel")}</text>
        <text x="378" y="144" font-size="10.5" font-weight="700" fill="#15803d">${t3("Tap to switch ON →", "Toca para ENCENDER →", "Auf EIN stellen →")}</text>
        <rect x="536" y="102" width="52" height="28" rx="14" fill="#16a34a"/>
        <circle cx="574" cy="116" r="10.5" fill="#ffffff"/>
        <text x="562" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("ON ✓", "ON ✓", "EIN ✓")}</text>

        <rect x="364" y="164" width="236" height="58" rx="12" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.8"/>
        <text x="378" y="186" font-size="12.5" font-weight="800" fill="#0f172a">${t3("Account Transfer PIN", "PIN de Cuenta / SIM", "Konto- / SIM-PIN")}</text>
        <text x="378" y="203" font-size="11" fill="#475569">${t3("Private 4–6 digit passcode", "Clave secreta de 4–6 dígitos", "Geheime 4–6-stellige PIN")}</text>
        <rect x="536" y="179" width="52" height="26" rx="8" fill="#dbeafe"/>
        <text x="562" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">•••• ✓</text>

        <rect x="364" y="234" width="236" height="42" rx="11" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
        <text x="482" y="252" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">${t3("✓ Your phone number is locked", "✓ Tu número queda blindado", "✓ Ihre Handynummer ist geschützt")}</text>
        <text x="482" y="267" text-anchor="middle" font-size="10.5" fill="#475569">${t3("(Easy to turn off if you switch carriers)", "(Se puede apagar si cambias de empresa)", "(Bei Anbieterwechsel leicht lösbar)")}</text>
      </svg>`;
  }

  function svgCelebration() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 240" role="img" aria-label="${t3("Calm green security shield celebrating your progress", "Escudo verde de tranquilidad celebrando tu avance", "Grünes Sicherheitsschild als Bestätigung Ihres Fortschritts")}">
        <defs>
          <linearGradient id="gwBg8" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0fdf4"/>
            <stop offset="100%" stop-color="#eff6ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" rx="18" fill="url(#gwBg8)"/>
        <circle cx="320" cy="112" r="76" fill="#dcfce7"/>
        <path d="M 320 48 L 376 70 L 376 116 C 376 150 352 174 320 186 C 288 174 264 150 264 116 L 264 70 Z" fill="#16a34a"/>
        <path d="M 294 116 L 312 134 L 348 96" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="196" cy="76" r="7" fill="#fbbf24" opacity="0.8"/>
        <circle cx="448" cy="84" r="6" fill="#60a5fa" opacity="0.8"/>
        <circle cx="222" cy="166" r="5" fill="#34d399" opacity="0.8"/>
        <circle cx="424" cy="164" r="7" fill="#a78bfa" opacity="0.7"/>
        <text x="320" y="218" text-anchor="middle" font-size="15" font-weight="800" fill="#166534">${t3("You did it — calmly, at your own pace!", "¡Lo hiciste a tu propio ritmo!", "Geschafft — ganz in Ruhe in Ihrem eigenen Tempo!")}</text>
      </svg>`;
  }

  // ---------- INTERMEDIATE TRACK FRIENDLY TRILINGUAL SVGs ----------

  function svgGuestIotWifi() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 286" role="img" aria-label="${t3("Friendly drawing showing Main Home Wi-Fi separated by a safety wall from Guest and Smart-Home Wi-Fi", "Dibujo amigable mostrando tu Wi-Fi Principal separado por un muro protector del Wi-Fi de Invitados y Smart Home", "Freundliche Zeichnung: Haupt-WLAN durch eine Schutzmauer vom Gäste- und Smart-Home-WLAN getrennt")}">
        <defs>
          <linearGradient id="gwInterBg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0fdf4"/>
            <stop offset="100%" stop-color="#fffbeb"/>
          </linearGradient>
        </defs>
        <rect width="640" height="286" rx="18" fill="url(#gwInterBg1)"/>

        <!-- Left safe lane: Main Home Wi-Fi -->
        <rect x="20" y="24" width="242" height="238" rx="16" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>
        <rect x="34" y="38" width="214" height="34" rx="10" fill="#dcfce7"/>
        <text x="141" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">${t3("Main Home Wi-Fi", "Wi-Fi Principal", "Haupt-WLAN")}</text>

        <!-- Laptop & Phone -->
        <rect x="54" y="96" width="84" height="54" rx="8" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>
        <rect x="62" y="104" width="68" height="36" rx="4" fill="#dbeafe"/>
        <rect x="42" y="150" width="108" height="9" rx="4.5" fill="#475569"/>
        <rect x="174" y="96" width="42" height="64" rx="8" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>
        <rect x="180" y="105" width="30" height="44" rx="4" fill="#dcfce7"/>

        <text x="141" y="188" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${t3("Your Phones & Laptops", "Tus Celulares y Laptops", "Ihre Handys & Laptops")}</text>
        <rect x="38" y="204" width="206" height="40" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
        <text x="141" y="222" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">${t3("✓ Private & Protected", "✓ Privado y Protegido", "✓ Privat & Geschützt")}</text>
        <text x="141" y="237" text-anchor="middle" font-size="10.5" fill="#166534">${t3("Banking, email & work", "Banca, correo y trabajo", "Banking, E-Mail & Arbeit")}</text>

        <!-- Right lane: Guest & Smart-Home (IoT) Wi-Fi -->
        <rect x="378" y="24" width="242" height="238" rx="16" fill="#ffffff" stroke="#d97706" stroke-width="2.4"/>
        <rect x="392" y="38" width="214" height="34" rx="10" fill="#fef3c7"/>
        <text x="499" y="60" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">${t3("Guest / Smart-Home Wi-Fi", "Wi-Fi Invitados / IoT", "Gäste- / IoT-WLAN")}</text>

        <!-- Smart TV, Camera, Plug icons -->
        <rect x="404" y="96" width="74" height="48" rx="7" fill="#f8fafc" stroke="#b45309" stroke-width="2"/>
        <rect x="412" y="103" width="58" height="32" rx="3" fill="#fef3c7"/>
        <rect x="429" y="144" width="24" height="7" rx="3" fill="#b45309"/>

        <circle cx="518" cy="122" r="20" fill="#f8fafc" stroke="#b45309" stroke-width="2"/>
        <circle cx="518" cy="122" r="9" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>

        <rect x="554" y="102" width="38" height="42" rx="8" fill="#f8fafc" stroke="#b45309" stroke-width="2"/>
        <circle cx="573" cy="123" r="6" fill="#f59e0b"/>

        <text x="499" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${t3("TVs, Cameras, Visitors", "TVs, Cámaras, Visitas", "TVs, Kameras, Gäste")}</text>
        <rect x="396" y="204" width="206" height="40" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>
        <text x="499" y="222" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${t3("Internet only — safe box", "Solo internet — aparte", "Nur Internet — separat")}</text>
        <text x="499" y="237" text-anchor="middle" font-size="10.5" fill="#78350f">${t3("Client Isolation ON ✓", "Aislamiento ACTIVO ✓", "Client Isolation EIN ✓")}</text>

        <!-- Center separation wall + shield badge (floats cleanly in center channel) -->
        <line x1="320" y1="30" x2="320" y2="256" stroke="#2563eb" stroke-width="3" stroke-dasharray="7 6"/>
        <rect x="272" y="114" width="96" height="58" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
        <text x="320" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">${t3("ISOLATED", "AISLADO", "GETRENNT")}</text>
        <text x="320" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">${t3("No peeking ✓", "Sin acceso ✓", "Kein Zugriff ✓")}</text>
      </svg>`;
  }

  function svgMalwareDns(dnsId) {
    const catalog = {
      quad9: {
        name: "Quad9",
        primary: "9.9.9.9",
        secondary: "149.112.112.112",
        note: t3("Nonprofit • Blocks malware", "Sin fines de lucro • Bloquea malware", "Gemeinnützig • Blockt Malware")
      },
      "cf-sec": {
        name: "Cloudflare Security",
        primary: "1.1.1.2",
        secondary: "1.0.0.2",
        note: t3("Fast • Blocks malware & scams", "Rápido • Bloquea phishing", "Schnell • Blockt Phishing")
      },
      "cf-family": {
        name: "Cloudflare Family",
        primary: "1.1.1.3",
        secondary: "1.0.0.3",
        note: t3("Blocks malware + adult sites", "Bloquea malware + adultos", "Malware + Jugendschutz")
      }
    };
    const d = catalog[dnsId] || catalog.quad9;
    return `
      <svg class="guided-svg" viewBox="0 0 640 286" role="img" aria-label="${t3(`Typical router DNS screen set to ${d.name} (${d.primary}) blocking phishing websites automatically`, `Pantalla típica de DNS del router usando ${d.name} (${d.primary}) bloqueando sitios falsos automáticamente`, `Typischer Router-DNS-Bildschirm mit ${d.name} (${d.primary}), der Phishing-Seiten automatisch blockiert`)}">
        <defs>
          <linearGradient id="gwInterBg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eff6ff"/>
            <stop offset="100%" stop-color="#f0fdf4"/>
          </linearGradient>
        </defs>
        <rect width="640" height="286" rx="18" fill="url(#gwInterBg2)"/>

        <!-- Left: Router DNS screen -->
        <rect x="24" y="22" width="308" height="242" rx="16" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.4"/>
        <path d="M 24 38 Q 24 22 40 22 L 316 22 Q 332 22 332 38 L 332 58 L 24 58 Z" fill="#dbeafe"/>
        <text x="178" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">${t3("ROUTER → INTERNET / DNS", "ROUTER → INTERNET / DNS", "ROUTER → INTERNET / DNS")}</text>

        <text x="42" y="84" font-size="11.5" font-weight="700" fill="#475569">${t3("Primary DNS", "DNS Primario", "Primärer DNS")}</text>
        <rect x="42" y="92" width="272" height="36" rx="9" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
        <text x="58" y="115" font-size="15.5" font-weight="800" font-family="ui-monospace, monospace" fill="#14532d">${d.primary}</text>
        <text x="298" y="115" text-anchor="end" font-size="12" font-weight="800" fill="#16a34a">✓</text>

        <text x="42" y="152" font-size="11.5" font-weight="700" fill="#475569">${t3("Secondary DNS (Backup)", "DNS Secundario (Respaldo)", "Sekundärer DNS (Reserve)")}</text>
        <rect x="42" y="160" width="272" height="36" rx="9" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.8"/>
        <text x="58" y="183" font-size="15" font-weight="800" font-family="ui-monospace, monospace" fill="#1e3a8a">${d.secondary}</text>

        <rect x="42" y="210" width="272" height="38" rx="10" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.4"/>
        <text x="178" y="227" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">${d.name}</text>
        <text x="178" y="241" text-anchor="middle" font-size="10.5" fill="#475569">${d.note}</text>

        <!-- Right: How safety DNS filters traffic -->
        <rect x="356" y="22" width="260" height="242" rx="16" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
        <text x="486" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${t3("AUTOMATIC SAFETY FILTER", "FILTRO AUTOMÁTICO", "AUTOMATISCHER FILTER")}</text>

        <!-- Blocked bad link -->
        <rect x="374" y="66" width="224" height="72" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
        <circle cx="400" cy="102" r="14" fill="#dc2626"/>
        <path d="M 394 96 L 406 108 M 406 96 L 394 108" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <text x="424" y="96" font-size="12.5" font-weight="800" fill="#991b1b">${t3("Fake Scam Link", "Sitio Falso / Estafa", "Fake-Phishing-Link")}</text>
        <text x="424" y="114" font-size="11" fill="#b91c1c">${t3("Stopped before it loads", "Bloqueado antes de abrir", "Vor dem Laden gestoppt")}</text>

        <!-- Allowed normal sites -->
        <rect x="374" y="152" width="224" height="72" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
        <circle cx="400" cy="188" r="14" fill="#16a34a"/>
        <path d="M 393 188 L 398 193 L 408 182" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="424" y="182" font-size="12.5" font-weight="800" fill="#14532d">${t3("Normal Websites", "Sitios Normales", "Normale Websites")}</text>
        <text x="424" y="200" font-size="11" fill="#166534">${t3("Fast & private as usual", "Rápido y normal", "Schnell & wie gewohnt")}</text>

        <text x="486" y="248" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${t3("Protects every device on your Wi-Fi", "Protege cada equipo en tu Wi-Fi", "Schützt jedes Gerät im WLAN")}</text>
      </svg>`;
  }

  function svgUpnpAlerts() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 286" role="img" aria-label="${t3("Drawing showing UPnP and USB sharing switched OFF in router settings, plus a friendly phone alert when a new device joins Wi-Fi", "Dibujo mostrando UPnP y puertos USB en APAGADO en el router, más una alerta en tu celular cuando se conecta un equipo nuevo", "Zeichnung: UPnP und USB-Freigabe im Router auf AUS plus freundliche Handy-Benachrichtigung bei neuen Geräten")}">
        <rect width="640" height="286" rx="18" fill="#f8fafc"/>

        <!-- Left: Router Advanced switches -->
        <rect x="24" y="22" width="296" height="242" rx="16" fill="#ffffff" stroke="#1e40af" stroke-width="2.4"/>
        <path d="M 24 38 Q 24 22 40 22 L 304 22 Q 320 22 320 38 L 320 58 L 24 58 Z" fill="#eff6ff"/>
        <text x="172" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">${t3("ROUTER → ADVANCED", "ROUTER → AVANZADO", "ROUTER → ERWEITERT")}</text>

        <!-- Switch 1: UPnP OFF -->
        <rect x="40" y="76" width="264" height="68" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
        <text x="54" y="101" font-size="13.5" font-weight="800" fill="#0f172a">UPnP</text>
        <text x="54" y="119" font-size="11" fill="#166534">${t3("Stops apps opening ports", "Impide abrir puertos solos", "Stoppt heimliche Ports")}</text>
        <rect x="234" y="92" width="56" height="28" rx="14" fill="#cbd5e1"/>
        <circle cx="248" cy="106" r="10.5" fill="#ffffff"/>
        <text x="262" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">${t3("OFF ✓", "APAGADO ✓", "AUS ✓")}</text>

        <!-- Switch 2: USB / Media Sharing OFF -->
        <rect x="40" y="158" width="264" height="68" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>
        <text x="54" y="183" font-size="13" font-weight="800" fill="#0f172a">${t3("USB / File Sharing", "Compartir USB", "USB-Freigabe")}</text>
        <text x="54" y="201" font-size="11" fill="#475569">${t3("Turn off if not used", "Apágalo si no lo usas", "Ausschalten falls ungenutzt")}</text>
        <rect x="234" y="174" width="56" height="28" rx="14" fill="#cbd5e1"/>
        <circle cx="248" cy="188" r="10.5" fill="#ffffff"/>
        <text x="262" y="217" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">${t3("OFF ✓", "APAGADO ✓", "AUS ✓")}</text>

        <text x="172" y="250" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">${t3("Fewer hidden doors into your home", "Menos puertas ocultas en tu red", "Weniger versteckte Türen")}</text>

        <!-- Right: Phone notification mockup -->
        <rect x="348" y="18" width="268" height="250" rx="28" fill="#ffffff" stroke="#16a34a" stroke-width="2.6"/>
        <rect x="451" y="28" width="62" height="5" rx="2.5" fill="#cbd5e1"/>
        <rect x="364" y="44" width="236" height="32" rx="9" fill="#f0fdf4"/>
        <text x="482" y="65" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">${t3("NEW-DEVICE ALERTS: ON ✓", "ALERTAS DE EQUIPOS: ON ✓", "GERÄTE-MELDUNG: EIN ✓")}</text>

        <!-- Notification card -->
        <rect x="364" y="92" width="236" height="114" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.8"/>
        <circle cx="388" cy="116" r="11" fill="#2563eb"/>
        <text x="388" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">!</text>
        <text x="408" y="114" font-size="12" font-weight="800" fill="#0f172a">${t3("New device joined Wi-Fi", "Nuevo equipo en tu Wi-Fi", "Neues Gerät im WLAN")}</text>
        <text x="408" y="131" font-size="11" fill="#475569">${t3("“Living Room TV” · Just now", "“TV de la Sala” · Ahora", "„Wohnzimmer-TV“ · Jetzt")}</text>
        <!-- Two calm action buttons -->
        <rect x="378" y="152" width="98" height="34" rx="9" fill="#16a34a"/>
        <text x="427" y="173" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${t3("Allow ✓", "Permitir ✓", "Erlauben ✓")}</text>
        <rect x="488" y="152" width="98" height="34" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="537" y="173" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${t3("Pause", "Pausar", "Pausieren")}</text>

        <text x="482" y="236" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">${t3("Instant peace of mind — zero surprises", "Tranquilidad al instante — sin sorpresas", "Sofortige Übersicht — keine Überraschungen")}</text>
      </svg>`;
  }

  function svgEmailAudit() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 278" role="img" aria-label="${t3("Friendly 3-item email security checklist: no surprise forwarding rules, your own recovery contact, and old connected apps removed", "Lista amigable de 3 revisiones de correo: sin reglas de reenvío ocultas, tu propio contacto de recuperación y apps viejas eliminadas", "Freundliche 3-Punkte-E-Mail-Checkliste: keine fremde Weiterleitung, eigene Wiederherstellung, alte Apps entfernt")}">
        <rect width="640" height="278" rx="18" fill="#eff6ff"/>
        <rect x="44" y="20" width="552" height="238" rx="16" fill="#ffffff" stroke="#2563eb" stroke-width="2.4"/>
        <path d="M 44 36 Q 44 20 60 20 L 580 20 Q 596 20 596 36 L 596 60 L 44 60 Z" fill="#dbeafe"/>
        <text x="320" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">${t3("PRIMARY EMAIL → SECURITY CHECK (3 MINUTES)", "CORREO PRINCIPAL → REVISIÓN DE SEGURIDAD", "HAUPT-E-MAIL → SICHERHEITS-CHECK")}</text>

        <!-- Row 1 -->
        <rect x="64" y="76" width="512" height="48" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8"/>
        <circle cx="90" cy="100" r="12" fill="#16a34a"/>
        <text x="90" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">1</text>
        <text x="114" y="97" font-size="13" font-weight="800" fill="#0f172a">${t3("Auto-Forwarding & Filters", "Reenvío Automático y Filtros", "Weiterleitungen & Filter")}</text>
        <text x="114" y="114" font-size="11" fill="#475569">${t3("Make sure no stranger is silently getting copies of your email", "Revisa que nadie reciba copias ocultas de tu correo", "Prüfen, dass niemand heimlich E-Mail-Kopien erhält")}</text>
        <rect x="466" y="88" width="96" height="24" rx="12" fill="#dcfce7"/>
        <text x="514" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("None ✓", "Ninguno ✓", "Keine ✓")}</text>

        <!-- Row 2 -->
        <rect x="64" y="134" width="512" height="48" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
        <circle cx="90" cy="158" r="12" fill="#2563eb"/>
        <text x="90" y="163" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">2</text>
        <text x="114" y="155" font-size="13" font-weight="800" fill="#0f172a">${t3("Recovery Phone & Active Devices", "Teléfono de Recuperación y Sesiones", "Wiederherstellung & Geräte")}</text>
        <text x="114" y="172" font-size="11" fill="#475569">${t3("Confirm your phone/email and sign out old laptops or phones", "Confirma tus datos y cierra sesión en equipos viejos", "Kontaktdaten prüfen und alte Geräte abmelden")}</text>
        <rect x="466" y="146" width="96" height="24" rx="12" fill="#dbeafe"/>
        <text x="514" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">${t3("Yours ✓", "Tuyos ✓", "Eigene ✓")}</text>

        <!-- Row 3 -->
        <rect x="64" y="192" width="512" height="48" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.8"/>
        <circle cx="90" cy="216" r="12" fill="#d97706"/>
        <text x="90" y="221" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">3</text>
        <text x="114" y="213" font-size="13" font-weight="800" fill="#0f172a">${t3("Connected 3rd-Party Apps", "Apps de Terceros Conectadas", "Verknüpfte Dritt-Apps")}</text>
        <text x="114" y="230" font-size="11" fill="#78350f">${t3("Remove old “Sign in with Google / Apple” apps you forgot about", "Quita apps viejas de “Entrar con Google / Apple” que ya no usas", "Alte „Mit Google/Apple anmelden“-Apps entfernen")}</text>
        <rect x="466" y="204" width="96" height="24" rx="12" fill="#fef3c7"/>
        <text x="514" y="220" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">${t3("Revoke ✓", "Limpiar ✓", "Entfernen ✓")}</text>
      </svg>`;
  }

  function svgOfflineBackup() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 272" role="img" aria-label="${t3("Drawing of a clean unlabeled paper passphrase card stored safely inside a locked home folder", "Dibujo de una tarjeta limpia sin título con tu frase maestra guardada en una carpeta segura en casa", "Zeichnung einer sauberen unbeschrifteten Passphrase-Karte sicher aufbewahrt in einem Heim-Ordner")}">
        <defs>
          <linearGradient id="gwInterBg5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffbeb"/>
            <stop offset="100%" stop-color="#f0fdf4"/>
          </linearGradient>
        </defs>
        <rect width="640" height="272" rx="18" fill="url(#gwInterBg5)"/>

        <!-- Left: Unlabeled Clean Card -->
        <rect x="34" y="34" width="286" height="204" rx="16" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>
        <rect x="52" y="50" width="250" height="30" rx="8" fill="#f0fdf4"/>
        <text x="177" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">${t3("NO TITLE WRITTEN ON CARD ✓", "SIN TÍTULO EN LA TARJETA ✓", "KEIN TITEL AUF DER KARTE ✓")}</text>

        <rect x="52" y="96" width="250" height="44" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
        <text x="177" y="123" text-anchor="middle" font-size="14" font-weight="800" font-family="ui-monospace, monospace" fill="#0f172a">mango-river-lantern-74</text>

        <text x="177" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">${t3("Crystal-clear characters (0 vs O, 1 vs l)", "Letras clarísimas (0 vs O, 1 vs l)", "Eindeutige Zeichen (0 vs O, 1 vs l)")}</text>
        <rect x="52" y="182" width="250" height="38" rx="9" fill="#fffbeb" stroke="#fde68a" stroke-width="1.4"/>
        <text x="177" y="200" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">${t3("Tip: Handwrite or offline label printer", "Tip: A mano o etiquetadora sin Wi-Fi", "Tipp: Handschrift oder Offline-Etikett")}</text>
        <text x="177" y="214" text-anchor="middle" font-size="10" fill="#78350f">${t3("(Skip Wi-Fi printers that cache jobs)", "(Evita impresoras Wi-Fi con memoria)", "(Keine WLAN-Drucker mit Speicher)")}</text>

        <!-- Arrow -->
        <path d="M 332 136 L 372 136" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
        <path d="M 364 126 L 376 136 L 364 146" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Right: Safe / Locked Home Folder -->
        <rect x="392" y="34" width="214" height="204" rx="18" fill="#ffffff" stroke="#1e40af" stroke-width="2.4"/>
        <rect x="444" y="64" width="110" height="82" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
        <circle cx="499" cy="105" r="18" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.4"/>
        <circle cx="499" cy="105" r="6" fill="#1d4ed8"/>
        <text x="499" y="174" text-anchor="middle" font-size="13" font-weight="800" fill="#0f2f6b">${t3("Home Safe / Locked Spot", "Caja Fuerte / Lugar Seguro", "Heim-Safe / Sicherer Ort")}</text>
        <text x="499" y="194" text-anchor="middle" font-size="11" fill="#475569">${t3("100% offline — hackers", "100% fuera de internet —", "100% offline — für Hacker")}</text>
        <text x="499" y="210" text-anchor="middle" font-size="11" fill="#475569">${t3("cannot reach paper!", "¡los hackers no llegan aquí!", "völlig unerreichbar!")}</text>
      </svg>`;
  }

  function svgHomeCheckup() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 278" role="img" aria-label="${t3("Friendly home checkup illustration showing recognized Wi-Fi devices, green Stealth router ports, and email breach check", "Ilustración amigable de revisión en casa: equipos conocidos en Wi-Fi, puertos en verde Stealth y revisión de filtraciones de correo", "Freundliche Heimnetz-Check-Grafik: bekannte WLAN-Geräte, grüne Stealth-Ports und E-Mail-Leck-Prüfung")}">
        <rect width="640" height="278" rx="18" fill="#f0fdf4"/>

        <!-- Left: Devices + ShieldsUP -->
        <rect x="24" y="22" width="286" height="234" rx="16" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>
        <text x="167" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="#166534">${t3("1. HOME WI-FI CHECKUP", "1. REVISIÓN DE TU WI-FI", "1. HEIM-WLAN-CHECK")}</text>

        <rect x="42" y="62" width="250" height="30" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
        <text x="54" y="81" font-size="11.5" font-weight="700" fill="#0f172a">${t3("My Phone", "Mi Celular", "Mein Handy")}</text>
        <text x="278" y="81" text-anchor="end" font-size="11.5" font-weight="800" fill="#16a34a">✓</text>

        <rect x="42" y="98" width="250" height="30" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
        <text x="54" y="117" font-size="11.5" font-weight="700" fill="#0f172a">${t3("Home Laptop", "Laptop de Casa", "Heim-Laptop")}</text>
        <text x="278" y="117" text-anchor="end" font-size="11.5" font-weight="800" fill="#16a34a">✓</text>

        <!-- Mini green Stealth grid -->
        <rect x="42" y="142" width="250" height="96" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.6"/>
        <text x="167" y="162" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">${t3("GRC ShieldsUP! → All Green", "GRC ShieldsUP! → Todo Verde", "GRC ShieldsUP! → Alles Grün")}</text>
        <g fill="#22c55e">
          <rect x="66" y="172" width="16" height="16" rx="3"/><rect x="88" y="172" width="16" height="16" rx="3"/><rect x="110" y="172" width="16" height="16" rx="3"/><rect x="132" y="172" width="16" height="16" rx="3"/><rect x="154" y="172" width="16" height="16" rx="3"/><rect x="176" y="172" width="16" height="16" rx="3"/><rect x="198" y="172" width="16" height="16" rx="3"/><rect x="220" y="172" width="16" height="16" rx="3"/><rect x="242" y="172" width="16" height="16" rx="3"/>
          <rect x="66" y="194" width="16" height="16" rx="3"/><rect x="88" y="194" width="16" height="16" rx="3"/><rect x="110" y="194" width="16" height="16" rx="3"/><rect x="132" y="194" width="16" height="16" rx="3"/><rect x="154" y="194" width="16" height="16" rx="3"/><rect x="176" y="194" width="16" height="16" rx="3"/><rect x="198" y="194" width="16" height="16" rx="3"/><rect x="220" y="194" width="16" height="16" rx="3"/><rect x="242" y="194" width="16" height="16" rx="3"/>
        </g>
        <text x="167" y="228" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${t3("“Stealth” = invisible to strangers", "“Stealth” = invisible desde afuera", "„Stealth“ = von außen unsichtbar")}</text>

        <!-- Right: Have I Been Pwned -->
        <rect x="330" y="22" width="286" height="234" rx="16" fill="#ffffff" stroke="#2563eb" stroke-width="2.4"/>
        <text x="473" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">${t3("2. EMAIL BREACH CHECK", "2. REVISAR FILTRACIONES", "2. E-MAIL-LECK-CHECK")}</text>

        <rect x="348" y="70" width="250" height="38" rx="10" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.8"/>
        <text x="364" y="94" font-size="12.5" font-family="ui-monospace, monospace" fill="#334155">you@email.com</text>
        <rect x="526" y="76" width="64" height="26" rx="8" fill="#2563eb"/>
        <text x="558" y="93" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${t3("Check", "Buscar", "Prüfen")}</text>

        <rect x="348" y="126" width="250" height="112" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
        <text x="473" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e40af">haveibeenpwned.com</text>
        <text x="473" y="174" text-anchor="middle" font-size="11" fill="#334155">${t3("Shows if an old website leaked", "Muestra si algún sitio viejo filtró", "Zeigt, ob eine alte Website")}</text>
        <text x="473" y="191" text-anchor="middle" font-size="11" fill="#334155">${t3("your email in the past.", "tu correo en el pasado.", "Ihre E-Mail verloren hat.")}</text>
        <text x="473" y="218" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("✓ 100% free & read-only", "✓ 100% gratis y sin instalar nada", "✓ 100% kostenlos & risikofrei")}</text>
      </svg>`;
  }

  function svgOutageBuffer() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 276" role="img" aria-label="${t3("Calm 4-part offline readiness diagram: backup bank and private cash, offline records, 3 to 7 day home buffer, and pausing before clicking outage links", "Diagrama tranquilo de preparación sin internet: banco de respaldo y efectivo privado, documentos impresos, reservas para 3 a 7 días y pausa ante enlaces falsos", "Ruhige 4-Teile-Vorsorge-Grafik: Zweitbank & Bargeld, Offline-Unterlagen, 3-bis-7-Tage-Vorrat und Pause vor Ausfall-Links")}">
        <rect width="640" height="276" rx="18" fill="#fffbeb"/>

        <!-- Tile 1 -->
        <rect x="24" y="22" width="286" height="108" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
        <circle cx="58" cy="76" r="20" fill="#dbeafe"/>
        <text x="58" y="82" text-anchor="middle" font-size="17" font-weight="800" fill="#1d4ed8">$</text>
        <text x="90" y="64" font-size="13" font-weight="800" fill="#0f172a">${t3("2 Banks + Modest Cash", "2 Bancos + Efectivo", "2 Banken + Bargeld")}</text>
        <text x="90" y="83" font-size="11" fill="#475569">${t3("Backup card if one bank is down", "Tarjeta extra si falla un banco", "Zweitkarte bei Bank-Ausfall")}</text>
        <text x="90" y="99" font-size="10.5" font-weight="700" fill="#1d4ed8">${t3("Keep home cash strictly private", "Mantén el efectivo en secreto", "Bargeld streng privat halten")}</text>

        <!-- Tile 2 -->
        <rect x="330" y="22" width="286" height="108" rx="14" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
        <circle cx="364" cy="76" r="20" fill="#dcfce7"/>
        <text x="364" y="82" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">PDF</text>
        <text x="396" y="64" font-size="13" font-weight="800" fill="#0f172a">${t3("Offline Key Records", "Copias Fuera de Línea", "Offline-Unterlagen")}</text>
        <text x="396" y="83" font-size="11" fill="#475569">${t3("Recent statements & phone #s", "Estados de cuenta y teléfonos", "Kontoauszüge & Notfallnummern")}</text>
        <text x="396" y="99" font-size="10.5" font-weight="700" fill="#15803d">${t3("Saved in a safe or backup drive", "En caja fuerte o disco cifrado", "Im Safe oder verschlüsselt")}</text>

        <!-- Tile 3 -->
        <rect x="24" y="146" width="286" height="108" rx="14" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
        <circle cx="58" cy="200" r="20" fill="#ccfbf1"/>
        <text x="58" y="206" text-anchor="middle" font-size="16" font-weight="800" fill="#0f766e">3-7d</text>
        <text x="90" y="188" font-size="13" font-weight="800" fill="#0f172a">${t3("3–7 Day Home Buffer", "Reserva de 3–7 Días", "3–7 Tage Hausvorrat")}</text>
        <text x="90" y="207" font-size="11" fill="#475569">${t3("Water, food, meds, power bank", "Agua, comida, medicinas, batería", "Wasser, Vorrat, Powerbank")}</text>
        <text x="90" y="223" font-size="10.5" font-weight="700" fill="#0f766e">${t3("Helps in storms & outages alike", "Útil en tormentas o apagones", "Hilft bei Sturm & Ausfall")}</text>

        <!-- Tile 4 -->
        <rect x="330" y="146" width="286" height="108" rx="14" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
        <circle cx="364" cy="200" r="20" fill="#fef3c7"/>
        <text x="364" y="206" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">10s</text>
        <text x="396" y="188" font-size="13" font-weight="800" fill="#0f172a">${t3("Beat the Urgency Trap", "Evita Enlaces Urgentes", "Hektik-Falle stoppen")}</text>
        <text x="396" y="207" font-size="11" fill="#475569">${t3("Ignore fake “account restored”", "Ignora avisos falsos por SMS", "Fake-SMS einfach ignorieren")}</text>
        <text x="396" y="223" font-size="10.5" font-weight="700" fill="#b45309">${t3("Pause 10s • Type URL yourself", "Pausa 10s • Escribe la web tú", "10s Pause • URL selbst tippen")}</text>
      </svg>`;
  }

  function svgInterCelebration() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 240" role="img" aria-label="${t3("Blue and gold double security shield celebrating your Intermediate security progress", "Escudo azul y dorado celebrando tu avance en el nivel Intermedio", "Blau-goldenes Sicherheitsschild als Feier Ihres Fortgeschrittenen-Fortschritts")}">
        <defs>
          <linearGradient id="gwBgInterDone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eff6ff"/>
            <stop offset="100%" stop-color="#fefce8"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" rx="18" fill="url(#gwBgInterDone)"/>
        <circle cx="320" cy="112" r="76" fill="#dbeafe"/>
        <path d="M 320 44 L 380 68 L 380 116 C 380 152 354 177 320 190 C 286 177 260 152 260 116 L 260 68 Z" fill="#1d4ed8" stroke="#f59e0b" stroke-width="4"/>
        <path d="M 294 116 L 312 134 L 350 94" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="192" cy="76" r="7" fill="#f59e0b" opacity="0.85"/>
        <circle cx="450" cy="84" r="6" fill="#22c55e" opacity="0.85"/>
        <circle cx="222" cy="166" r="5" fill="#60a5fa" opacity="0.85"/>
        <circle cx="424" cy="164" r="7" fill="#f59e0b" opacity="0.8"/>
        <text x="320" y="218" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">${t3("Level 2 Shield Active — Calm, Strong & Resilient!", "¡Escudo Nivel 2 Activo — Tranquilo y Resiliente!", "Stufe-2-Schutz aktiv — ruhig, stark & krisenfest!")}</text>
      </svg>`;
  }

  // ---------- 9 GUIDED SCREENS ----------

  function getSteps() {
    const own = state.routerPath === "own";
    return [
      {
        id: "router-meet",
        phase: t3("Part 1 of 4 • Your Home Internet", "Parte 1 de 4 • Internet de tu Casa", "Teil 1 von 4 • Ihr Heim-Internet"),
        title: t3("Meet your home router (no rush)", "Conoce tu router (sin apuros)", "Lernen Sie Ihren Router kennen (ganz ohne Eile)"),
        body: t3(
          "We’ll start with the small box that brings Wi-Fi into your home. Locking this one box protects every phone, TV, and computer in your house at once.",
          "Empezamos con la pequeña caja que trae Wi-Fi a tu casa. Proteger esta sola caja cuida todos tus celulares, televisores y computadoras al mismo tiempo.",
          "Wir beginnen mit der kleinen Box, die WLAN in Ihr Haus bringt. Wenn diese eine Box abgesichert ist, sind jedes Handy, jeder Fernseher und jeder Computer gleichzeitig geschützt."
        ),
        svg: svgRouterMeet(),
        whatIsTitle: t3("Wait — what is a router?", "Espera — ¿qué es exactamente un router?", "Moment — was genau ist ein Router?"),
        whatIsBody: t3(
          "Think of a router like the <strong>front door and mailroom</strong> for your home’s internet. It takes internet from the wall cable and shares it wirelessly (Wi-Fi) to your devices. It’s usually a small white or black box with blinking lights plugged into the wall.",
          "Piensa en un router como la <strong>puerta principal y el buzón</strong> del internet de tu casa. Recibe el internet desde el cable de la pared y lo reparte de forma inalámbrica (Wi-Fi) a tus dispositivos. Normalmente es una cajita blanca o negra con luces pequeñas cerca de un tomacorriente.",
          "Stellen Sie sich einen Router wie die <strong>Haustür und Poststelle</strong> für Ihr Internet vor. Er empfängt das Internet über das Wandkabel und verteilt es drahtlos (WLAN) an Ihre Geräte — meist eine kleine weiße oder schwarze Box mit Leuchten neben einer Steckdose."
        ),
        hasRouterChoice: true,
        undoText: t3(
          "Nothing has been changed yet. You can switch paths, close this tab, or pause anytime — your spot stays saved privately in your browser.",
          "Todavía no hemos cambiado nada. Puedes cambiar de opción, cerrar esta página o descansar cuando quieras — tu lugar se guarda solo.",
          "Bisher wurde noch nichts geändert. Sie können jederzeit wechseln, den Tab schließen oder pausieren — Ihre Stelle bleibt privat im Browser gespeichert."
        ),
        ctaLabel: t3("Got it — Next Step →", "Listo — Siguiente Paso →", "Verstanden — Nächster Schritt →")
      },
      own
        ? {
            id: "router-prep",
            phase: t3("Part 1 of 4 • Your Home Internet", "Parte 1 de 4 • Internet de tu Casa", "Teil 1 von 4 • Ihr Heim-Internet"),
            title: t3("Plug your new router into the wall cable", "Conecta tu router nuevo al cable de la pared", "Schließen Sie Ihren neuen Router ans Wandkabel an"),
            body: t3(
              "Unplug your old ISP box (keep it nearby just in case), click the wall Ethernet cable into your new router’s <strong>WAN / Internet</strong> port, and plug in its power cord.",
              "Desenchufa la caja vieja del proveedor (guárdala cerca por si quieres volver atrás), enchufa el cable de internet de la pared en el puerto <strong>WAN / Internet</strong> de tu router nuevo, y conéctalo a la corriente.",
              "Stecken Sie die alte Anbieter-Box ab (legen Sie sie griffbereit daneben), stecken Sie das Internet-Wandkabel in den <strong>WAN / Internet</strong>-Anschluss Ihres neuen Routers und schließen Sie den Strom an."
            ),
            svg: svgOwnRouterPlug(),
            whatIsTitle: t3("What if my wall cable screws on (coax) or is thin fiber?", "¿Qué pasa si mi cable de pared es de rosca (coaxial) o fibra?", "Was, wenn mein Wandkabel geschraubt (Koax) oder Glasfaser ist?"),
            whatIsBody: t3(
              "No problem at all! Leave your ISP’s modem plugged into the wall and connect one Ethernet cable from its Port 1 into your new router’s WAN port (later you can request <em>Bridge Mode</em>). Or go Back and start with the ISP router path today.",
              "¡No hay problema! Deja el módem del proveedor conectado a la pared y pon un solo cable de red desde su Puerto 1 hacia el puerto WAN de tu router nuevo (luego puedes pedir <em>Modo Puente</em>). Si prefieres empezar asegurando la caja del proveedor hoy, vuelve atrás y elige la opción del router del proveedor.",
              "Gar kein Problem! Lassen Sie das Anbieter-Modem an der Wand und verbinden Sie ein Ethernet-Kabel von Port 1 zum WAN-Port Ihres neuen Routers (später können Sie <em>Bridge-Modus</em> anfordern). Oder gehen Sie zurück und starten heute mit der Anbieter-Box."
            ),
            undoText: t3(
              "<strong>Instant rollback:</strong> If the internet doesn’t connect, unplug your new router and plug the wall cable straight back into your old ISP box. Your original Wi-Fi returns in about 2 minutes.",
              "<strong>Reversión instantánea:</strong> Si el internet no conecta, simplemente desenchufa tu router nuevo y vuelve a conectar el cable de la pared a tu caja vieja del proveedor. En 2 minutos regresa tu Wi-Fi original.",
              "<strong>Sofortige Rückkehr:</strong> Falls kein Internet ankommt, stecken Sie den neuen Router einfach wieder ab und das Wandkabel zurück in die alte Anbieter-Box. In ca. 2 Minuten ist Ihr altes WLAN zurück."
            ),
            ctaLabel: t3("It’s plugged in — Next →", "Ya lo enchufé — Siguiente →", "Angeschlossen — Weiter →")
          }
        : {
            id: "router-prep",
            phase: t3("Part 1 of 4 • Your Home Internet", "Parte 1 de 4 • Internet de tu Casa", "Teil 1 von 4 • Ihr Heim-Internet"),
            title: t3("Find the factory sticker on your router", "Encuentra la calcomanía de fábrica en tu router", "Finden Sie den Werks-Aufkleber auf Ihrem Router"),
            body: t3(
              "Without unplugging anything, peek at the bottom or back of your router (tip: snap a quick photo with your phone so you can zoom in comfortably). Look for 3 items: the <strong>IP address</strong>, <strong>username</strong>, and <strong>admin password</strong>.",
              "Sin desconectar nada, mira debajo o detrás de tu router (puedes tomarle una foto con tu celular para leerla cómodo sin agacharte). Busca tres datos: la <strong>dirección IP</strong>, el <strong>usuario</strong> y la <strong>contraseña de administrador</strong>.",
              "Ohne etwas abzustecken, schauen Sie unter oder hinter Ihren Router (Tipp: Machen Sie kurz ein Handyfoto, damit Sie bequem heranzoomen können). Suchen Sie 3 Angaben: <strong>IP-Adresse</strong>, <strong>Benutzername</strong> und <strong>Admin-Passwort</strong>."
            ),
            svg: svgRouterSticker(),
            whatIsTitle: t3("What if there’s no sticker or it’s hard to read?", "¿Qué hago si no encuentro la calcomanía o está borrosa?", "Was, wenn kein Aufkleber da oder er schwer lesbar ist?"),
            whatIsBody: t3(
              "Don’t worry at all. If you use <strong>Starlink</strong>, there’s no sticker needed — everything lives inside the Starlink App. On <strong>Tigo</strong>, <strong>+Móvil</strong>, or most cable/fiber boxes, the address is almost always <code>192.168.0.1</code>, <code>192.168.1.1</code>, or <code>192.168.100.1</code>.",
              "No te preocupes. Si usas <strong>Starlink</strong>, no necesitas calcomanía — todo se hace desde la App de Starlink. En <strong>Tigo</strong> o <strong>+Móvil</strong>, la dirección casi siempre es <code>192.168.0.1</code>, <code>192.168.1.1</code> o <code>192.168.100.1</code> (y puedes ver ejemplos exactos en <a href='configure-isp.html'>Configurar Router del Proveedor</a>).",
              "Keine Sorge. Bei <strong>Starlink</strong> brauchen Sie keinen Aufkleber — alles läuft in der Starlink-App. Bei <strong>Tigo</strong> und <strong>+Móvil</strong> lautet die Adresse fast immer <code>192.168.0.1</code>, <code>192.168.1.1</code> oder <code>192.168.100.1</code> (genaue Beispiele unter <a href='configure-isp.html'>Anbieter-Router absichern</a>)."
            ),
            undoText: t3(
              "You’re only reading the sticker — nothing on your Wi-Fi changes. (If you took a phone photo of the sticker, you can delete the photo after we finish.)",
              "Solo estás mirando la etiqueta — nada cambia en tu Wi-Fi. (Si tomaste una foto en tu celular, puedes borrarla después de terminar.)",
              "Sie lesen nur den Aufkleber ab — an Ihrem WLAN ändert sich nichts. (Ein Handyfoto des Aufklebers können Sie hinterher einfach löschen.)"
            ),
            ctaLabel: t3("Found it — Next →", "Ya ubiqué los datos — Siguiente →", "Gefunden — Weiter →")
          },
      own
        ? {
            id: "router-login",
            phase: t3("Part 1 of 4 • Your Home Internet", "Parte 1 de 4 • Internet de tu Casa", "Teil 1 von 4 • Ihr Heim-Internet"),
            title: t3("Open your new router’s phone app", "Abre la app de tu router nuevo", "Öffnen Sie die Handy-App Ihres neuen Routers"),
            body: t3(
              "Wait 2 minutes for the lights to turn steady, open the router’s official phone app (such as <strong>UniFi</strong> or <strong>Firewalla</strong>), and follow its prompts to set a <strong>new Wi-Fi name</strong> and <strong>strong password</strong>.",
              "Espera 2 minutos a que las luces queden estables, abre la app del fabricante (como <strong>UniFi</strong> o <strong>Firewalla</strong>) y sigue sus pantallas para crear un <strong>nombre nuevo de Wi-Fi</strong> y una <strong>contraseña fuerte</strong>.",
              "Warten Sie 2 Minuten, bis die Lampen ruhig leuchten, öffnen Sie die offizielle App (z. B. <strong>UniFi</strong> oder <strong>Firewalla</strong>) und legen Sie einen <strong>neuen WLAN-Namen</strong> samt <strong>starkem Passwort</strong> fest."
            ),
            svg: svgOwnRouterApp(),
            whatIsTitle: t3("What makes a Wi-Fi password both strong and easy?", "¿Qué hace que una contraseña de Wi-Fi sea fuerte y fácil?", "Was macht ein WLAN-Passwort stark und trotzdem einfach?"),
            whatIsBody: t3(
              "Pick 4 random words with a number (like <code>mango-river-lantern-74</code>). It’s easy to type on a TV or phone, yet virtually impossible for anyone to guess.",
              "Usa 4 palabras al azar separadas por guiones y un número (como <code>mango-rio-farol-74</code>). Es muy fácil de escribir en tu televisor o celular, pero casi imposible de adivinar para un atacante.",
              "Wählen Sie 4 zufällige Wörter mit Bindestrichen und einer Zahl (z. B. <code>mango-fluss-laterne-74</code>). Leicht am Fernseher oder Handy einzutippen, aber praktisch unknackbar."
            ),
            undoText: t3(
              "If anything goes sideways during setup, hold the tiny recessed <strong>Reset</strong> pinhole on the back with a paperclip for 10 seconds to start fresh cleanly.",
              "Si cometes un error durante la configuración, mantén presionado el pequeño botón hundido de <strong>Reset</strong> atrás con un clip por 10 segundos para empezar de cero limpiamente.",
              "Falls bei der Einrichtung etwas schiefgeht, drücken Sie das kleine <strong>Reset</strong>-Loch hinten mit einer Büroklammer 10 Sekunden lang, um sauber neu zu starten."
            ),
            ctaLabel: t3("Done — Next →", "Listo — Siguiente →", "Erledigt — Weiter →")
          }
        : {
            id: "router-login",
            phase: t3("Part 1 of 4 • Your Home Internet", "Parte 1 de 4 • Internet de tu Casa", "Teil 1 von 4 • Ihr Heim-Internet"),
            title: t3("OK, now log into your router", "Ahora entra a tu router desde tu navegador", "Jetzt im Browser beim Router anmelden"),
            body: t3(
              "While connected to your <strong>home Wi-Fi</strong> (check that your phone shows the Wi-Fi icon, not 5G/LTE cellular data), open Chrome, Safari, or Edge and type the router IP address into the <strong>very top address bar</strong> (as drawn below). Then sign in with your sticker username &amp; password. <em>Calm note: if your browser shows “Not Secure” or “Connection is not private” on <code>192.168.x.x</code>, that’s 100% normal inside your own home — click <strong>Advanced → Proceed</strong>.</em>",
              "Mientras estás conectado al <strong>Wi-Fi de tu casa</strong> (revisa que tu celular muestre el ícono de Wi-Fi y no datos 5G/LTE), abre Chrome, Safari o Edge y escribe la dirección IP en la <strong>barra superior</strong> (como muestra el dibujo). Luego inicia sesión con el usuario y clave de tu calcomanía. <em>Dato tranquilo: si el navegador dice “No es seguro” o “La conexión no es privada” en <code>192.168.x.x</code>, es 100% normal dentro de tu casa — toca <strong>Avanzado → Continuar</strong>.</em>",
              "Während Sie mit Ihrem <strong>Heim-WLAN</strong> verbunden sind (prüfen Sie, dass das WLAN-Symbol sichtbar ist, nicht 5G/LTE), öffnen Sie Chrome, Safari oder Edge und tippen die IP-Adresse in die <strong>oberste Adresszeile</strong> ein (siehe Zeichnung). Melden Sie sich mit den Aufkleber-Daten an. <em>Beruhigender Hinweis: Zeigt der Browser bei <code>192.168.x.x</code> „Nicht sicher“ oder „Verbindung nicht privat“, ist das im eigenen Haus völlig normal — klicken Sie auf <strong>Erweitert → Weiter</strong>.</em>"
            ),
            warnNote: t3(
              "<strong>&#9888;&#65039; Important rule:</strong> That exception is <em>only</em> for your router’s private <code>192.168.x.x</code> address. If you ever see <strong>“Your connection is not private”</strong> on a real website (like your bank or email), <strong>STOP and close the tab immediately — never click Proceed.</strong>",
              "<strong>&#9888;&#65039; Regla importante:</strong> Esa excepción es <em>solo</em> para la dirección interna <code>192.168.x.x</code> de tu router. Si alguna vez ves <strong>“La conexión no es privada”</strong> en un sitio real (como tu banco o correo), <strong>DETENTE y cierra la pestaña al instante — nunca toques Continuar.</strong>",
              "<strong>&#9888;&#65039; Wichtige Regel:</strong> Diese Ausnahme gilt <em>nur</em> für die private Router-Adresse <code>192.168.x.x</code>. Erscheint <strong>„Ihre Verbindung ist nicht privat“</strong> jemals auf einer echten Website (z. B. Bank oder E-Mail), <strong>SOFORT STOPPEN und den Tab schließen — niemals auf Weiter klicken.</strong>"
            ),
            svg: svgBrowserIp(state.selectedIp),
            hasIpPicker: true,
            whatIsTitle: t3("What is a number like 192.168.0.1?", "¿Qué es un número como 192.168.0.1?", "Was ist eine Zahl wie 192.168.0.1?"),
            whatIsBody: t3(
              "It’s simply your router’s <strong>private house number</strong> inside your own home. It’s not a public website — it only opens when you’re on your own Wi-Fi and shows your router’s private settings screen.",
              "Es simplemente el <strong>número de puerta interno</strong> de tu router dentro de tu propia casa. No es una página pública de internet — solo funciona cuando estás conectado a tu red de casa y te deja ver los ajustes de tu caja.",
              "Das ist einfach die <strong>interne Hausnummer</strong> Ihres Routers in Ihrem eigenen Zuhause. Es ist keine öffentliche Website — sie öffnet sich nur in Ihrem Heim-WLAN und zeigt Ihr privates Router-Menü."
            ),
            undoText: t3(
              "Opening this page and signing in changes zero settings. If you feel tired or unsure, simply close the browser tab — your Wi-Fi stays completely untouched.",
              "Abrir esta página e iniciar sesión es 100% de solo lectura — no cambia nada. Si te sientes cansado, puedes cerrar la pestaña y tu Wi-Fi seguirá igual.",
              "Das Öffnen und Anmelden verändert noch keinerlei Einstellungen. Wenn Sie pausieren möchten, schließen Sie einfach den Tab — Ihr WLAN bleibt unverändert."
            ),
            ctaLabel: t3("I’m logged in — Next →", "Ya entré — Siguiente →", "Angemeldet — Weiter →")
          },
      {
        id: "router-switches",
        phase: t3("Part 1 of 4 • Your Home Internet", "Parte 1 de 4 • Internet de tu Casa", "Teil 1 von 4 • Ihr Heim-Internet"),
        title: t3("Flip just 3 simple safety switches", "Activa solo 3 cambios sencillos en tu router", "Nur 3 einfache Sicherheits-Schalter umlegen"),
        body: (() => {
          const adminPwdTip = `<span class="router-tip" tabindex="0" role="button" aria-expanded="false">${t3("Admin password", "contraseña de administrador", "Admin-Passwort")}<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>${t3("What Makes a Strong Router Admin Password?", "¿Cómo Debe Ser la Contraseña de Administrador?", "Was macht ein starkes Admin-Passwort aus?")}</strong><ul><li><strong>${t3("ISP router sweet spot (14–16 chars):", "Largo ideal en routers (14–16 caract.):", "Ideal für Anbieter-Router (14–16 Zeichen):")}</strong> ${t3("Use uppercase + lowercase + numbers + <strong>1–2 simple symbols</strong> (<code>! @ - _</code>) so strict “Weak” meters turn green while avoiding silent 15/16-char truncation. (UniFi allows 12–128 chars; Firewalla uses app pairing.)", "Usa mayúsculas + minúsculas + números + <strong>1–2 símbolos simples</strong> (<code>! @ - _</code>) para que no marque “Débil” ni se recorte a 15/16 caracteres. (UniFi acepta 12–128; Firewalla usa app vinculada.)", "Groß-/Kleinbuchstaben + Zahlen + <strong>1–2 einfache Symbole</strong> (<code>! @ - _</code>) — verhindert „Schwach“-Warnungen und stille 15/16-Zeichen-Kürzung. (UniFi: 12–128; Firewalla: App-Kopplung.)")}</li><li><strong>${t3("Avoid tricky symbols:", "Evita símbolos conflictivos:", "Kritische Zeichen meiden:")}</strong> ${t3("Skip spaces and <code>&lt; &gt; &quot; ' &amp; \\ $</code>.", "Evita espacios y <code>&lt; &gt; &quot; ' &amp; \\ $</code>.", "Keine Leerzeichen oder <code>&lt; &gt; &quot; ' &amp; \\ $</code>.")}</li><li><strong>${t3("Never reuse Wi-Fi &amp; watch Save → Apply:", "Nunca repitas Wi-Fi y revisa Guardar → Aplicar:", "Nicht wie WLAN &amp; Speichern → Übernehmen:")}</strong> ${t3("Save it in your vault first, and watch for a second <strong>Apply</strong> button after clicking Save!", "Guárdala en tu bóveda primero y revisa si hay un segundo botón <strong>Aplicar</strong> después de Guardar.", "Zuerst im Tresor sichern und auf einen zweiten <strong>Übernehmen</strong>-Knopf nach Speichern achten!")}</li></ul></span></span>`;
          return own
            ? t3(
                `Inside your new router’s app, confirm 3 calm settings: (1) a unique ${adminPwdTip}, (2) <strong>WPA2/WPA3</strong> Wi-Fi security, and (3) <strong>Automatic Updates</strong> ON (with Remote Management OFF). <em>Calm heads-up: right after saving a new Wi-Fi password, your devices will disconnect briefly — the next screen walks you right through reconnecting.</em> <a href='configure-router.html'>See full router guide →</a>`,
                `En la app de tu router nuevo, verifica 3 cosas tranquilas: (1) tienes una ${adminPwdTip} única, (2) tu Wi-Fi usa seguridad <strong>WPA2/WPA3</strong>, y (3) las <strong>Actualizaciones Automáticas</strong> están ENCENDIDAS (y Administración Remota APAGADA). <em>Aviso tranquilo: al guardar tu clave Wi-Fi nueva, tus equipos se desconectarán un momento — en la siguiente pantalla los reconectamos.</em> <a href='configure-router.html'>Ver guía detallada del router →</a>`,
                `Prüfen Sie in der App Ihres neuen Routers 3 einfache Punkte: (1) eigenes ${adminPwdTip}, (2) <strong>WPA2/WPA3</strong> WLAN-Verschlüsselung und (3) <strong>Automatische Updates</strong> auf EIN (Fernverwaltung AUS). <em>Hinweis: Nach dem Speichern eines neuen WLAN-Passworts trennen sich Ihre Geräte kurz — der nächste Schritt zeigt das Neuverbinden.</em> <a href='configure-router.html'>Zur ausführlichen Router-Anleitung →</a>`
              )
            : t3(
                `Ignore every complicated menu — do these 3 switches <strong>in this calm order</strong> (clicking <strong>Save / Apply</strong> after each): <strong>(1)</strong> replace the factory ${adminPwdTip}, <strong>(2)</strong> turn OFF Remote Management &amp; WPS, and <strong>(3)</strong> change your <strong>Wi-Fi password LAST</strong> (because changing Wi-Fi drops your connection briefly — the next screen walks you right through reconnecting). <a href='configure-isp.html'>See exact Tigo, +Móvil &amp; Starlink screens →</a>`,
                `Ignora todos los menús complicados — haz estos 3 cambios <strong>en este orden</strong> (tocando <strong>Guardar / Aplicar</strong> en cada uno): <strong>(1)</strong> cambia la ${adminPwdTip} de fábrica, <strong>(2)</strong> apaga Administración Remota y WPS, y <strong>(3)</strong> cambia tu <strong>contraseña de Wi-Fi AL FINAL</strong> (porque cambiar el Wi-Fi desconecta tus equipos un momento; en la siguiente pantalla los reconectamos). <a href='configure-isp.html'>Ver pantallas exactas de Tigo, +Móvil y Starlink →</a>`,
                `Ignorieren Sie alle komplizierten Menüs — ändern Sie diese 3 Punkte <strong>in dieser Reihenfolge</strong> (nach jedem <strong>Speichern / Übernehmen</strong>): <strong>(1)</strong> Werks-${adminPwdTip} ändern, <strong>(2)</strong> Fernverwaltung &amp; WPS auf AUS, und <strong>(3)</strong> das <strong>WLAN-Passwort ZULETZT</strong> ändern (danach trennen sich die Geräte kurz — der nächste Schritt zeigt das Neuverbinden). <a href='configure-isp.html'>Genaue Tigo-, +Móvil- &amp; Starlink-Ansichten →</a>`
              );
        })(),
        svg: svgRouterSwitches(own),
        adminPwdTitle: t3(
          "What kind of password should replace the default Admin Password?",
          "¿Qué tipo de contraseña segura debe reemplazar la de Administrador?",
          "Welche Art von Passwort sollte das Werks-Admin-Passwort ersetzen?"
        ),
        adminPwdBody: t3(
          `<ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:6px;">
            <li><strong>ISP router sweet spot (14–16 random characters):</strong> Use uppercase + lowercase + numbers + <strong>1–2 simple symbols</strong> (<code>! @ - _</code>). This satisfies strict router strength meters (so it won’t warn “Weak”) while staying safely below silent 15/16-character truncation caps on Huawei, Sercomm, and Arris boxes. <em>(Own routers like Ubiquiti UniFi accept 12–128 chars; Firewalla uses paired app auth instead of a static web password.)</em></li>
            <li><strong>Avoid tricky symbols:</strong> Skip spaces and <code>&lt; &gt; &quot; ' &amp; \\ $</code>. Check <a href="configure-isp.html">Configuring ISP Router</a> for your exact model’s password advisory (including Hitron’s Wi-Fi-mirrored <code>cusadmin</code> quirk).</li>
            <li><strong>Never reuse your Wi-Fi password:</strong> Guests and smart TVs get your Wi-Fi password; only <em>you</em> should ever have the Admin Password.</li>
            <li><strong>Save first &amp; watch for two-step Save → Apply:</strong> Store it in your password manager before clicking Save, and check if your router shows a second <strong>Apply</strong> button on the next screen (forgetting Apply can silently revert it!).</li>
          </ul>`,
          `<ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:6px;">
            <li><strong>Largo ideal en routers del proveedor (14–16 caracteres al azar):</strong> Usa mayúsculas + minúsculas + números + <strong>1–2 símbolos simples</strong> (<code>! @ - _</code>). Así pasa los medidores estrictos (evita el aviso “Débil”) y no se recorta en equipos Huawei, Sercomm o Arris con límite de 15/16 caracteres. <em>(Routers propios como UniFi aceptan 12–128 caracteres; Firewalla usa app vinculada.)</em></li>
            <li><strong>Evita símbolos conflictivos:</strong> Omite espacios y <code>&lt; &gt; &quot; ' &amp; \\ $</code>. Revisa <a href="configure-isp.html">Configurar Router del Proveedor</a> para ver el aviso exacto de tu modelo.</li>
            <li><strong>Nunca repitas tu clave de Wi-Fi:</strong> Las visitas y televisores usan tu Wi-Fi; solo <em>tú</em> debes tener la Contraseña de Administrador.</li>
            <li><strong>Guárdala primero y revisa Guardar → Aplicar:</strong> Guárdala en tu bóveda antes de tocar Guardar, y verifica si aparece un segundo botón <strong>Aplicar</strong> en la pantalla siguiente (si no lo tocas, algunos routers revierten a la clave vieja).</li>
          </ul>`,
          `<ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:6px;">
            <li><strong>Optimal für Anbieter-Router (14–16 zufällige Zeichen):</strong> Nutzen Sie Groß-/Kleinbuchstaben + Zahlen + <strong>1–2 einfache Symbole</strong> (<code>! @ - _</code>). So vermeiden Sie „Schwach“-Warnungen und bleiben sicher unter stillen 15/16-Zeichen-Limits bei Huawei, Sercomm oder Arris. <em>(Eigene Router wie UniFi erlauben 12–128 Zeichen; Firewalla nutzt App-Kopplung.)</em></li>
            <li><strong>Kritische Zeichen meiden:</strong> Keine Leerzeichen und kein <code>&lt; &gt; &quot; ' &amp; \\ $</code>. Auf <a href="configure-isp.html">Anbieter-Router absichern</a> finden Sie die genauen Regeln für Ihr Modell.</li>
            <li><strong>Niemals dasselbe wie Ihr WLAN-Passwort:</strong> Gäste und Fernseher kennen Ihr WLAN; nur <em>Sie</em> sollten das Admin-Passwort haben.</li>
            <li><strong>Zuerst sichern &amp; auf 2-Schritt Speichern → Übernehmen achten:</strong> Erst im Passwort-Manager speichern, dann prüfen, ob nach „Speichern“ noch ein zweiter <strong>Übernehmen / Apply</strong>-Knopf nötig ist!</li>
          </ul>`
        ),
        whatIsTitle: t3("What do WPS and Remote Management mean?", "¿Qué significan WPS y Administración Remota?", "Was bedeuten WPS und Fernverwaltung?"),
        whatIsBody: t3(
          "<strong>Remote Management</strong> lets someone log into your router from outside your home over the internet (turning it OFF locks that outside door). <strong>WPS</strong> is an older push-button shortcut with a weak PIN — turning it OFF won’t hurt your normal Wi-Fi.",
          "<strong>Administración Remota</strong> permite entrar a tu router desde fuera de tu casa por internet (apagarlo cierra esa puerta). <strong>WPS</strong> es un botón viejo de conexión rápida con un PIN fácil de adivinar — apagarlo no afecta tu Wi-Fi normal.",
          "<strong>Fernverwaltung (Remote Management)</strong> erlaubt das Anmelden am Router von außen über das Internet (AUS schließt diese Tür). <strong>WPS</strong> ist eine alte Schnellverbindungstaste mit schwacher PIN — Ausschalten beeinträchtigt Ihr normales WLAN nicht."
        ),
        undoText: t3(
          "<strong>Full safety net:</strong> If you ever forget the new password or lose Wi-Fi, hold the recessed <strong>Reset</strong> pinhole on the back with a paperclip for 10–15 seconds. In 2–3 minutes it returns cleanly to its factory sticker defaults.",
          "<strong>Red de seguridad total:</strong> Si olvidas tu clave nueva o algo deja de conectarse, presiona el agujero hundido de <strong>Reset</strong> detrás del router con un clip por 10–15 segundos. En 2–3 minutos regresa limpio a la etiqueta original de fábrica.",
          "<strong>Volles Sicherheitsnetz:</strong> Falls Sie das neue Passwort vergessen oder das WLAN weg ist, drücken Sie mit einer Büroklammer 10–15 Sekunden in das versenkte <strong>Reset</strong>-Loch hinten. Nach 2–3 Minuten gelten wieder die Aufkleber-Werkseinstellungen."
        ),
        ctaLabel: t3("Settings saved — Next →", "Cambios guardados — Siguiente →", "Gespeichert — Weiter →")
      },
      {
        id: "router-reconnect",
        phase: t3("Part 1 of 4 • Your Home Internet", "Parte 1 de 4 • Internet de tu Casa", "Teil 1 von 4 • Ihr Heim-Internet"),
        title: t3("Now reconnect your phone, laptop &amp; TV (totally normal!)", "Ahora reconecta tu celular, laptop y TV (¡es normal!)", "Jetzt Handy, Laptop &amp; TV neu verbinden (völlig normal!)"),
        body: t3(
          "When you change your Wi-Fi password, your devices drop off Wi-Fi for a moment — <strong>you didn’t break anything, it means your new lock worked!</strong> Open <strong>Settings → Wi-Fi</strong> on one device at a time (start with your phone) and type your new password. TVs, printers, and smart plugs can wait until you actually use them.",
          "Al cambiar tu contraseña de Wi-Fi, tus equipos se desconectan un momento — <strong>¡no rompiste nada, eso confirma que tu nueva cerradura funciona!</strong> Abre <strong>Ajustes → Wi-Fi</strong> en un equipo a la vez (empieza por tu celular) y entra tu clave nueva. Los televisores o impresoras pueden esperar hasta cuando los uses.",
          "Wenn Sie Ihr WLAN-Passwort ändern, trennen sich Ihre Geräte kurz — <strong>Sie haben nichts kaputtgemacht, das zeigt, dass Ihr neues Schloss wirkt!</strong> Öffnen Sie auf einem Gerät nach dem anderen (zuerst am Handy) <strong>Einstellungen → WLAN</strong> und geben Sie das neue Passwort ein. Fernseher und Drucker können warten, bis Sie sie nutzen."
        ),
        svg: svgReconnectDevices(),
        whatIsTitle: t3("What if a device says “Incorrect Password” or won’t connect?", "¿Qué hago si un equipo dice “Contraseña incorrecta” o no se conecta?", "Was, wenn ein Gerät „Falsches Passwort“ meldet?"),
        whatIsBody: t3(
          "Sometimes a phone or laptop clings to the old saved password. Tap <strong>Forget This Network</strong> inside that device’s Wi-Fi settings, wait 5 seconds, then tap your Wi-Fi name again and enter the new password (double-check capital letters and <code>0</code> vs <code>O</code>). If you see two names (like <code>HomeWiFi</code> and <code>HomeWiFi_5G</code>), either works — <code>5G</code> is faster nearby and regular reaches farther through walls.",
          "A veces un celular o computadora se queda pegado a la contraseña vieja. Toca <strong>Olvidar esta red</strong> en los ajustes de Wi-Fi de ese equipo, espera 5 segundos, vuelve a seleccionar tu Wi-Fi y escribe la contraseña nueva (revisa mayúsculas y <code>0</code> vs <code>O</code>). Si ves dos nombres (como <code>Casa</code> y <code>Casa_5G</code>), cualquiera sirve — <code>5G</code> es más rápido cerca del router y el normal llega más lejos.",
          "Manchmal hält ein Handy noch am alten Passwort fest. Tippen Sie in den WLAN-Einstellungen auf <strong>Dieses Netzwerk ignorieren</strong>, warten Sie 5 Sekunden, wählen Sie Ihr WLAN neu aus und tippen das neue Passwort ein (Groß-/Kleinschreibung und <code>0</code> vs <code>O</code> prüfen). Sehen Sie zwei Namen (z. B. <code>Haus</code> und <code>Haus_5G</code>), funktionieren beide — <code>5G</code> ist in der Nähe schneller, das normale reicht weiter."
        ),
        undoText: t3(
          "<strong>Need to pause or roll back?</strong> If a work laptop or important device won’t connect and you need Wi-Fi immediately, you can temporarily set the Wi-Fi password back to your old one inside your router (or hold the recessed <strong>Reset</strong> pinhole for 10–15 seconds to return to factory sticker defaults).",
          "<strong>¿Necesitas pausar o volver atrás?</strong> Si una laptop de trabajo o equipo importante no logra conectar y necesitas internet ya, puedes volver temporalmente a tu clave anterior dentro del router (o mantener presionado el botón hundido <strong>Reset</strong> por 10–15 segundos para volver a la calcomanía de fábrica).",
          "<strong>Pause oder Rückkehr nötig?</strong> Wenn ein wichtiges Gerät sofort WLAN braucht, können Sie im Router vorübergehend das alte WLAN-Passwort einstellen (oder mit 10–15 Sekunden <strong>Reset</strong> die Aufkleber-Werkseinstellungen wiederherstellen)."
        ),
        ctaLabel: t3("Devices reconnected — Next →", "Equipos reconectados — Siguiente →", "Geräte verbunden — Weiter →")
      },
      {
        id: "passwords-vault",
        phase: t3("Part 2 of 4 • Your Passwords", "Parte 2 de 4 • Tus Contraseñas", "Teil 2 von 4 • Ihre Passwörter"),
        title: t3("Stop memorizing 50 passwords — use one safe vault", "Deja de recordar 50 contraseñas — usa una bóveda", "Schluss mit 50 Passwörtern — nutzen Sie einen sicheren Tresor"),
        body: t3(
          "Install a trusted vault like <button type='button' class='guided-pm-inline' data-pm-pick='bitwarden'>Bitwarden (free)</button>, <button type='button' class='guided-pm-inline' data-pm-pick='1password'>1Password</button>, or <button type='button' class='guided-pm-inline' data-pm-pick='protonpass'>Proton Pass</button> on your phone and computer browser, and pick <strong>one memorable 4-word Master Passphrase</strong>. <strong>Key tip:</strong> write your unlabeled passphrase down in a safe offline spot <em>before</em> clicking Create Account — and don’t delete your old browser passwords until your new vault feels comfortable for a few days. <a href='passwords.html'>See full password guide →</a>",
          "Instala un gestor confiable como <button type='button' class='guided-pm-inline' data-pm-pick='bitwarden'>Bitwarden (gratis)</button>, <button type='button' class='guided-pm-inline' data-pm-pick='1password'>1Password</button> o <button type='button' class='guided-pm-inline' data-pm-pick='protonpass'>Proton Pass</button> en tu celular y navegador, y elige <strong>una Frase Maestra de 4 palabras al azar</strong>. <strong>Consejo clave:</strong> anota tu frase sin rotular (en un lugar seguro fuera de internet) <em>antes</em> de tocar Crear Cuenta, y no borres tus claves viejas del navegador hasta usar tu bóveda nueva cómodamente unos días. <a href='passwords.html'>Ver comparativa de gestores →</a>",
          "Installieren Sie einen geprüften Tresor wie <button type='button' class='guided-pm-inline' data-pm-pick='bitwarden'>Bitwarden (kostenlos)</button>, <button type='button' class='guided-pm-inline' data-pm-pick='1password'>1Password</button> oder <button type='button' class='guided-pm-inline' data-pm-pick='protonpass'>Proton Pass</button> auf Handy und Computer und wählen Sie <strong>eine leicht merkbare 4-Wörter-Passphrase</strong>. <strong>Wichtiger Tipp:</strong> Schreiben Sie Ihre unbeschriftete Passphrase offline sicher auf, <em>bevor</em> Sie das Konto erstellen — und löschen Sie alte Browser-Passwörter erst, wenn der neue Tresor ein paar Tage rund läuft. <a href='passwords.html'>Zum ausführlichen Passwort-Ratgeber →</a>"
        ),
        svg: svgPasswordVault(),
        hasPmCompare: true,
        whatIsTitle: t3("What is a password manager — is putting everything in one place safe?", "¿Qué es un gestor de contraseñas? ¿Es seguro poner todo en un solo lugar?", "Was ist ein Passwort-Manager — ist alles an einem Ort sicher?"),
        whatIsBody: t3(
          "Think of it like a <strong>heavy bank vault</strong>: keeping unique keys inside one strongly encrypted vault is vastly safer than using the same weak key on 50 websites. Even the password-manager company itself cannot read your vault.",
          "Piénsalo como una <strong>caja fuerte blindada</strong>: es mucho más seguro guardar tus llaves dentro de una bóveda cifrada con una cerradura súper fuerte que usar la misma llave barata en 50 sitios distintos. Ni siquiera la empresa del gestor puede leer tus contraseñas.",
          "Stellen Sie ihn sich wie einen <strong>schweren Banktresor</strong> vor: Einzigartige Schlüssel in einem stark verschlüsselten Tresor sind um ein Vielfaches sicherer, als überall denselben schwachen Schlüssel zu nutzen. Selbst der Anbieter kann Ihren Tresor nicht lesen."
        ),
        undoText: t3(
          "Installing a password manager never deletes your existing logins. You can uninstall it anytime, and if a password update ever glitches, its built-in <strong>Password History</strong> keeps your previous working password.",
          "Instalar un gestor no borra ninguna contraseña existente en tu navegador ni en tus sitios. Si cambias de idea, puedes desinstalarlo cuando quieras, y si editas mal una clave, su <strong>Historial de contraseñas</strong> guarda la versión anterior.",
          "Das Installieren löscht keinerlei vorhandene Zugangsdaten. Sie können die App jederzeit deinstallieren, und bei einem Tippfehler bewahrt der eingebaute <strong>Passwort-Verlauf</strong> die vorherige Version."
        ),
        ctaLabel: t3("Vault ready — Next →", "Bóveda lista — Siguiente →", "Tresor bereit — Weiter →")
      },
      {
        id: "big-three",
        phase: t3("Part 3 of 4 • Your Most Important Accounts", "Parte 3 de 4 • Tus Cuentas Más Importantes", "Teil 3 von 4 • Ihre wichtigsten Konten"),
        title: t3("Protect your “Big 3” accounts (start with just 1)", "Protege tus “3 Grandes” cuentas (empieza solo con 1)", "Schützen Sie Ihre „3 wichtigsten“ Konten (starten Sie mit nur 1)"),
        body: t3(
          "Start with just your <strong>Primary Email</strong> (and later your <strong>Main Bank</strong> and <strong>Apple/Google</strong>): give each a unique password in your vault and turn ON <strong>2-Step Verification (2FA)</strong> — save the <strong>8–10 Backup / Recovery Codes</strong> shown before closing the popup (they’re your spare key if your phone is ever lost). Keep Window A signed in while testing in a Private window. <em>Using hardware security keys? Follow our <a href='yubikey-walkthrough.html'>YubiKey Setup Walkthrough (Google, Yahoo &amp; Microsoft) →</a></em>",
          "Empieza solo por tu <strong>Correo Principal</strong> (y luego tu <strong>Banco</strong> y <strong>Apple/Google</strong>): dale una clave única en tu bóveda y enciende la <strong>Verificación en 2 Pasos (2FA)</strong> — guarda los <strong>8–10 Códigos de Respaldo</strong> que aparecen antes de cerrar la ventana (son tu llave de repuesto si pierdes el celular). Mantén abierta tu Ventana A mientras pruebas en una ventana privada. <em>¿Usas llaves físicas? Sigue nuestra <a href='yubikey-walkthrough.html'>Guía Paso a Paso de YubiKey (Google, Yahoo y Microsoft) →</a></em>",
          "Beginnen Sie nur mit Ihrer <strong>Haupt-E-Mail</strong> (später folgen <strong>Hauptbank</strong> und <strong>Apple/Google</strong>): Vergeben Sie ein neues Passwort aus dem Tresor und schalten Sie <strong>2-Faktor-Bestätigung (2FA)</strong> ein — speichern Sie die <strong>8–10 Wiederherstellungscodes</strong>, bevor Sie das Fenster schließen (Ihr Ersatzschlüssel bei Handyverlust). Lassen Sie Fenster A geöffnet, während Sie in einem privaten Fenster testen. <em>Mit Hardware-Schlüsseln? Öffnen Sie unsere <a href='yubikey-walkthrough.html'>YubiKey-Einrichtung (Google, Yahoo &amp; Microsoft) →</a></em>"
        ),
        svg: svgBigThree2FA(),
        whatIsTitle: t3("What is 2-Step Verification (2FA)?", "¿Qué es la Verificación en 2 Pasos (2FA)?", "Was ist die 2-Faktor-Bestätigung (2FA)?"),
        whatIsBody: t3(
          "It’s like adding a <strong>deadbolt on top of your doorknob</strong>. Even if someone steals your password, the site also asks for a quick 6-digit code from your phone (or a tap of a key) — stopping intruders cold.",
          "Es como poner un <strong>cerrojo adicional</strong> en tu puerta. Además de tu contraseña, el sitio pide un código rápido de 6 dígitos en tu celular (o un toque de llave física). Aunque alguien robe tu contraseña, sin ese segundo paso no puede entrar.",
          "Wie ein <strong>zusätzlicher Sicherheitsriegel</strong> an der Haustür: Selbst wenn jemand Ihr Passwort stiehlt, verlangt das Konto zusätzlich einen kurzen 6-stelligen Code von Ihrem Handy — Eindringlinge bleiben draußen."
        ),
        undoText: t3(
          "<strong>Two-Window Safety Rule:</strong> While Window A stays signed in, you can delete or turn off a misbehaving 2FA method in seconds. If a new password didn’t save cleanly, recover the old one from your vault’s Password History or “Forgot Password”.",
          "<strong>Regla de Dos Ventanas:</strong> Mientras tu Ventana A siga abierta, puedes desactivar o borrar cualquier app autenticadora o clave que no funcionó en segundos. Si un sitio no guardó bien tu clave nueva, recupérala en el Historial de tu gestor o con “Olvidé mi contraseña”.",
          "<strong>Zwei-Fenster-Sicherheitsregel:</strong> Solange Fenster A angemeldet bleibt, können Sie jede hängende 2FA-Methode sofort wieder abschalten. Wurde ein Passwort nicht richtig gespeichert, finden Sie das alte im Passwort-Verlauf oder über „Passwort vergessen“."
        ),
        ctaLabel: t3("Got it — Next →", "Entendido — Siguiente →", "Verstanden — Weiter →")
      },
      {
        id: "credit-sim",
        phase: t3("Part 4 of 4 • Your Credit &amp; Phone", "Parte 4 de 4 • Tu Crédito y Tu Celular", "Teil 4 von 4 • Ihr Kredit &amp; Handy"),
        title: t3("Block fake loans and phone-number theft", "Bloquea préstamos falsos y el robo de tu número", "Falsche Kredite &amp; Handynummern-Diebstahl blockieren"),
        body: t3(
          "When you’re ready, open the quick guide below — pick only what applies to you and go at your own pace. In the U.S., <strong>skip paid “Credit Lock” upsells</strong> and choose <strong>“Security Freeze” (100% free, no credit card needed)</strong>.",
          "Cuando te sientas listo, abre la guía rápida abajo — elige solo lo que aplica a tu caso y avanza sin prisa. En EE.UU., <strong>ignora botones pagos de “Credit Lock”</strong> y elige siempre <strong>“Security Freeze” (100% gratis)</strong>.",
          "Wenn Sie bereit sind, öffnen Sie unten die Kurzanleitung — wählen Sie nur das, was auf Sie zutrifft, ganz ohne Eile. Bei US-Auskunfteien <strong>bezahlte „Credit Lock“-Angebote ignorieren</strong> und immer das kostenlose <strong>„Security Freeze“</strong> wählen."
        ),
        svg: svgCreditSim(),
        hasCreditSimCards: true,
        whatIsTitle: t3("Does freezing my credit hurt my score or stop my current cards?", "¿Congelar mi crédito daña mi puntaje o bloquea mis tarjetas actuales?", "Schadet eine Kreditsperre meinem Score oder meinen aktuellen Karten?"),
        whatIsBody: t3(
          "<strong>Not at all!</strong> Your existing credit cards keep working normally, your credit score is completely untouched, and it’s 100% free. It simply stops strangers from opening new loans in your name.",
          "<strong>¡Para nada!</strong> Tus tarjetas actuales siguen funcionando exactamente igual, tu puntaje de crédito no cambia ni un punto, y es 100% gratis. Solo impide que un extraño saque un préstamo o tarjeta nueva usando tu nombre.",
          "<strong>Überhaupt nicht!</strong> Ihre bestehenden Karten funktionieren ganz normal weiter, Ihr Kredit-Score bleibt unberührt und der Schutz ist kostenlos. Es verhindert nur, dass Fremde neue Kredite in Ihrem Namen aufnehmen."
        ),
        undoText: t3(
          "<strong>100% reversible:</strong> Temporarily lifting (or removing) a U.S. credit freeze is free and takes under 5 minutes. You can also turn off APC Experian alerts or unlock your carrier PIN anytime you switch phone providers.",
          "<strong>100% reversible:</strong> Levantar temporalmente (o quitar) un congelamiento en EE.UU. es gratis y toma menos de 5 minutos. También puedes apagar las alertas de APC Experian o desactivar el bloqueo de tu operadora cuando quieras cambiar de compañía.",
          "<strong>100% umkehrbar:</strong> Das vorübergehende Öffnen oder Aufheben einer US-Kreditsperre ist kostenlos und dauert unter 5 Minuten. Auch APC-Experian-Warnungen und Mobilfunk-PINs lassen sich jederzeit anpassen."
        ),
        ctaLabel: t3("See My Calm Finish →", "Ver mi Resumen Final →", "Zu meiner Abschluss-Übersicht →")
      },
      {
        id: "done",
        phase: t3("All Done! • At Your Own Pace", "¡Completado! • A tu Propio Ritmo", "Geschafft! • In Ihrem eigenen Tempo"),
        title: t3("Take a proud breath — you took real steps today", "Respira hondo — diste pasos reales para protegerte", "Atmen Sie stolz durch — Sie haben heute echte Schritte gemacht"),
        body: t3(
          "Even if you only completed 1 or 2 steps today and saved the rest for another week, you are already far safer than before. <strong>Three effortless habits from here:</strong> (1) leave automatic updates ON for your phone and computer, (2) remember real companies like Microsoft or Apple <strong>never</strong> flash a loud virus pop-up telling you to call a phone number, and (3) if a real website (bank, email, or store) ever shows <strong>“Your connection is not private,”</strong> treat it as a serious warning — close the tab and never click Proceed.",
          "Incluso si hoy solo completaste 1 o 2 pantallas y dejaste el resto para otra semana, ya estás mucho más protegido que antes. <strong>Tres hábitos sin esfuerzo desde hoy:</strong> (1) deja encendidas las actualizaciones automáticas en tu celular y computadora, (2) recuerda que empresas reales como Microsoft o Apple <strong>nunca</strong> muestran avisos escandalosos pidiéndote llamar por un “virus”, y (3) si una página real (banco, correo o tienda) muestra <strong>“La conexión no es privada”</strong>, tómalo como una alerta seria: cierra la pestaña y nunca toques Continuar.",
          "Selbst wenn Sie heute nur 1 oder 2 Schritte gemacht und den Rest für später aufgehoben haben, sind Sie schon spürbar sicherer als zuvor. <strong>Drei mühelose Gewohnheiten ab heute:</strong> (1) Automatische Updates eingeschaltet lassen, (2) echte Firmen wie Microsoft oder Apple zeigen <strong>niemals</strong> laute Virus-Pop-ups mit Telefonnummer, und (3) zeigt eine echte Website (Bank, E-Mail, Shop) je <strong>„Ihre Verbindung ist nicht privat“</strong>, nehmen Sie das sehr ernst — Tab sofort schließen und niemals auf Weiter klicken."
        ),
        svg: svgCelebration(),
        isFinal: true
      }
    ];
  }

  // ---------- 8 INTERMEDIATE GUIDED SCREENS ----------

  function getIntermediateSteps() {
    return [
      {
        id: "inter-guest-wifi",
        phase: t3("Intermediate • Part 1 of 3 • Stronger Home Network", "Intermedio • Parte 1 de 3 • Red Más Fuerte", "Fortgeschritten • Teil 1 von 3 • Stärkeres Heimnetz"),
        title: t3("Give guests & smart gadgets their own Wi-Fi lane", "Dale a las visitas y equipos inteligentes su propio Wi-Fi", "Geben Sie Gästen & Smart-Geräten ein eigenes WLAN"),
        body: t3(
          "Smart TVs, doorbells, plugs, and visitors’ phones don’t need access to your private laptop or phone. Inside your router’s Wi-Fi settings, turn ON a separate <strong>Guest / IoT Wi-Fi</strong> with <strong>Client Isolation</strong> enabled — then move smart gadgets onto it over time (no rush!). <a href='configure-router.html'>See Extra Lockdown details →</a>",
          "Los televisores inteligentes, cámaras, enchufes y celulares de visitas no necesitan ver tu laptop ni tu celular personal. En los ajustes de Wi-Fi de tu router, activa una red aparte de <strong>Invitados / IoT</strong> con <strong>Aislamiento de Clientes (Client Isolation)</strong> — y mueve tus aparatos poco a poco sin prisa. <a href='configure-router.html'>Ver detalles de bloqueo extra →</a>",
          "Smart-TVs, Kameras, Steckdosen und Gäste-Handys müssen keinen Zugriff auf Ihren privaten Laptop haben. Aktivieren Sie im Router ein separates <strong>Gäste- / IoT-WLAN</strong> mit eingeschalteter <strong>Client Isolation</strong> — und ziehen Sie Smart-Geräte ganz in Ruhe nach und nach um. <a href='configure-router.html'>Mehr zu Extra-Router-Schutz →</a>"
        ),
        svg: svgGuestIotWifi(),
        whatIsTitle: t3("What is “Client Isolation” (and why separate smart TVs)?", "¿Qué es “Aislamiento de Clientes” y por qué separar los Smart TVs?", "Was ist „Client Isolation“ (und warum Smart-TVs trennen)?"),
        whatIsBody: t3(
          "Smart-home gadgets rarely get security updates for as long as phones and computers. <strong>Client Isolation</strong> puts each guest/IoT device in its own private lane: it still reaches Netflix or the internet normally, but it cannot peek at or talk to your banking laptop.",
          "Los aparatos inteligentes rara vez reciben actualizaciones por tantos años como un celular o laptop. El <strong>Aislamiento de Clientes</strong> le da internet normal a tu TV o cámara (Netflix funciona igual), pero le impide ver o hablar con tu computadora personal.",
          "Smart-Home-Geräte erhalten selten so lange Sicherheitsupdates wie Handys oder Laptops. <strong>Client Isolation</strong> lässt TVs und Kameras ganz normal ins Internet (z. B. Netflix), verhindert aber jeden Zugriff auf Ihren persönlichen Computer."
        ),
        undoText: t3(
          "<strong>100% reversible:</strong> If a smart speaker or printer needs to be on your main Wi-Fi to cast from your phone, simply reconnect just that one device to your main Wi-Fi — or switch the Guest network OFF anytime.",
          "<strong>100% reversible:</strong> Si una impresora o bocina necesita estar en tu Wi-Fi principal para enviar música desde tu celular, vuelve a conectar solo ese equipo a tu red principal — o apaga la red de Invitados cuando quieras.",
          "<strong>100% umkehrbar:</strong> Falls ein Drucker oder Lautsprecher zum Streamen doch im Haupt-WLAN sein muss, verbinden Sie einfach nur dieses eine Gerät wieder dort — oder schalten das Gäste-WLAN jederzeit aus."
        ),
        ctaLabel: t3("Got it — Next Step →", "Listo — Siguiente Paso →", "Verstanden — Nächster Schritt →")
      },
      {
        id: "inter-dns",
        phase: t3("Intermediate • Part 1 of 3 • Stronger Home Network", "Intermedio • Parte 1 de 3 • Red Más Fuerte", "Fortgeschritten • Teil 1 von 3 • Stärkeres Heimnetz"),
        title: t3("Turn on automatic phishing & malware filtering (Safe DNS)", "Activa un filtro automático contra estafas y malware (DNS Seguro)", "Automatischen Phishing- & Malware-Filter einschalten (Sicheres DNS)"),
        body: t3(
          "In your router’s <strong>Internet / DNS</strong> settings, replace your ISP’s default DNS with a free security DNS like <strong>Quad9 (<code>9.9.9.9</code>)</strong> or <strong>Cloudflare Security (<code>1.1.1.2</code>)</strong>. Every phone, TV, and computer at home immediately gets an invisible safety net that stops known scam websites before they load.",
          "En los ajustes de <strong>Internet / DNS</strong> de tu router, cambia el DNS del proveedor por un DNS de seguridad gratuito como <strong>Quad9 (<code>9.9.9.9</code>)</strong> o <strong>Cloudflare Security (<code>1.1.1.2</code>)</strong>. Al instante, todos los celulares, TVs y computadoras de tu casa reciben un filtro automático contra páginas falsas.",
          "Ersetzen Sie in den <strong>Internet- / DNS-Einstellungen</strong> Ihres Routers den Standard-DNS durch einen kostenlosen Sicherheits-DNS wie <strong>Quad9 (<code>9.9.9.9</code>)</strong> oder <strong>Cloudflare Security (<code>1.1.1.2</code>)</strong>. Jedes Gerät im Haus erhält sofort ein unsichtbares Schutznetz gegen bekannte Betrugsseiten."
        ),
        svg: svgMalwareDns(state.selectedDns),
        hasDnsPicker: true,
        hasInterBrowserDnsDrawer: true,
        whatIsTitle: t3("What is DNS — will this slow down my internet?", "¿Qué es el DNS? ¿Esto pone lento mi internet?", "Was ist DNS — wird mein Internet dadurch langsamer?"),
        whatIsBody: t3(
          "DNS is simply the <strong>internet’s phonebook</strong> — it translates a name like <code>mybank.com</code> into a network address. Quad9 and Cloudflare are just as fast (often faster!) than ISP phonebooks, except they block known malware and phishing traps. <strong>Good to know:</strong> plain <code>9.9.9.9</code> on your router filters scam sites on a healthy router, while <button type='button' class='guided-pm-inline' id='guidedOpenBrowserDnsBtn'>Browser Secure DNS (DNS-over-HTTPS)</button> encrypts lookups inside your browser so even a compromised ISP router or hotel Wi-Fi cannot alter them.",
          "El DNS es simplemente la <strong>guía telefónica de internet</strong>: traduce nombres como <code>mibanco.com</code> en direcciones numéricas. Quad9 y Cloudflare son igual de rápidos (¡o más rápidos!) que tu proveedor, pero bloquean automáticamente sitios conocidos de estafas. <strong>Bueno saberlo:</strong> poner <code>9.9.9.9</code> en tu router filtra estafas en un router sano, mientras que el <button type='button' class='guided-pm-inline' id='guidedOpenBrowserDnsBtn'>DNS Seguro en tu navegador (DNS-over-HTTPS)</button> cifra las consultas para que ni siquiera un router comprometido o un Wi-Fi de hotel pueda alterarlas.",
          "DNS ist einfach das <strong>Telefonbuch des Internets</strong> — es übersetzt Namen wie <code>meinebank.de</code> in Adressen. Quad9 und Cloudflare sind genauso schnell (oft schneller!) als Anbieter-DNS, blockieren aber bekannte Phishing- und Malware-Fallen. <strong>Gut zu wissen:</strong> Normales <code>9.9.9.9</code> am Router filtert Betrugsseiten auf einem sicheren Router, während <button type='button' class='guided-pm-inline' id='guidedOpenBrowserDnsBtn'>Sicheres Browser-DNS (DNS-over-HTTPS)</button> Abfragen im Browser verschlüsselt, sodass selbst ein kompromittierter Anbieter-Router oder Hotel-WLAN sie nicht fälschen kann."
        ),
        undoText: t3(
          "<strong>Instant 10-second rollback:</strong> If any legitimate site ever refuses to load, open your router’s Internet/DNS settings and switch DNS back to <strong>Automatic (from ISP)</strong> — and in your browser, simply switch <strong>Use secure DNS</strong> back to <strong>OS default / Automatic</strong>.",
          "<strong>Reversión en 10 segundos:</strong> Si alguna página legítima dejara de abrir, vuelve el DNS de tu router a <strong>Automático (del proveedor)</strong> — y en tu navegador regresa <strong>Usar DNS seguro</strong> a <strong>Automático</strong>.",
          "<strong>Sofortige Rückkehr in 10 Sekunden:</strong> Falls eine seriöse Seite einmal nicht lädt, stellen Sie im Router DNS wieder auf <strong>Automatisch (Anbieter)</strong> zurück — und im Browser <strong>Sicheres DNS</strong> einfach auf <strong>Automatisch</strong>."
        ),
        ctaLabel: t3("DNS set — Next →", "DNS listo — Siguiente →", "DNS eingestellt — Weiter →")
      },
      {
        id: "inter-upnp-alerts",
        phase: t3("Intermediate • Part 1 of 3 • Stronger Home Network", "Intermedio • Parte 1 de 3 • Red Más Fuerte", "Fortgeschritten • Teil 1 von 3 • Stärkeres Heimnetz"),
        title: t3("Close hidden shortcuts (UPnP) & turn on New-Device Alerts", "Cierra atajos ocultos (UPnP) y activa Alertas de Equipos Nuevos", "Versteckte Abkürzungen schließen (UPnP) & Geräte-Meldungen aktivieren"),
        body: t3(
          "Two quick switches inside your router app: <strong>(1)</strong> turn <strong>UPnP</strong> and unused <strong>USB File Sharing</strong> OFF so apps cannot quietly punch holes in your firewall, and <strong>(2)</strong> turn ON <strong>New-Device Notifications</strong> so your phone gently lets you know whenever anything joins your Wi-Fi. <em>Using your own router behind an ISP modem?</em> Ask your ISP for <a href='configure-isp.html'>Bridge Mode →</a>",
          "Dos ajustes rápidos en tu router: <strong>(1)</strong> apaga <strong>UPnP</strong> y cualquier función de <strong>Compartir USB</strong> que no uses para que ninguna app abra puertas en tu firewall, y <strong>(2)</strong> enciende las <strong>Alertas de Equipos Nuevos</strong> para recibir un aviso en tu celular si algo se conecta. <em>¿Usas router propio detrás del módem del proveedor?</em> Revisa <a href='configure-isp.html'>Modo Puente (Bridge Mode) →</a>",
          "Zwei schnelle Schalter in Ihrer Router-App: <strong>(1)</strong> Schalten Sie <strong>UPnP</strong> und ungenutzte <strong>USB-Dateifreigaben</strong> auf AUS, damit Apps keine heimlichen Firewall-Löcher öffnen, und <strong>(2)</strong> aktivieren Sie <strong>Benachrichtigungen für neue Geräte</strong>. <em>Eigener Router hinter einem Anbieter-Modem?</em> Prüfen Sie <a href='configure-isp.html'>Bridge-Modus →</a>"
        ),
        svg: svgUpnpAlerts(),
        whatIsTitle: t3("What is UPnP — will turning it off break Netflix or Zoom?", "¿Qué es UPnP? ¿Apagarlo afecta Netflix, WhatsApp o Zoom?", "Was ist UPnP — funktionieren Netflix und Zoom weiter?"),
        whatIsBody: t3(
          "<strong>Netflix, Zoom, WhatsApp, email, and web browsing do NOT use UPnP</strong> and keep working 100% normally. UPnP is an older shortcut that lets software open incoming firewall doors automatically — only rare multiplayer game consoles ever miss it.",
          "<strong>Netflix, Zoom, WhatsApp, el correo y la web NO usan UPnP</strong> y siguen funcionando exactamente igual. UPnP es un atajo viejo que deja que programas abran puertos solos — solo algunas consolas de videojuegos muy específicas llegan a pedirlo.",
          "<strong>Netflix, Zoom, WhatsApp, E-Mail und Web-Browsing nutzen KEIN UPnP</strong> und laufen völlig normal weiter. UPnP erlaubt Programmen, automatisch eingehende Ports zu öffnen — nur selten vermisst es eine Spielkonsole."
        ),
        undoText: t3(
          "<strong>Easy undo:</strong> If a game console or specific home-office app ever asks for UPnP, simply flip UPnP back ON inside your router settings (or turn New-Device Alerts OFF if you prefer fewer notifications).",
          "<strong>Fácil de deshacer:</strong> Si una consola o app de trabajo llegara a pedir UPnP, puedes volver a encender ese botón en segundos (o apagar las alertas si prefieres menos notificaciones).",
          "<strong>Leicht rückgängig:</strong> Falls eine Spielkonsole UPnP wirklich benötigt, schalten Sie den Schalter im Router einfach wieder ein (oder deaktivieren Benachrichtigungen jederzeit)."
        ),
        ctaLabel: t3("Switches checked — Next →", "Listo — Siguiente →", "Geprüft — Weiter →")
      },
      {
        id: "inter-email-audit",
        phase: t3("Intermediate • Part 2 of 3 • Cleaner Accounts & Backups", "Intermedio • Parte 2 de 3 • Cuentas y Respaldos", "Fortgeschritten • Teil 2 von 3 • Saubere Konten & Backups"),
        title: t3("Check hidden email rules & remove forgotten connected apps", "Revisa reglas ocultas de correo y borra apps viejas conectadas", "Versteckte E-Mail-Regeln prüfen & alte verknüpfte Apps entfernen"),
        body: t3(
          "Take 3 calm minutes inside your <strong>Primary Email’s</strong> security settings (Gmail, Outlook, iCloud, or Proton): confirm there are <strong>no unfamiliar auto-forwarding rules</strong>, check that your <strong>recovery phone/email</strong> is still yours, sign out old devices, and revoke old <strong>“Sign in with Google / Apple”</strong> apps you no longer recognize. <a href='identity-defense.html'>See full guide →</a>",
          "Tómate 3 minutos tranquilos en los ajustes de seguridad de tu <strong>Correo Principal</strong> (Gmail, Outlook, iCloud o Proton): revisa que <strong>no existan reglas raras de reenvío automático</strong>, confirma que tu <strong>teléfono y correo de recuperación</strong> sigan siendo tuyos, cierra sesiones viejas y revoca apps antiguas de <strong>“Iniciar sesión con Google / Apple”</strong>. <a href='identity-defense.html'>Ver guía completa →</a>",
          "Nehmen Sie sich 3 ruhige Minuten in den Sicherheitseinstellungen Ihrer <strong>Haupt-E-Mail</strong> (Gmail, Outlook, iCloud oder Proton): Prüfen Sie, dass <strong>keine fremden Weiterleitungen</strong> aktiv sind, Ihre <strong>Wiederherstellungs-Daten</strong> stimmen, melden Sie alte Geräte ab und entfernen Sie alte <strong>„Mit Google/Apple anmelden“</strong>-Apps. <a href='identity-defense.html'>Zur Anleitung →</a>"
        ),
        svg: svgEmailAudit(),
        whatIsTitle: t3("Why check auto-forwarding rules if I already changed my password?", "¿Por qué revisar el reenvío automático si ya cambié mi contraseña?", "Warum Weiterleitungen prüfen, wenn mein Passwort neu ist?"),
        whatIsBody: t3(
          "If an account was ever accessed years ago, intruders sometimes leave behind a quiet forwarding rule that keeps copying password-reset emails to another address even after you change your password. Checking once takes 30 seconds and guarantees your mailbox is truly yours alone.",
          "Si alguien entró a una cuenta hace años, a veces deja una regla silenciosa que reenvía copias de tus correos de recuperación aunque cambies la contraseña. Revisarlo una vez toma 30 segundos y te da certeza total.",
          "Falls ein Konto früher einmal kompromittiert war, bleiben manchmal stille Weiterleitungsregeln aktiv, die Reset-Mails weiterkopieren. Ein kurzer 30-Sekunden-Check gibt volle Gewissheit."
        ),
        undoText: t3(
          "<strong>Safe to clean up:</strong> Revoking an old “Sign in with Google / Apple” app never deletes your account or photos. If you later open an app you actually still use, you simply tap Sign In again.",
          "<strong>Seguro de limpiar:</strong> Revocar una app vieja nunca borra tus cuentas ni fotos. Si luego abres una app que sí usabas, solo vuelves a iniciar sesión normalmente.",
          "<strong>Risikofrei aufräumen:</strong> Das Entfernen einer alten App-Berechtigung löscht weder Konto noch Daten — bei Bedarf melden Sie sich einfach erneut an."
        ),
        ctaLabel: t3("Email checked — Next →", "Correo revisado — Siguiente →", "E-Mail geprüft — Weiter →")
      },
      {
        id: "inter-offline-backup",
        phase: t3("Intermediate • Part 2 of 3 • Cleaner Accounts & Backups", "Intermedio • Parte 2 de 3 • Cuentas y Respaldos", "Fortgeschritten • Teil 2 von 3 • Saubere Konten & Backups"),
        title: t3("Make a crystal-clear, unlabeled offline backup of your Master Passphrase", "Guarda un respaldo físico claro y sin rótulo de tu Frase Maestra", "Erstellen Sie ein klares, unbeschriftetes Offline-Backup Ihrer Master-Passphrase"),
        body: t3(
          "Your Password Vault is only as stress-free as your emergency spare key. Write your Master Passphrase (and 1Password Secret Key, if used) neatly — or print it on an <strong>offline, non-Wi-Fi label printer</strong> so <code>0</code>/<code>O</code> and <code>1</code>/<code>l</code> can never be confused. <strong>Never write “Master Password” on the paper</strong>, and store it in a locked home spot or safe. <a href='passwords.html'>See backup tips →</a>",
          "Tu Bóveda de Contraseñas te da paz total cuando tienes una llave de repuesto fuera de internet. Escribe tu Frase Maestra (y tu Secret Key de 1Password, si la usas) muy claro — o imprímela con una <strong>etiquetadora sin Wi-Fi</strong> para evitar confusiones entre <code>0</code>/<code>O</code> y <code>1</code>/<code>l</code>. <strong>Nunca escribas “Contraseña Maestra” en el papel</strong> y guárdalo en un lugar seguro bajo llave. <a href='passwords.html'>Ver consejos de respaldo →</a>",
          "Ihr Passwort-Tresor bleibt absolut entspannt, wenn Sie einen Offline-Ersatzschlüssel haben. Notieren Sie Ihre Master-Passphrase (und ggf. Ihren 1Password Secret Key) gut lesbar — oder mit einem <strong>Offline-Etikettendrucker ohne WLAN</strong>, damit <code>0</code>/<code>O</code> und <code>1</code>/<code>l</code> eindeutig sind. <strong>Schreiben Sie niemals „Master-Passwort“ darauf</strong> und legen Sie den Zettel sicher verschlossen ab. <a href='passwords.html'>Zu den Backup-Tipps →</a>"
        ),
        svg: svgOfflineBackup(),
        whatIsTitle: t3("Why avoid regular Wi-Fi printers and avoid writing a label?", "¿Por qué evitar impresoras Wi-Fi normales y no ponerle título?", "Warum normale WLAN-Drucker meiden und keinen Titel schreiben?"),
        whatIsBody: t3(
          "Modern home Wi-Fi printers often store recent print jobs inside internal memory or cloud apps. Keeping your backup strictly off the network — and leaving the card unlabeled (or leaving one tiny word strictly in your head) — means even if someone accidentally saw the card, it looks meaningless to them.",
          "Las impresoras Wi-Fi modernas a veces guardan copias de los trabajos impresos en su memoria o en la nube. Mantener tu respaldo fuera de internet — y sin título que delate qué es — asegura que incluso si alguien lo viera por accidente, no sabría para qué sirve.",
          "Moderne WLAN-Drucker speichern Druckaufträge oft im internen Speicher oder in der Cloud. Ein reines Offline-Backup ohne Beschriftung bedeutet: Selbst wenn jemand den Zettel zufällig sieht, kann er nichts damit anfangen."
        ),
        undoText: t3(
          "<strong>Easy update & cleanup:</strong> If you ever change your Master Passphrase, simply cross-cut shred the old card and write a fresh one. (If you used a ribbon-based offline label printer, pull out and cut up the used ink ribbon before throwing it away.)",
          "<strong>Fácil de renovar:</strong> Si algún día cambias tu Frase Maestra, simplemente tritura el papel viejo y haz uno nuevo. (Si usaste una etiquetadora con cinta de tinta, corta y desecha la cinta usada.)",
          "<strong>Leicht aktualisierbar:</strong> Wenn Sie Ihre Master-Passphrase je ändern, schreddern Sie einfach den alten Zettel und schreiben einen neuen (bei Band-Etikettendruckern das benutzte Farbband zerschneiden)."
        ),
        ctaLabel: t3("Backup ready — Next →", "Respaldo listo — Siguiente →", "Backup bereit — Weiter →")
      },
      {
        id: "inter-checkup",
        phase: t3("Intermediate • Part 3 of 3 • Checkup & Outage Readiness", "Intermedio • Parte 3 de 3 • Revisión y Preparación", "Fortgeschritten • Teil 3 von 3 • Heimnetz-Check & Vorsorge"),
        title: t3("Run a calm 2-minute home checkup (devices, ports & leaks)", "Haz un chequeo tranquilo de 2 minutos (equipos, puertos y filtraciones)", "Machen Sie einen ruhigen 2-Minuten-Check (Geräte, Ports & Datenlecks)"),
        body: t3(
          "Twice a year, run three zero-install, read-only checks to confirm everything is quiet: <strong>(1)</strong> peek at connected devices in your router app (or the free <strong>Fing</strong> app), <strong>(2)</strong> check your email on <strong>Have I Been Pwned</strong> for old company leaks, and <strong>(3)</strong> optionally run <strong>GRC ShieldsUP!</strong> to confirm your router ports show all-green <em>Stealth</em>.",
          "Dos veces al año, haz tres revisiones rápidas y de solo lectura: <strong>(1)</strong> revisa los equipos conectados en tu app del router (o la app gratis <strong>Fing</strong>), <strong>(2)</strong> verifica tu correo en <strong>Have I Been Pwned</strong> por filtraciones viejas, y <strong>(3)</strong> opcionalmente corre <strong>GRC ShieldsUP!</strong> para ver tus puertos en verde <em>Stealth</em>.",
          "Machen Sie zweimal im Jahr drei risikofreie Lese-Checks: <strong>(1)</strong> Prüfen Sie verbundene Geräte in Ihrer Router-App (oder mit der kostenlosen <strong>Fing</strong>-App), <strong>(2)</strong> prüfen Sie Ihre E-Mail bei <strong>Have I Been Pwned</strong> auf alte Datenlecks, und <strong>(3)</strong> testen Sie optional <strong>GRC ShieldsUP!</strong> auf komplett grüne <em>Stealth</em>-Ports."
        ),
        svg: svgHomeCheckup(),
        hasInterCheckupDrawer: true,
        whatIsTitle: t3("What if I see an unfamiliar device or CGNAT in ShieldsUP!?", "¿Qué hago si veo un equipo desconocido o CGNAT en ShieldsUP!?", "Was, wenn ich ein unbekanntes Gerät oder CGNAT sehe?"),
        whatIsBody: t3(
          "<strong>Unknown device name:</strong> Don’t panic! Smart plugs, TVs, and Apple/Android phones with “Private Wi-Fi Address” often show cryptic names like <code>ESP-4F12</code> or <code>localhost</code>. Pause it in your router app and see what stops working — if it truly isn’t yours, change your Wi-Fi password. <strong>CGNAT note:</strong> Many home ISPs (including Tigo / +Móvil) share one public IP among homes, so ShieldsUP! may test your ISP’s gateway rather than your own box.",
          "<strong>Nombre desconocido:</strong> ¡No te asustes! Enchufes inteligentes, TVs y celulares con “Dirección Wi-Fi privada” suelen aparecer con nombres raros como <code>ESP-4F12</code>. Páusalo en tu app del router para ver qué deja de funcionar; si no es tuyo, cambia la clave Wi-Fi. <strong>Nota CGNAT:</strong> Muchos proveedores (como Tigo / +Móvil) comparten una IP pública, así que ShieldsUP! puede estar probando el equipo del proveedor.",
          "<strong>Unbekannter Gerätename:</strong> Keine Panik! Smart-Steckdosen, TVs und Handys mit „Privater WLAN-Adresse“ heißen oft kryptisch wie <code>ESP-4F12</code>. Pausieren Sie es kurz in der Router-App, um zu sehen, was stehen bleibt — falls fremd, WLAN-Passwort ändern. <strong>CGNAT-Hinweis:</strong> Manche Anbieter teilen sich öffentliche IPs, sodass ShieldsUP! eventuell das Anbieter-Gateway prüft."
        ),
        undoText: t3(
          "<strong>100% read-only:</strong> Viewing your device list, checking Have I Been Pwned, and running ShieldsUP! never modify any setting or install anything on your phone or computer.",
          "<strong>100% de solo lectura:</strong> Ver tus equipos conectados, revisar Have I Been Pwned o correr ShieldsUP! no instala nada ni cambia ningún ajuste en tus equipos.",
          "<strong>100% schreibgeschützt:</strong> Geräteliste prüfen, Have I Been Pwned und ShieldsUP! installieren nichts und verändern keinerlei Einstellungen."
        ),
        ctaLabel: t3("Checkup understood — Next →", "Entendido — Siguiente →", "Verstanden — Weiter →")
      },
      {
        id: "inter-preparedness",
        phase: t3("Intermediate • Part 3 of 3 • Checkup & Outage Readiness", "Intermedio • Parte 3 de 3 • Revisión y Preparación", "Fortgeschritten • Teil 3 von 3 • Heimnetz-Check & Vorsorge"),
        title: t3("Keep a calm offline buffer for bank or utility outages", "Ten un respaldo tranquilo para apagones o caídas de bancos", "Ein ruhiger Offline-Puffer für Bank- oder Stromausfälle"),
        body: t3(
          "Even when <em>your</em> devices are locked down, banks, retirement portals, or utilities can go offline for days during cyber incidents or storms. Four gentle habits keep life smooth: <strong>(1)</strong> a backup card at a 2nd bank + modest private cash, <strong>(2)</strong> quarterly offline PDF statements & real phone numbers, <strong>(3)</strong> a 3–7 day water/food/power-bank buffer, and <strong>(4)</strong> pausing 10 seconds before clicking any urgent “account restored” text. <a href='preparedness.html'>See full Preparedness Plan →</a>",
          "Incluso cuando <em>tus</em> equipos están protegidos, un banco o servicio público puede caerse varios días por un incidente o tormenta. Cuatro hábitos sencillos te dan paz: <strong>(1)</strong> tarjeta de respaldo en un 2.º banco + algo de efectivo en privado, <strong>(2)</strong> copias trimestrales en PDF y teléfonos reales fuera de línea, <strong>(3)</strong> reserva de 3–7 días de agua, comida y batería, y <strong>(4)</strong> pausar 10 segundos antes de tocar mensajes urgentes. <a href='preparedness.html'>Ver Plan de Preparación →</a>",
          "Selbst wenn <em>Ihre</em> Geräte sicher sind, können Banken oder Versorger bei Störungen tagelang offline sein. Vier ruhige Gewohnheiten helfen sofort: <strong>(1)</strong> Zweitkarte bei einer 2. Bank + etwas privates Bargeld, <strong>(2)</strong> vierteljährliche Offline-Kontoauszüge & Telefonnummern, <strong>(3)</strong> 3–7 Tage Wasser/Vorrat/Powerbank und <strong>(4)</strong> 10 Sekunden Pause vor jedem hektischen „Konto wiederhergestellt“-Link. <a href='preparedness.html'>Zum Vorsorge-Plan →</a>"
        ),
        svg: svgOutageBuffer(),
        whatIsTitle: t3("Why is offline readiness part of a cybersecurity plan?", "¿Por qué la preparación sin internet forma parte de la ciberseguridad?", "Warum gehört Offline-Vorsorge zur Cybersicherheit?"),
        whatIsBody: t3(
          "Cybersecurity isn’t only stopping hackers — it’s also staying calm and comfortable if a company you rely on gets hacked and takes its website offline for a week. Plus, scammers love sending fake “click here to restore access” messages during outages, so being prepared lets you ignore them calmly.",
          "La ciberseguridad no es solo frenar ataques: también es vivir tranquilo si un banco o empresa que usas sufre un incidente y apaga su web por unos días. Además, los estafadores aprovechan las caídas para mandar enlaces falsos — estar preparado te permite ignorarlos sin estrés.",
          "Cybersicherheit bedeutet nicht nur Angriffe abzuwehren, sondern auch ruhig zu bleiben, falls ein Dienstleister nach einem Vorfall tagelang offline ist. Und weil Betrüger bei Ausfällen massenhaft Fake-Links schicken, schützt gute Vorsorge doppelt."
        ),
        undoText: t3(
          "<strong>Completely flexible:</strong> Adjust your supplies anytime, and whenever you save fresh quarterly PDF statements, cross-cut shred old paper copies and empty your computer’s Trash after deleting outdated files.",
          "<strong>Totalmente flexible:</strong> Ajusta tus reservas cuando quieras, y cada vez que guardes nuevos estados de cuenta trimestrales, tritura los viejos y vacía la Papelera de tu computadora.",
          "<strong>Völlig flexibel:</strong> Passen Sie Vorräte jederzeit an — und wenn Sie neue Quartals-PDFs speichern, schreddern Sie alte Ausdrucke und leeren Sie den Papierkorb."
        ),
        ctaLabel: t3("See My Intermediate Finish →", "Ver mi Resumen Intermedio →", "Zur Fortgeschrittenen-Übersicht →")
      },
      {
        id: "inter-done",
        phase: t3("Intermediate Complete! • Well Done", "¡Nivel Intermedio Completado! • ¡Excelente!", "Fortgeschritten abgeschlossen! • Großartig"),
        title: t3("Outstanding work — your extra security shields are in place", "Excelente trabajo — tus escudos extra de seguridad están listos", "Großartige Arbeit — Ihre zusätzlichen Schutzschilde stehen"),
        body: t3(
          "You’ve gone well beyond the basics — separating smart gadgets, filtering scam websites at the router, tidying old email permissions, backing up offline, and preparing for outages. Remember: you never have to do everything in one sitting; come back whenever you like.",
          "Has ido mucho más allá de lo básico: separaste aparatos inteligentes, filtraste sitios de estafa desde el router, limpiaste permisos viejos de correo, hiciste tu respaldo físico y te preparaste para caídas. Recuerda: puedes volver a cualquier paso cuando quieras sin presión.",
          "Sie sind weit über die Grundlagen hinausgegangen — Smart-Geräte getrennt, Betrugsseiten am Router gefiltert, alte E-Mail-Rechte aufgeräumt, offline gesichert und für Ausfälle vorgesorgt. Sie können jederzeit entspannt zurückkehren."
        ),
        svg: svgInterCelebration(),
        isFinal: true
      }
    ];
  }

  // ---------- ADVANCED TRACK FRIENDLY TRILINGUAL SVGs ----------

  function svgFirewalla() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 278" role="img" aria-label="${t3("Friendly diagram showing a dedicated Firewalla hardware firewall sitting between your ISP modem and Wi-Fi access point", "Diagrama amigable mostrando un firewall dedicado Firewalla entre el módem del proveedor y tu punto de acceso Wi-Fi", "Freundliche Grafik einer dedizierten Firewalla-Firewall zwischen Anbieter-Modem und WLAN-Access-Point")}">
        <defs>
          <linearGradient id="gwAdvBg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eef2ff"/>
            <stop offset="100%" stop-color="#fffbeb"/>
          </linearGradient>
        </defs>
        <rect width="640" height="278" rx="18" fill="url(#gwAdvBg1)"/>

        <!-- Left: ISP Modem (Bridge Mode) -->
        <rect x="22" y="66" width="142" height="146" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
        <rect x="36" y="82" width="114" height="28" rx="8" fill="#f1f5f9"/>
        <text x="93" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">${t3("ISP Modem", "Módem ISP", "Anbieter-Modem")}</text>
        <rect x="52" y="128" width="82" height="30" rx="7" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>
        <circle cx="68" cy="143" r="4" fill="#22c55e"/>
        <circle cx="82" cy="143" r="4" fill="#22c55e"/>
        <text x="93" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${t3("Bridge Mode", "Modo Puente", "Bridge-Modus")}</text>
        <text x="93" y="198" text-anchor="middle" font-size="10" fill="#64748b">${t3("(Plain pipe only)", "(Solo puente)", "(Nur Durchleitung)")}</text>

        <!-- Arrow 1 -->
        <line x1="168" y1="139" x2="200" y2="139" stroke="#4f46e5" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 192 131 L 202 139 L 192 147" fill="none" stroke="#4f46e5" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Center: Firewalla Dedicated Firewall -->
        <rect x="206" y="28" width="228" height="222" rx="18" fill="#ffffff" stroke="#4f46e5" stroke-width="2.8"/>
        <rect x="222" y="42" width="196" height="32" rx="9" fill="#eef2ff"/>
        <text x="320" y="63" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3730a3">Firewalla Purple / Gold</text>

        <!-- Shield badge -->
        <path d="M 320 84 L 350 96 L 350 119 C 350 137 337 150 320 157 C 303 150 290 137 290 119 L 290 96 Z" fill="#4f46e5"/>
        <path d="M 307 120 L 316 129 L 334 109" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>

        <rect x="222" y="168" width="196" height="66" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.6"/>
        <text x="320" y="187" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("✓ Auto-blocks threats", "✓ Bloquea amenazas solo", "✓ Blockt Gefahren auto.")}</text>
        <text x="320" y="204" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("✓ Quarantines strangers", "✓ Aísla intrusos nuevos", "✓ Quarantäne für Fremde")}</text>
        <text x="320" y="222" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${t3("$0/mo • Simple phone app", "$0/mes • App sencilla", "0 €/Mo. • Einfache App")}</text>

        <!-- Arrow 2 -->
        <line x1="438" y1="139" x2="470" y2="139" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 462 131 L 472 139 L 462 147" fill="none" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Right: Wi-Fi Access Point -->
        <rect x="476" y="66" width="142" height="146" rx="14" fill="#ffffff" stroke="#16a34a" stroke-width="2.2"/>
        <rect x="490" y="82" width="114" height="28" rx="8" fill="#dcfce7"/>
        <text x="547" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">${t3("Wi-Fi AP", "Antena Wi-Fi", "WLAN-AP")}</text>
        <path d="M 527 136 Q 547 116 567 136" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
        <path d="M 535 147 Q 547 135 559 147" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="547" cy="156" r="5" fill="#16a34a"/>
        <text x="547" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Firewalla AP7</text>
        <text x="547" y="198" text-anchor="middle" font-size="10" fill="#475569">${t3("or UniFi AP", "o antena UniFi", "oder UniFi AP")}</text>
      </svg>`;
  }

  function svgMacAllowlist() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 286" role="img" aria-label="${t3("Two-step MAC allow-list drawing: first turn OFF Private Wi-Fi Address on home phones, then turn ON MAC Allow-List in your router", "Dibujo en 2 pasos de Lista Blanca MAC: primero apagar Dirección Wi-Fi Privada en tus celulares de casa y luego encender Lista MAC en el router", "2-Schritte-MAC-Filter-Grafik: zuerst Private WLAN-Adresse auf eigenen Handys AUS, dann MAC-Allow-List im Router EIN")}">
        <rect width="640" height="286" rx="18" fill="#f8fafc"/>

        <!-- Left: Step 1 on Family Phone FIRST -->
        <rect x="24" y="20" width="278" height="246" rx="22" fill="#ffffff" stroke="#d97706" stroke-width="2.4"/>
        <rect x="40" y="34" width="246" height="32" rx="9" fill="#fef3c7"/>
        <text x="163" y="55" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">${t3("STEP 1: ON EACH PHONE FIRST", "PASO 1: PRIMERO EN TU CELULAR", "SCHRITT 1: ZUERST AM HANDY")}</text>

        <rect x="40" y="80" width="246" height="82" rx="12" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.8"/>
        <text x="54" y="102" font-size="11" font-weight="700" fill="#78350f">${t3("Wi-Fi → HomeWiFi → (i)", "Wi-Fi → MiCasa → (i)", "WLAN → HeimWLAN → (i)")}</text>
        <text x="54" y="124" font-size="12" font-weight="800" fill="#0f172a">${t3("Private Wi-Fi Address", "Dirección Wi-Fi Privada", "Private WLAN-Adresse")}</text>
        <text x="54" y="146" font-size="10.5" fill="#92400e">${t3("Turn OFF for Home Wi-Fi only", "Apagar solo en tu casa", "Nur für Heim-WLAN auf AUS")}</text>
        <rect x="220" y="110" width="52" height="26" rx="13" fill="#cbd5e1"/>
        <circle cx="233" cy="123" r="9.5" fill="#ffffff"/>

        <rect x="40" y="176" width="246" height="72" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
        <text x="163" y="198" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${t3("Why do this first?", "¿Por qué hacerlo primero?", "Warum zuerst?")}</text>
        <text x="163" y="216" text-anchor="middle" font-size="10.5" fill="#475569">${t3("Stops your phone changing its", "Evita que tu celular cambie su", "Verhindert, dass Ihr Handy")}</text>
        <text x="163" y="232" text-anchor="middle" font-size="10.5" fill="#475569">${t3("ID & locking itself out!", "ID y se quede sin Wi-Fi.", "sich selbst aussperrt!")}</text>

        <!-- Arrow -->
        <line x1="308" y1="143" x2="332" y2="143" stroke="#4f46e5" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 325 135 L 334 143 L 325 151" fill="none" stroke="#4f46e5" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Right: Step 2 in Router App -->
        <rect x="338" y="20" width="278" height="246" rx="22" fill="#ffffff" stroke="#4f46e5" stroke-width="2.4"/>
        <rect x="354" y="34" width="246" height="32" rx="9" fill="#eef2ff"/>
        <text x="477" y="55" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">${t3("STEP 2: ROUTER ALLOW-LIST", "PASO 2: LISTA DEL ROUTER", "SCHRITT 2: ROUTER-LISTE")}</text>

        <rect x="354" y="80" width="246" height="36" rx="9" fill="#f0fdf4" stroke="#86efac"/>
        <text x="368" y="103" font-size="11.5" font-weight="700" fill="#0f172a">${t3("My Phone", "Mi Celular", "Mein Handy")} <tspan font-family="ui-monospace, monospace" font-size="10" fill="#64748b">A4:5E:60…</tspan></text>
        <text x="588" y="103" text-anchor="end" font-size="11.5" font-weight="800" fill="#16a34a">✓</text>

        <rect x="354" y="124" width="246" height="36" rx="9" fill="#f0fdf4" stroke="#86efac"/>
        <text x="368" y="147" font-size="11.5" font-weight="700" fill="#0f172a">${t3("My Laptop", "Mi Laptop", "Mein Laptop")} <tspan font-family="ui-monospace, monospace" font-size="10" fill="#64748b">B8:27:EB…</tspan></text>
        <text x="588" y="147" text-anchor="end" font-size="11.5" font-weight="800" fill="#16a34a">✓</text>

        <rect x="354" y="168" width="246" height="36" rx="9" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="368" y="191" font-size="11.5" font-weight="700" fill="#991b1b">${t3("Unknown Device", "Equipo Desconocido", "Fremdes Gerät")}</text>
        <text x="588" y="191" text-anchor="end" font-size="11" font-weight="800" fill="#dc2626">${t3("Blocked", "Bloqueado", "Blockiert")}</text>

        <text x="477" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${t3("Extra speed bump on top of WPA3", "Capa extra sobre tu clave WPA3", "Zusatz-Schutz über WPA3")}</text>
      </svg>`;
  }

  function svgHardwareKeys() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 278" role="img" aria-label="${t3("Friendly drawing of two physical YubiKey hardware security keys: one daily key and one backup key stored in a home safe", "Dibujo amigable de dos llaves físicas YubiKey: una de uso diario y una de respaldo guardada en tu caja fuerte", "Freundliche Zeichnung zweier physischer Sicherheitsschlüssel (YubiKey): ein Alltagsschlüssel und ein Reserveschlüssel im Safe")}">
        <defs>
          <linearGradient id="gwAdvBg3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0fdf4"/>
            <stop offset="100%" stop-color="#eef2ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="278" rx="18" fill="url(#gwAdvBg3)"/>

        <!-- Left: Daily Hardware Key -->
        <rect x="24" y="22" width="286" height="234" rx="16" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>
        <rect x="42" y="38" width="250" height="30" rx="8" fill="#dcfce7"/>
        <text x="167" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">${t3("KEY #1: DAILY KEY (USB / NFC)", "LLAVE #1: USO DIARIO", "SCHLÜSSEL #1: ALLTAG")}</text>

        <!-- Friendly YubiKey shape -->
        <rect x="86" y="92" width="38" height="30" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
        <rect x="122" y="84" width="126" height="46" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        <circle cx="176" cy="107" r="14" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/>
        <text x="176" y="112" text-anchor="middle" font-size="12" font-weight="900" fill="#78350f">y</text>
        <circle cx="228" cy="107" r="6" fill="#f8fafc"/>

        <text x="167" y="162" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${t3("Tap to sign in — zero codes", "Toca para entrar — sin códigos", "Antippen statt Zahlencodes")}</text>
        <rect x="42" y="178" width="250" height="58" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
        <text x="167" y="200" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">${t3("✓ Phishing-proof hardware lock", "✓ Inmune a sitios falsos", "✓ Phishing-sichere Hardware")}</text>
        <text x="167" y="220" text-anchor="middle" font-size="10.5" fill="#166534">${t3("Works on Google, Apple & Vault", "Sirve en Google, Apple y Bóveda", "Für Google, Apple & Tresor")}</text>

        <!-- Right: Spare Backup Key in Safe -->
        <rect x="330" y="22" width="286" height="234" rx="16" fill="#ffffff" stroke="#4f46e5" stroke-width="2.4"/>
        <rect x="348" y="38" width="250" height="30" rx="8" fill="#eef2ff"/>
        <text x="473" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">${t3("KEY #2: SPARE IN HOME SAFE", "LLAVE #2: RESPALDO EN SAFE", "SCHLÜSSEL #2: RESERVE IM SAFE")}</text>

        <!-- Second key slightly tinted blue-silver -->
        <rect x="392" y="92" width="38" height="30" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
        <rect x="428" y="84" width="126" height="46" rx="10" fill="#312e81" stroke="#1e1b4b" stroke-width="2"/>
        <circle cx="482" cy="107" r="14" fill="#93c5fd" stroke="#3b82f6" stroke-width="2.5"/>
        <text x="482" y="112" text-anchor="middle" font-size="12" font-weight="900" fill="#1e3a8a">y</text>
        <circle cx="534" cy="107" r="6" fill="#f8fafc"/>

        <text x="473" y="162" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${t3("Always register TWO keys!", "¡Siempre registra DOS llaves!", "Immer ZWEI Schlüssel koppeln!")}</text>
        <rect x="348" y="178" width="250" height="58" rx="11" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
        <text x="473" y="200" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">${t3("✓ Zero lockout fear", "✓ Cero miedo a quedarte fuera", "✓ Kein Aussperr-Risiko")}</text>
        <text x="473" y="220" text-anchor="middle" font-size="10.5" fill="#475569">${t3("Lost Key #1? Key #2 unlocks all", "¿Perdiste #1? #2 abre todo", "Nr. 1 weg? Nr. 2 öffnet alles")}</text>
      </svg>`;
  }

  function svgKeePassXC() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 278" role="img" aria-label="${t3("Drawing of a 100 percent offline encrypted KeePassXC vault file synced to an encrypted external backup drive", "Dibujo de una bóveda local 100 por ciento fuera de internet KeePassXC copiada en un disco externo de respaldo", "Zeichnung eines 100 Prozent lokalen KeePassXC-Tresors mit Kopie auf einer externen Backup-Festplatte")}">
        <rect width="640" height="278" rx="18" fill="#f8fafc"/>

        <!-- Left: Local Encrypted .kdbx Vault -->
        <rect x="24" y="24" width="280" height="230" rx="16" fill="#ffffff" stroke="#15803d" stroke-width="2.4"/>
        <rect x="40" y="40" width="248" height="32" rx="9" fill="#dcfce7"/>
        <text x="164" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">${t3("100% OFFLINE VAULT FILE", "BÓVEDA 100% LOCAL", "100% OFFLINE-TRESOR")}</text>

        <rect x="78" y="88" width="172" height="58" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
        <text x="164" y="114" text-anchor="middle" font-size="14" font-weight="800" font-family="ui-monospace, monospace" fill="#14532d">vault.kdbx</text>
        <text x="164" y="133" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">KeePassXC • AES-256</text>

        <text x="164" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${t3("Zero cloud servers to breach", "Cero servidores en la nube", "Keine Cloud-Server angreifbar")}</text>
        <text x="164" y="196" text-anchor="middle" font-size="10.5" fill="#475569">${t3("Open-source • Supports YubiKey", "Código abierto • Soporta YubiKey", "Open Source • YubiKey-fähig")}</text>
        <text x="164" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">${t3("Great as main or emergency vault", "Ideal como bóveda o respaldo", "Ideal als Haupt- oder Notfall-Tresor")}</text>

        <!-- Arrow -->
        <line x1="310" y1="139" x2="344" y2="139" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 336 131 L 346 139 L 336 147" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Right: Encrypted External Backup -->
        <rect x="352" y="24" width="264" height="230" rx="16" fill="#ffffff" stroke="#d97706" stroke-width="2.4"/>
        <rect x="368" y="40" width="232" height="32" rx="9" fill="#fef3c7"/>
        <text x="484" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">${t3("GOLDEN RULE: BACK IT UP!", "REGLA DE ORO: ¡RESPÁLDALA!", "GOLDENE REGEL: BACKUP!")}</text>

        <rect x="414" y="88" width="140" height="58" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <circle cx="444" cy="117" r="10" fill="#2563eb"/>
        <text x="498" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">${t3("USB / Drive", "Disco USB", "USB-Platte")}</text>
        <text x="498" y="131" text-anchor="middle" font-size="10" fill="#475569">${t3("2+ Copies ✓", "2+ Copias ✓", "2+ Kopien ✓")}</text>

        <rect x="368" y="164" width="232" height="72" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
        <text x="484" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${t3("You own the backups", "Tú controlas tus respaldos", "Sie sichern die Datei selbst")}</text>
        <text x="484" y="204" text-anchor="middle" font-size="10.5" fill="#78350f">${t3("Keep copies on an external drive", "Guarda copia en disco externo", "Kopie auf externer Platte")}</text>
        <text x="484" y="220" text-anchor="middle" font-size="10.5" fill="#78350f">${t3("so a dead PC never loses logins.", "por si falla tu computadora.", "schützt bei PC-Defekt.")}</text>
      </svg>`;
  }

  function svgLabelOpsec() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 272" role="img" aria-label="${t3("Three-step offline label printer OPSEC diagram: print partial passphrase offline, power cycle printer to clear RAM, and destroy the thermal ink ribbon", "Diagrama OPSEC de 3 pasos para etiquetadora sin internet: imprimir frase parcial, apagar y encender para limpiar memoria y destruir la cinta térmica", "3-Schritte-OPSEC-Grafik für Offline-Etikettendrucker: Teil-Passphrase drucken, aus- und einschalten für RAM-Löschung, Farbband vernichten")}">
        <rect width="640" height="272" rx="18" fill="#fffbeb"/>

        <!-- Step 1 -->
        <rect x="20" y="26" width="188" height="220" rx="15" fill="#ffffff" stroke="#16a34a" stroke-width="2.2"/>
        <circle cx="114" cy="56" r="16" fill="#16a34a"/>
        <text x="114" y="61" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">1</text>
        <text x="114" y="92" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${t3("Print Partial Label", "Etiqueta Parcial", "Teil-Etikett drucken")}</text>
        <rect x="34" y="106" width="160" height="36" rx="8" fill="#f0fdf4" stroke="#86efac"/>
        <text x="114" y="129" text-anchor="middle" font-size="11" font-weight="800" font-family="ui-monospace, monospace" fill="#14532d">mango-river-[head]</text>
        <text x="114" y="168" text-anchor="middle" font-size="10.5" fill="#475569">${t3("Air-gapped P-Touch", "Etiquetadora sin Wi-Fi", "Offline-Drucker (o. WLAN)")}</text>
        <text x="114" y="186" text-anchor="middle" font-size="10.5" fill="#475569">${t3("Keep 1 piece strictly", "Deja 1 parte solo", "1 Teil bleibt nur")}</text>
        <text x="114" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">${t3("in your head ✓", "en tu memoria ✓", "im Kopf ✓")}</text>

        <!-- Step 2 -->
        <rect x="226" y="26" width="188" height="220" rx="15" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>
        <circle cx="320" cy="56" r="16" fill="#2563eb"/>
        <text x="320" y="61" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">2</text>
        <text x="320" y="92" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${t3("Clear & Power Cycle", "Limpiar y Reiniciar", "Leeren & Neustarten")}</text>
        <rect x="240" y="106" width="160" height="36" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="320" y="129" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">${t3("OFF → ON (Clears RAM)", "APAGAR → ENCENDER", "AUS → EIN (RAM leer)")}</text>
        <text x="320" y="168" text-anchor="middle" font-size="10.5" fill="#475569">${t3("Never save to printer", "Nunca guardar en", "Nie im Gerätespeicher")}</text>
        <text x="320" y="186" text-anchor="middle" font-size="10.5" fill="#475569">${t3("File memory — clear", "memoria de archivos;", "ablegen — Text löschen")}</text>
        <text x="320" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">${t3("screen & reboot ✓", "borra y reinicia ✓", "& neu starten ✓")}</text>

        <!-- Step 3 -->
        <rect x="432" y="26" width="188" height="220" rx="15" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>
        <circle cx="526" cy="56" r="16" fill="#dc2626"/>
        <text x="526" y="61" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">3</text>
        <text x="526" y="92" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${t3("Destroy Ink Ribbon", "Destruir la Cinta", "Farbband vernichten")}</text>
        <rect x="446" y="106" width="160" height="36" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="526" y="129" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">${t3("Cut Ribbon Before Trash", "Cortar Cinta Antes", "Band vor Müll zerschneiden")}</text>
        <text x="526" y="168" text-anchor="middle" font-size="10.5" fill="#475569">${t3("Thermal tape keeps a", "La cinta térmica guarda", "Thermoband behält ein")}</text>
        <text x="526" y="186" text-anchor="middle" font-size="10.5" fill="#475569">${t3("readable negative of", "un negativo legible de", "lesbares Negativ Ihres")}</text>
        <text x="526" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">${t3("every word printed!", "¡cada palabra impresa!", "gedruckten Textes!")}</text>
      </svg>`;
  }

  function svgAdvCelebration() {
    return `
      <svg class="guided-svg" viewBox="0 0 640 240" role="img" aria-label="${t3("Navy, emerald, and gold triple security crest celebrating completion of all three walkthrough levels", "Escudo marino, verde y dorado celebrando haber completado los tres niveles de protección", "Dunkelblau-goldenes Sicherheitsschild als Feier aller drei abgeschlossenen Schutzstufen")}">
        <defs>
          <linearGradient id="gwBgAdvDone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eef2ff"/>
            <stop offset="50%" stop-color="#f0fdf4"/>
            <stop offset="100%" stop-color="#fefce8"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" rx="18" fill="url(#gwBgAdvDone)"/>
        <circle cx="320" cy="112" r="78" fill="#e0e7ff"/>
        <path d="M 320 42 L 382 66 L 382 116 C 382 154 355 180 320 192 C 285 180 258 154 258 116 L 258 66 Z" fill="#1e1b4b" stroke="#f59e0b" stroke-width="4.5"/>
        <path d="M 320 56 L 368 74 L 368 114 C 368 144 347 166 320 176 C 293 166 272 144 272 114 L 272 74 Z" fill="#312e81"/>
        <path d="M 294 116 L 312 134 L 350 94" fill="none" stroke="#4ade80" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="188" cy="74" r="7" fill="#f59e0b" opacity="0.9"/>
        <circle cx="452" cy="80" r="7" fill="#22c55e" opacity="0.9"/>
        <circle cx="216" cy="166" r="6" fill="#6366f1" opacity="0.85"/>
        <circle cx="426" cy="166" r="7" fill="#f59e0b" opacity="0.85"/>
        <text x="320" y="220" text-anchor="middle" font-size="15" font-weight="800" fill="#1e1b4b">${t3("All 3 Levels Complete — Calm, Resilient & Hardened!", "¡Los 3 Niveles Completados — Tranquilo y Blindado!", "Alle 3 Stufen geschafft — ruhig, stark & umfassend geschützt!")}</text>
      </svg>`;
  }

  // ---------- 6 ADVANCED GUIDED SCREENS ----------

  function getAdvancedSteps() {
    return [
      {
        id: "adv-firewalla",
        phase: t3("Advanced • Part 1 of 2 • Maximum Network Defense", "Avanzado • Parte 1 de 2 • Máxima Defensa de Red", "Experte • Teil 1 von 2 • Maximaler Netzwerkschutz"),
        title: t3("Consider a dedicated hardware firewall (Firewalla)", "Considera un firewall físico dedicado (Firewalla)", "Erwägen Sie eine dedizierte Hardware-Firewall (Firewalla)"),
        body: t3(
          "If you want maximum home visibility with zero monthly fees, a dedicated security firewall like <strong>Firewalla Purple</strong> or <strong>Firewalla Gold</strong> sits between your ISP modem (in Bridge Mode) and your Wi-Fi access point (such as <em>Firewalla AP7</em>). It has a tiny attack surface, automatically blocks threats, and puts unknown devices in quarantine until you tap Approve. <a href='buying-router.html'>Compare Firewalla &amp; UniFi →</a>",
          "Si buscas máxima visibilidad en tu red sin cuotas mensuales, un firewall físico dedicado como <strong>Firewalla Purple</strong> o <strong>Firewalla Gold</strong> se coloca entre el módem del proveedor (en Modo Puente) y tu antena Wi-Fi (como <em>Firewalla AP7</em>). Tiene una superficie de ataque mínima, bloquea amenazas automáticamente y pone en cuarentena a equipos desconocidos hasta que los apruebes. <a href='buying-router.html'>Comparar Firewalla y UniFi →</a>",
          "Für maximale Heimnetz-Sicherheit ohne Monatsgebühren sitzt eine dedizierte Firewall wie <strong>Firewalla Purple</strong> oder <strong>Firewalla Gold</strong> zwischen Anbieter-Modem (Bridge-Modus) und WLAN-Access-Point (z. B. <em>Firewalla AP7</em>). Sie hat eine winzige Angriffsfläche, blockt Bedrohungen automatisch und stellt unbekannte Geräte unter Quarantäne, bis Sie sie freigeben. <a href='buying-router.html'>Firewalla &amp; UniFi vergleichen →</a>"
        ),
        svg: svgFirewalla(),
        whatIsTitle: t3("Do I really need Firewalla if I already locked down my router?", "¿Realmente necesito Firewalla si ya aseguré mi router?", "Brauche ich Firewalla, wenn mein Router schon abgesichert ist?"),
        whatIsBody: t3(
          "<strong>No — it’s strictly optional!</strong> A properly configured UniFi router (or hardened ISP box) already protects most homes well. Firewalla is an extra upgrade for people who love seeing live traffic alerts, automatic intrusion blocking, and instant quarantine of unfamiliar gadgets.",
          "<strong>No — es 100% opcional.</strong> Un router UniFi bien configurado (o el del proveedor bien asegurado) ya protege muy bien a la mayoría de los hogares. Firewalla es un extra ideal si disfrutas alertas en vivo, bloqueo automático de intrusos y cuarentena instantánea.",
          "<strong>Nein — völlig optional!</strong> Ein sauber konfigurierter UniFi-Router (oder abgesicherter Anbieter-Router) reicht für die meisten Haushalte. Firewalla ist ein starkes Upgrade für alle, die Live-Traffic-Schutz und automatische Geräte-Quarantäne wünschen."
        ),
        undoText: t3(
          "<strong>Instant rollback:</strong> Keeping your previous router on a shelf means if you ever want to switch back, simply unplug Firewalla and reconnect your old router — your original Wi-Fi returns in 2 minutes.",
          "<strong>Reversión instantánea:</strong> Si guardas tu router anterior cerca, volver atrás toma 2 minutos: solo desenchufa Firewalla y reconecta el cable a tu router anterior.",
          "<strong>Sofortige Rückkehr:</strong> Bewahren Sie Ihren bisherigen Router auf — falls etwas nicht passt, stecken Sie einfach um und Ihr altes WLAN ist in 2 Minuten wieder da."
        ),
        ctaLabel: t3("Got it — Next Step →", "Listo — Siguiente Paso →", "Verstanden — Nächster Schritt →")
      },
      {
        id: "adv-mac-allowlist",
        phase: t3("Advanced • Part 1 of 2 • Maximum Network Defense", "Avanzado • Parte 1 de 2 • Máxima Defensa de Red", "Experte • Teil 1 von 2 • Maximaler Netzwerkschutz"),
        title: t3("Restrict Wi-Fi to pre-approved devices (MAC Allow-List)", "Permite solo equipos aprobados en tu Wi-Fi (Lista Blanca MAC)", "WLAN auf freigegebene Geräte beschränken (MAC-Allow-List)"),
        body: t3(
          "An optional extra speed bump on top of a strong WPA3 password: tell your router to only allow specific hardware IDs (<strong>MAC addresses</strong>). <strong>Important order:</strong> on each family iPhone/Android, turn <em>Private Wi-Fi Address / Randomized MAC</em> <strong>OFF for your home Wi-Fi only</strong> <em>before</em> turning MAC Allow-Listing ON — otherwise phones rotate their ID and get blocked! <a href='configure-router.html'>See Extra Lockdown details →</a>",
          "Una capa adicional opcional sobre tu contraseña WPA3: dile a tu router que solo deje entrar los identificadores de hardware (<strong>direcciones MAC</strong>) que aprobaste. <strong>Orden clave:</strong> en cada iPhone o Android de tu casa, apaga <em>Dirección Wi-Fi Privada / MAC Aleatoria</em> <strong>solo para el Wi-Fi de tu casa</strong> <em>antes</em> de activar la lista — de lo contrario tu celular cambiará de ID y se desconectará. <a href='configure-router.html'>Ver detalles en Configurar Router →</a>",
          "Ein optionaler Zusatzschutz über Ihrem WPA3-Passwort: Erlauben Sie im Router nur vorab freigegebene Hardware-IDs (<strong>MAC-Adressen</strong>). <strong>Wichtige Reihenfolge:</strong> Schalten Sie auf jedem eigenen Handy zuerst <em>Private WLAN-Adresse / Zufällige MAC</em> <strong>nur für Ihr Heim-WLAN auf AUS</strong>, <em>bevor</em> Sie die MAC-Liste aktivieren — sonst sperrt sich das Handy aus! <a href='configure-router.html'>Mehr unter Router einrichten →</a>"
        ),
        svg: svgMacAllowlist(),
        whatIsTitle: t3("Why is MAC Allow-Listing considered Advanced (and not a replacement for WPA3)?", "¿Por qué la Lista MAC es Avanzada y no reemplaza una buena clave?", "Warum ist MAC-Allow-Listing „Experte“ und kein WPA3-Ersatz?"),
        whatIsBody: t3(
          "Every new guest phone, smart bulb, or replacement laptop must be manually added to the list before it can join, which adds a bit of maintenance. And because a determined local attacker can spoof a MAC address, treat it as a neat extra speed bump — never a substitute for a strong WPA3 passphrase.",
          "Cada visita nueva, bombillo inteligente o laptop nueva tendrá que agregarse a mano a la lista, lo que requiere un poco de mantenimiento. Además, un atacante muy técnico podría imitar una MAC, así que úsala como barrera extra y nunca como reemplazo de una buena clave WPA3.",
          "Jedes neue Gäste-Handy oder neue Gerät muss erst manuell freigegeben werden. Und da ein technisch versierter Angreifer MAC-Adressen fälschen kann, ist es eine sinnvolle Zusatzhürde — niemals Ersatz für ein starkes WPA3-Passwort."
        ),
        undoText: t3(
          "<strong>Easy 1-minute undo:</strong> If adding new devices ever feels annoying (or someone gets blocked), turn <strong>MAC Whitelisting OFF</strong> in your router app, then turn <strong>Private Wi-Fi Address</strong> back <strong>ON</strong> in your phone’s Wi-Fi settings for your home network.",
          "<strong>Deshacer en 1 minuto:</strong> Si agregar equipos se vuelve molesto o alguien queda bloqueado, apaga la <strong>Lista Blanca MAC</strong> en tu router y vuelve a encender <strong>Dirección Wi-Fi Privada</strong> en tu celular.",
          "<strong>In 1 Minute rückgängig:</strong> Falls neue Geräte nerven oder jemand blockiert wird, schalten Sie die <strong>MAC-Whitelist</strong> im Router einfach wieder <strong>AUS</strong> und aktivieren Sie die <strong>Private WLAN-Adresse</strong> am Handy wieder."
        ),
        ctaLabel: t3("Understood — Next →", "Entendido — Siguiente →", "Verstanden — Weiter →")
      },
      {
        id: "adv-hardware-keys",
        phase: t3("Advanced • Part 2 of 2 • Keys, Offline Vault & OPSEC", "Avanzado • Parte 2 de 2 • Llaves, Bóveda Local y OPSEC", "Experte • Teil 2 von 2 • Schlüssel, Offline-Tresor & OPSEC"),
        title: t3("Lock your Big 3 with physical Hardware Security Keys (YubiKey)", "Blinda tus 3 Grandes con Llaves Físicas de Seguridad (YubiKey)", "Sichern Sie Ihre 3 wichtigsten Konten mit physischen Schlüsseln (YubiKey)"),
        body: t3(
          "Even 6-digit authenticator codes can occasionally be tricked by a convincing fake login page. Physical <strong>FIDO2 hardware security keys</strong> (like <em>YubiKey</em>) check the real website domain cryptographically — they literally refuse to work on a scam site. <strong>Golden rule:</strong> always buy and register <strong>TWO keys</strong> (one for daily use, one backup stored in your home safe) on Google, Apple, and your Password Vault. <a href='identity-defense.html'>See Identity Defense guide →</a>",
          "Incluso los códigos de 6 dígitos pueden caer ante una página falsa muy convincente. Las <strong>llaves físicas de seguridad FIDO2</strong> (como <em>YubiKey</em>) verifican la web real criptográficamente — simplemente se niegan a funcionar en un sitio falso. <strong>Regla de oro:</strong> compra y registra siempre <strong>DOS llaves</strong> (una diaria y una de respaldo en tu caja fuerte) en Google, Apple y tu Bóveda. <a href='identity-defense.html'>Ver Defensa de Identidad →</a>",
          "Selbst 6-stellige App-Codes können auf täuschend echten Phishing-Seiten abgegriffen werden. Physische <strong>FIDO2-Sicherheitsschlüssel</strong> (wie <em>YubiKey</em>) prüfen die echte Domain kryptografisch — sie verweigern auf Betrugsseiten den Dienst. <strong>Goldene Regel:</strong> Immer <strong>ZWEI Schlüssel</strong> registrieren (einen für den Alltag, einen als Reserve im Safe) für Google, Apple und Ihren Tresor. <a href='identity-defense.html'>Zum Identitätsschutz →</a>"
        ),
        svg: svgHardwareKeys(),
        whatIsTitle: t3("What if I lose my daily YubiKey — will I be locked out forever?", "¿Qué pasa si pierdo mi YubiKey diario? ¿Pierdo mis cuentas?", "Was, wenn ich meinen Alltags-YubiKey verliere?"),
        whatIsBody: t3(
          "<strong>Not at all!</strong> That’s exactly why you register <strong>two keys</strong> (plus keep your printed recovery codes). If your daily key ever goes missing, you sign in calmly with your Backup Key from your safe, remove the lost key from your account settings, and pair a fresh spare whenever you’re ready.",
          "<strong>¡Para nada!</strong> Justo por eso registras <strong>dos llaves</strong> (además de tus códigos de respaldo). Si pierdes la llave diaria, entras tranquilo con tu Llave de Respaldo guardada en casa, borras la llave perdida de tu cuenta y agregas una nueva cuando quieras.",
          "<strong>Überhaupt nicht!</strong> Genau dafür registrieren Sie <strong>zwei Schlüssel</strong> (plus Wiederherstellungscodes). Geht Schlüssel #1 verloren, melden Sie sich mit Schlüssel #2 aus dem Safe an und entfernen den verlorenen Schlüssel in Sekunden."
        ),
        undoText: t3(
          "<strong>Two-Window Safety Rule:</strong> Keep Window A signed in while registering both keys and testing them in a Private window. You can remove a hardware key or fall back to your authenticator app anytime inside your account’s Security settings.",
          "<strong>Regla de Dos Ventanas:</strong> Mantén abierta tu Ventana A mientras registras ambas llaves y las pruebas en ventana privada. Siempre puedes quitar una llave física o volver a tu app autenticadora desde Seguridad.",
          "<strong>Zwei-Fenster-Sicherheitsregel:</strong> Lassen Sie Fenster A geöffnet, während Sie beide Schlüssel einrichten und testen. Sie können jeden Schlüssel jederzeit wieder aus den Sicherheitseinstellungen entfernen."
        ),
        ctaLabel: t3("Got it — Next →", "Entendido — Siguiente →", "Verstanden — Weiter →")
      },
      {
        id: "adv-keepassxc",
        phase: t3("Advanced • Part 2 of 2 • Keys, Offline Vault & OPSEC", "Avanzado • Parte 2 de 2 • Llaves, Bóveda Local y OPSEC", "Experte • Teil 2 von 2 • Schlüssel, Offline-Tresor & OPSEC"),
        title: t3("Optional: Keep a 100% offline local vault (KeePassXC)", "Opcional: Mantén una bóveda 100% local sin nube (KeePassXC)", "Optional: Ein 100 % lokaler Offline-Tresor (KeePassXC)"),
        body: t3(
          "Prefer zero cloud servers — or want a rock-solid offline emergency vault alongside your cloud manager? <strong>KeePassXC</strong> (free, open-source) stores every password in a single strongly encrypted <code>.kdbx</code> file right on your computer, and even pairs with a YubiKey. <strong>Important trade-off:</strong> because nothing syncs to a cloud automatically, <em>you own the backups</em> — keep regular copies of your <code>.kdbx</code> file on an external drive! <a href='passwords.html'>See Password Guide →</a>",
          "¿Prefieres cero servidores en la nube — o quieres una bóveda de recuperación 100% fuera de internet junto a tu gestor diario? <strong>KeePassXC</strong> (gratis y de código abierto) guarda todas tus claves en un archivo cifrado <code>.kdbx</code> en tu propia computadora e incluso funciona con YubiKey. <strong>Detalle clave:</strong> como no sube nada a la nube, <em>tú eres dueño de los respaldos</em> — guarda copias periódicas de tu archivo <code>.kdbx</code> en un disco externo. <a href='passwords.html'>Ver Guía de Contraseñas →</a>",
          "Möchten Sie ganz ohne Cloud-Server auskommen — oder einen felsenfesten Offline-Notfalltresor neben Ihrem Cloud-Manager führen? <strong>KeePassXC</strong> (kostenlos, Open Source) speichert alles in einer stark verschlüsselten <code>.kdbx</code>-Datei direkt auf Ihrem PC und unterstützt YubiKeys. <strong>Wichtig:</strong> Da nichts automatisch in der Cloud landet, <em>sind Sie selbst für Backups zuständig</em> — sichern Sie die <code>.kdbx</code>-Datei regelmäßig auf einer externen Festplatte! <a href='passwords.html'>Zum Passwort-Ratgeber →</a>"
        ),
        svg: svgKeePassXC(),
        hasAdvKeepassDrawer: true,
        whatIsTitle: t3("Can I use KeePassXC just as an offline backup while keeping Bitwarden/1Password/Proton Pass?", "¿Puedo usar KeePassXC solo como respaldo offline junto a Bitwarden, 1Password o Proton Pass?", "Kann ich KeePassXC nur als Offline-Backup neben meinem Cloud-Tresor nutzen?"),
        whatIsBody: t3(
          "<strong>Yes — that’s actually a favorite pro setup!</strong> Use Bitwarden, 1Password, or Proton Pass for effortless daily autofill on phones and browsers, and once or twice a year export your logins into a local encrypted KeePassXC <code>recovery.kdbx</code> file stored on an external backup drive.",
          "<strong>¡Sí — de hecho es una de las mejores combinaciones!</strong> Usa Bitwarden, 1Password o Proton Pass en el día a día para autocompletar sin esfuerzo, y una o dos veces al año exporta una copia a un archivo local cifrado <code>recovery.kdbx</code> en KeePassXC guardado en un disco externo.",
          "<strong>Ja — das ist sogar eine der beliebtesten Profi-Kombinationen!</strong> Nutzen Sie Bitwarden, 1Password oder Proton Pass bequem im Alltag und exportieren Sie 1–2× pro Jahr eine Offline-Kopie in eine verschlüsselte KeePassXC-<code>recovery.kdbx</code>-Datei auf Ihrer externen Festplatte."
        ),
        undoText: t3(
          "<strong>Completely non-destructive:</strong> Installing KeePassXC or creating a local <code>.kdbx</code> recovery file never touches your browser or cloud password manager. You can export to another manager or delete the local file anytime.",
          "<strong>Sin riesgos:</strong> Instalar KeePassXC o crear un archivo local <code>.kdbx</code> no modifica ni borra tu gestor actual. Puedes exportar tus datos o borrar el archivo local cuando quieras.",
          "<strong>Völlig risikofrei:</strong> KeePassXC ändert weder Ihren Browser noch Ihren Cloud-Manager. Sie können jederzeit exportieren oder die lokale Datei wieder löschen."
        ),
        ctaLabel: t3("Got it — Next →", "Entendido — Siguiente →", "Verstanden — Weiter →")
      },
      {
        id: "adv-label-opsec",
        phase: t3("Advanced • Part 2 of 2 • Keys, Offline Vault & OPSEC", "Avanzado • Parte 2 de 2 • Llaves, Bóveda Local y OPSEC", "Experte • Teil 2 von 2 • Schlüssel, Offline-Tresor & OPSEC"),
        title: t3("Offline label-printer OPSEC (partial phrase + destroy the ribbon)", "OPSEC para tu respaldo físico (frase parcial y destruir la cinta)", "Offline-Etikettendrucker-OPSEC (Teil-Passphrase & Farbband vernichten)"),
        body: t3(
          "When printing emergency labels on an air-gapped label printer (like a <em>Brother P-Touch PTD220</em> with zero Wi-Fi): <strong>(1)</strong> omit one short piece of your Master Passphrase (keep it strictly in your head) and store redundant unlabeled copies in 2+ safe places, <strong>(2)</strong> never save to File memory — clear the screen and power-cycle the printer OFF/ON to wipe RAM, and <strong>(3)</strong> <strong>destroy the thermal ink ribbon cartridge</strong> before throwing it away (it keeps a readable negative of everything printed!).",
          "Al imprimir etiquetas de emergencia en una etiquetadora sin Wi-Fi (como una <em>Brother P-Touch PTD220</em>): <strong>(1)</strong> omite una pequeña parte de tu Frase Maestra (guárdala solo en tu mente) y guarda copias sin título en 2+ lugares seguros, <strong>(2)</strong> nunca guardes en memoria de archivo — borra la pantalla y apaga/enciende el aparato para vaciar su memoria temporal, y <strong>(3)</strong> <strong>destruye la cinta térmica de tinta</strong> antes de botarla (conserva un negativo legible de todo lo impreso).",
          "Wenn Sie Notfall-Etiketten mit einem Offline-Etikettendrucker (z. B. <em>Brother P-Touch PTD220</em> ohne WLAN) drucken: <strong>(1)</strong> Lassen Sie ein kurzes Stück der Master-Passphrase weg (nur im Kopf merken) und lagern Sie unbeschriftete Kopien an 2+ sicheren Orten, <strong>(2)</strong> niemals im Gerätespeicher ablegen — Display leeren und Gerät aus-/einschalten (löscht RAM), und <strong>(3)</strong> <strong>vernichten Sie das Thermotransfer-Farbband</strong> vor dem Entsorgen (es speichert ein lesbares Negativ!)."
        ),
        svg: svgLabelOpsec(),
        whatIsTitle: t3("Why keep one piece in my head and store copies in 2+ locations?", "¿Por qué dejar una parte en la mente y guardar copias en 2+ lugares?", "Warum einen Teil im Kopf behalten und an 2+ Orten lagern?"),
        whatIsBody: t3(
          "Two copies (such as your home fireproof safe plus a trusted family member’s safe) protect you against fire or loss, while omitting a single piece (in whatever spot you choose) means even if a thief or stranger ever found one label, it still cannot unlock your vault.",
          "Dos copias (por ejemplo, tu caja fuerte ignífuga en casa y la de un familiar de confianza) te protegen contra incendios o extravíos, mientras que omitir una pequeña parte hace que, incluso si un extraño encontrara una etiqueta, no pueda abrir tu bóveda.",
          "Zwei Kopien (z. B. feuerfester Heim-Safe plus Safe einer Vertrauensperson) schützen vor Feuer oder Verlust — und das weggelassene Stück sorgt dafür, dass ein gefundenes Etikett allein Ihren Tresor niemals öffnet."
        ),
        undoText: t3(
          "<strong>Already printed on a Wi-Fi printer or tossed an intact ribbon?</strong> Don’t panic — simply change your Master Passphrase calmly inside your password vault, shred the old paper copy, and make a fresh offline backup.",
          "<strong>¿Ya habías impreso en una impresora Wi-Fi o botaste una cinta entera?</strong> Sin estrés — simplemente cambia tu Frase Maestra en tu bóveda, tritura el papel viejo y haz un respaldo físico nuevo.",
          "<strong>Schon per WLAN gedruckt oder ein ganzes Farbband entsorgt?</strong> Kein Grund zur Sorge — ändern Sie Ihre Master-Passphrase einfach in Ruhe im Tresor, schreddern Sie den alten Zettel und erstellen Sie ein frisches Offline-Backup."
        ),
        ctaLabel: t3("See My Advanced Finish →", "Ver mi Resumen Avanzado →", "Zur Experten-Übersicht →")
      },
      {
        id: "adv-done",
        phase: t3("Advanced Complete! • Full 3-Tier Mastery", "¡Nivel Avanzado Completado! • 3 Niveles Listos", "Experte abgeschlossen! • Alle 3 Stufen gemeistert"),
        title: t3("Bravo — you’ve explored every layer of personal digital defense", "Bravo — has recorrido todas las capas de defensa digital personal", "Bravo — Sie haben alle drei Schutzebenen vollständig erkundet"),
        body: t3(
          "From locking down your home Wi-Fi and passwords, to filtering scam sites and auditing email permissions, to hardware keys, offline vaults, and OPSEC — you now have a calm, resilient security posture that puts you ahead of 99% of households. Revisit any track anytime at your own pace.",
          "Desde proteger tu Wi-Fi y contraseñas, filtrar estafas y limpiar tu correo, hasta llaves físicas, bóvedas offline y OPSEC — hoy cuentas con una defensa tranquila y resiliente superior al 99% de los hogares. Vuelve a cualquier recorrido cuando gustes.",
          "Vom Absichern Ihres WLANs und Ihrer Passwörter über sicheres DNS und E-Mail-Aufräumen bis zu Hardware-Schlüsseln, Offline-Tresor und OPSEC — Sie verfügen jetzt über einen ruhigen, krisenfesten Schutz auf höchstem Niveau. Kehren Sie jederzeit zu jeder Stufe zurück."
        ),
        svg: svgAdvCelebration(),
        isFinal: true
      }
    ];
  }

  // ---------- INLINE 4-4-4-4 CALM BREATHER ----------

  let breathTimer = null;
  let breathRunning = false;

  function stopBreather() {
    if (breathTimer) {
      clearInterval(breathTimer);
      breathTimer = null;
    }
    breathRunning = false;
    const orb = document.getElementById("guidedBreathOrb");
    const lbl = document.getElementById("guidedBreathLabel");
    const btn = document.getElementById("guidedBreathStartBtn");
    if (orb) orb.className = "guided-breath-orb";
    if (lbl) lbl.textContent = t3("Ready", "Listo", "Bereit");
    if (btn) btn.textContent = t3("Start Calm Breathing", "Iniciar Respiración Tranquila", "Ruhige Atmung starten");
  }

  function startBreather() {
    stopBreather();
    breathRunning = true;
    const orb = document.getElementById("guidedBreathOrb");
    const lbl = document.getElementById("guidedBreathLabel");
    const btn = document.getElementById("guidedBreathStartBtn");
    if (btn) btn.textContent = t3("Pause", "Detener", "Pause");

    const lang = getLang();
    const phases = lang === "es"
      ? [
          { text: "Inhala…", cls: "inhale" },
          { text: "Sostén…", cls: "hold" },
          { text: "Exhala…", cls: "exhale" },
          { text: "Descansa…", cls: "rest" }
        ]
      : lang === "de"
        ? [
            { text: "Einatmen…", cls: "inhale" },
            { text: "Halten…", cls: "hold" },
            { text: "Ausatmen…", cls: "exhale" },
            { text: "Ruhen…", cls: "rest" }
          ]
        : [
            { text: "Breathe in…", cls: "inhale" },
            { text: "Hold gently…", cls: "hold" },
            { text: "Breathe out…", cls: "exhale" },
            { text: "Rest…", cls: "rest" }
          ];

    let sec = 0;
    function tick() {
      if (sec >= 64) {
        stopBreather();
        if (lbl) lbl.textContent = t3("Well done", "¡Muy bien!", "Sehr gut!");
        return;
      }
      const p = phases[Math.floor(sec / 4) % 4];
      const count = (sec % 4) + 1;
      if (orb) orb.className = `guided-breath-orb ${p.cls}`;
      if (lbl) lbl.textContent = `${p.text} ${count}`;
      sec++;
    }
    tick();
    breathTimer = setInterval(tick, 1000);
  }

  function syncChromeLanguage() {
    document.title = t3(
      "Guide Me Step-by-Step — Personal Cybersecurity Plan",
      "Guíame Paso a Paso — Plan Personal de Ciberseguridad",
      "Schritt-für-Schritt begleiten — Persönlicher Cybersicherheitsplan"
    );
    const map = [
      ["guidedEyebrow", state.track === "advanced"
        ? t3("Calm Guided Mode • Advanced Walkthrough (Level 3)", "Modo Guiado Tranquilo • Recorrido Avanzado (Nivel 3)", "Ruhiger Geführter Modus • Experten-Rundgang (Stufe 3)")
        : state.track === "intermediate"
          ? t3("Calm Guided Mode • Intermediate Walkthrough (Level 2)", "Modo Guiado Tranquilo • Recorrido Intermedio (Nivel 2)", "Ruhiger Geführter Modus • Fortgeschrittenen-Rundgang (Stufe 2)")
          : t3("Calm Guided Mode • One Gentle Step at a Time", "Modo Guiado Tranquilo • Un Paso Suave a la Vez", "Ruhiger Geführter Modus • Ein sanfter Schritt nach dem anderen")],
      ["guidedPageTitle", state.track === "advanced"
        ? t3("Guide Me Through Advanced Security Steps", "Guíame por los Pasos Avanzados de Seguridad", "Begleiten Sie mich durch die Experten-Schritte")
        : state.track === "intermediate"
          ? t3("Guide Me Through Intermediate Security Steps", "Guíame por los Pasos Intermedios de Seguridad", "Begleiten Sie mich durch die Fortgeschrittenen-Schritte")
          : t3("Guide Me Through Securing My Digital Life", "Guíame Paso a Paso para Proteger mi Vida Digital", "Begleiten Sie mich Schritt für Schritt zu mehr Sicherheit")],
      ["guidedPageSub", t3("No rush, no jargon, and no test. Move at your own pace — you can pause, skip, take a breather, or undo any step whenever you want.", "Sin apuros, sin jerga y sin exámenes. Avanza a tu propio ritmo — puedes pausar, saltar, respirar 1 minuto o deshacer cualquier paso.", "Keine Eile, kein Fachchinesisch, keine Prüfung. Gehen Sie in Ihrem Tempo — Sie können jederzeit pausieren, überspringen, durchatmen oder Schritte rückgängig machen.")],
      ["guidedBreatherHeading", t3("Take a gentle 1-minute pause right here", "Toma una pausa tranquila de 1 minuto aquí mismo", "Nehmen Sie sich hier eine ruhige Minute Pause")],
      ["guidedBreatherDesc", t3("Your spot is saved. Follow the soft circle for a few slow breaths — inhale 4 seconds, hold 4, exhale 4, rest 4 — then continue only when you feel ready.", "Tu lugar está guardado. Sigue el círculo suave por unas respiraciones lentas — inhala 4 segundos, sostén 4, exhala 4, descansa 4 — y sigue solo cuando te sientas listo.", "Ihre Stelle ist gespeichert. Folgen Sie dem sanften Kreis für einige ruhige Atemzüge — 4 Sekunden ein, 4 halten, 4 aus, 4 ruhen — und machen Sie erst weiter, wenn Sie bereit sind.")],
      ["guidedBreathCloseBtn", t3("I’m ready to continue", "Ya estoy listo para seguir", "Ich bin bereit weiterzumachen")]
    ];
    map.forEach(([id, txt]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    });
    if (!breathRunning) {
      const lbl = document.getElementById("guidedBreathLabel");
      const btn = document.getElementById("guidedBreathStartBtn");
      if (lbl) lbl.textContent = t3("Ready", "Listo", "Bereit");
      if (btn) btn.textContent = t3("Start Calm Breathing", "Iniciar Respiración Tranquila", "Ruhige Atmung starten");
    }
  }

  function getPmCatalog() {
    return {
      bitwarden: {
        id: "bitwarden",
        name: "Bitwarden",
        pillSub: t3("Free • Open-Source", "Gratis • Código abierto", "Kostenlos • Open Source"),
        badge: t3("Best Value & Open-Source", "Mejor relación valor / gratis", "Bestes Preis-Leistungs-Verhältnis"),
        price: t3("Free forever · Premium ~$20/yr", "Gratis siempre · Premium ~$20/año", "Dauerhaft kostenlos · Premium ~20 $/Jahr"),
        tone: "teal",
        strengths: [
          t3("Generous <strong>free plan</strong> with unlimited passwords across all your phones and computers.", "Generoso <strong>plan gratuito</strong> con contraseñas ilimitadas en todos tus celulares y computadoras.", "Großzügiger <strong>kostenloser Tarif</strong> mit unbegrenzten Passwörtern auf all Ihren Geräten."),
          t3("<strong>100% open-source</strong> and independently audited — even supports self-hosting.", "<strong>100% código abierto</strong> y auditado de forma independiente; incluso permite alojarlo tú mismo.", "<strong>100 % Open Source</strong> und unabhängig geprüft — unterstützt sogar Selbst-Hosting."),
          t3("Built-in <strong>Emergency Access</strong> (Premium) lets a trusted person unlock your vault if needed.", "<strong>Acceso de Emergencia</strong> (Premium) para que una persona de confianza pueda ayudarte si hace falta.", "Eingebauter <strong>Notfallzugriff</strong> (Premium), damit eine Vertrauensperson im Ernstfall helfen kann.")
        ],
        tradeoffs: [
          t3("Clean and dependable design, though slightly more utilitarian than 1Password.", "Interfaz limpia y confiable, aunque un poco más sobria que la de 1Password.", "Aufgeräumtes, zuverlässiges Design, aber etwas schlichter als bei 1Password."),
          t3("Built-in 2FA verification codes and 5 GB encrypted storage require the low-cost Premium plan.", "Los códigos 2FA integrados y 5 GB de archivos cifrados requieren el plan económico Premium.", "Eingebaute 2FA-Codes und 5 GB verschlüsselter Speicher erfordern den günstigen Premium-Tarif.")
        ]
      },
      "1password": {
        id: "1password",
        name: "1Password",
        pillSub: t3("Easiest • Family Favorite", "Más fácil • Ideal en familia", "Am einfachsten • Familien-Favorit"),
        badge: t3("Best Ease of Use & Family Sharing", "Más fácil de usar y compartir", "Beste Bedienbarkeit & Familienfreigabe"),
        price: t3("~$3–$4/mo billed yearly · 14-day trial", "~$3–$4/mes anual · 14 días de prueba", "~3–4 $/Monat jährlich · 14 Tage Test"),
        tone: "blue",
        strengths: [
          t3("<strong>Smoothest everyday experience</strong> — polished apps, effortless autofill, and easiest for non-tech family.", "<strong>La experiencia más fluida y amigable</strong> — apps pulidas, autocompletado suave y muy fácil para la familia.", "<strong>Angenehmste Bedienung im Alltag</strong> — durchdachte Apps, flüssiges Ausfüllen, ideal für Einsteiger."),
          t3("Adds a unique <strong>128-bit Secret Key</strong> on top of your Master Password for extra breach protection.", "Suma una <strong>Clave Secreta (Secret Key)</strong> de 128 bits además de tu Frase Maestra para protección extra.", "Kombiniert Ihr Master-Passwort mit einem einzigartigen <strong>128-Bit-Secret-Key</strong> für zusätzlichen Schutz."),
          t3("Helpful extras like <strong>Travel Mode</strong> (hides sensitive vaults at borders) and a printable <strong>Emergency Kit</strong>.", "Extras útiles como <strong>Modo Viaje</strong> (oculta bóvedas al cruzar fronteras) y <strong>Kit de Emergencia</strong>.", "Praktische Extras wie <strong>Reisemodus</strong> (blendet Tresore an Grenzen aus) und <strong>Notfall-Kit</strong>.")
        ],
        tradeoffs: [
          t3("<strong>Paid subscription only</strong> (no permanent free tier) and closed-source software.", "<strong>Solo por suscripción paga</strong> (sin plan gratuito permanente) y de código cerrado.", "<strong>Nur als bezahltes Abo</strong> (kein dauerhaft kostenloser Tarif) und Closed Source."),
          t3("You <strong>must back up your Emergency Kit</strong> — losing your Secret Key and all devices locks you out.", "Debes <strong>guardar tu Kit de Emergencia</strong>: perder tu Secret Key y todos tus equipos bloquea el acceso.", "Das <strong>Notfall-Kit muss gesichert werden</strong> — ohne Secret Key und angemeldete Geräte ist kein Zugang möglich.")
        ]
      },
      protonpass: {
        id: "protonpass",
        name: "Proton Pass",
        pillSub: t3("Swiss Privacy • Aliases", "Privacidad Suiza • Alias", "Schweizer Datenschutz • Aliase"),
        badge: t3("Best Privacy & Email Aliases", "Mejor privacidad y alias de correo", "Bester Datenschutz & E-Mail-Aliase"),
        price: t3("Solid Free tier · Plus ~$3–$4/mo", "Buen plan gratis · Plus ~$3–$4/mes", "Solider Gratis-Tarif · Plus ~3–4 $/Monat"),
        tone: "purple",
        strengths: [
          t3("<strong>Open-source</strong> apps backed by strict <strong>Swiss privacy laws</strong> and end-to-end encryption.", "Apps de <strong>código abierto</strong> respaldadas por estrictas <strong>leyes suizas de privacidad</strong>.", "<strong>Open-Source</strong>-Apps unter strengem <strong>Schweizer Datenschutzrecht</strong> mit Ende-zu-Ende-Verschlüsselung."),
          t3("Built-in <strong>hide-my-email aliases</strong> keep your real email hidden from spam and data breaches.", "<strong>Alias de correo integrados</strong> para ocultar tu correo real ante spam y filtraciones.", "Eingebaute <strong>E-Mail-Aliase</strong> schützen Ihre echte Adresse vor Spam und Datenlecks."),
          t3("Pairs effortlessly if you already use <strong>Proton Mail</strong>, Drive, or VPN.", "Se integra sin esfuerzo si ya usas <strong>Proton Mail</strong>, Drive o VPN.", "Passt nahtlos, wenn Sie bereits <strong>Proton Mail</strong>, Drive oder VPN nutzen.")
        ],
        tradeoffs: [
          t3("Newer than Bitwarden and 1Password, with fewer niche extras (such as Travel Mode).", "Más reciente que Bitwarden y 1Password, con menos funciones de nicho (como Modo Viaje).", "Jünger als Bitwarden und 1Password, mit weniger Spezialfunktionen (z. B. kein Reisemodus)."),
          t3("Unlimited email aliases and built-in 2FA codes require a paid Plus or Unlimited plan.", "Los alias ilimitados y códigos 2FA integrados requieren un plan pago Plus o Unlimited.", "Unbegrenzte E-Mail-Aliase und eingebaute 2FA-Codes erfordern einen bezahlten Plus- oder Unlimited-Tarif.")
        ]
      }
    };
  }

  function renderPmDetailHtml(pm) {
    return `
      <div class="guided-pm-detail-head">
        <div class="guided-pm-detail-title">
          <strong>${pm.name}</strong>
          <span class="guided-pm-badge ${pm.tone}">${pm.badge}</span>
        </div>
        <span class="guided-pm-price">${pm.price}</span>
      </div>
      <div class="guided-pm-cols">
        <div class="guided-pm-col strengths">
          <div class="guided-pm-col-title"><span aria-hidden="true">&#10003;</span> ${t3("Strengths (What People Love)", "Fortalezas (Lo Mejor)", "Stärken (Was überzeugt)")}</div>
          <ul>${pm.strengths.map(s => `<li>${s}</li>`).join("")}</ul>
        </div>
        <div class="guided-pm-col tradeoffs">
          <div class="guided-pm-col-title"><span aria-hidden="true">&#9878;</span> ${t3("Keep in Mind (Trade-offs)", "A Tener en Cuenta", "Gut zu wissen (Abwägungen)")}</div>
          <ul>${pm.tradeoffs.map(s => `<li>${s}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="guided-pm-foot">${t3(
        "All three are independently audited, zero-knowledge encrypted, and let you export your vault anytime if you ever want to switch.",
        "Los tres están auditados de forma independiente, usan cifrado de conocimiento cero y te permiten exportar tu bóveda cuando quieras.",
        "Alle drei sind unabhängig geprüft, Zero-Knowledge-verschlüsselt und erlauben jederzeit den Export Ihres Tresors."
      )}</div>
    `;
  }

  // ---------- RENDER CURRENT SCREEN ----------

  function render() {
    syncChromeLanguage();
    const stage = document.getElementById("guidedStage");
    if (!stage) return;

    const isAdv = state.track === "advanced";
    const isInter = state.track === "intermediate";
    const steps = isAdv ? getAdvancedSteps() : (isInter ? getIntermediateSteps() : getSteps());
    const rawIdx = isAdv ? state.advStep : (isInter ? state.interStep : state.step);
    const idx = Math.max(0, Math.min(rawIdx, steps.length - 1));
    const cur = steps[idx];
    const doneMap = isAdv ? state.advDone : (isInter ? state.interDone : state.done);

    // Real-estate optimization: show top welcome header ONLY on Basic Screen 1;
    // omit it completely on Basic Steps 2–9 and all Intermediate/Advanced screens
    const showFullHeader = !isInter && !isAdv && idx === 0;
    const topBarEl = document.querySelector(".guided-top-bar");
    if (topBarEl) topBarEl.hidden = !showFullHeader;
    const breatherOpen = Boolean(breatherPanel && !breatherPanel.hidden);

    const dotsHtml = steps.map((s, i) => {
      const cls = i === idx ? "active" : (doneMap[s.id] ? "done" : "");
      return `<button type="button" class="guided-dot ${cls}" data-goto-step="${i}" aria-label="${t3(`Go to step ${i + 1}`, `Ir al paso ${i + 1}`, `Zu Schritt ${i + 1}`)}" ${i === idx ? 'aria-current="step"' : ""}></button>`;
    }).join("");

    const trackBarHtml = isAdv ? `
      <div class="guided-track-bar is-advanced" id="guidedTrackBar">
        <span class="guided-track-pill">${t3("Advanced Track • Level 3", "Nivel Avanzado • Máxima Defensa", "Experte • Stufe 3")}</span>
        <div class="guided-track-actions">
          <button type="button" class="guided-track-switch" id="guidedSwitchToInterBtn">${t3("← Intermediate", "← Intermedio", "← Fortgeschritten")}</button>
          <button type="button" class="guided-track-switch" id="guidedSwitchToBasicBtn">${t3("← Basic", "← Básico", "← Basis")}</button>
        </div>
      </div>
    ` : (isInter ? `
      <div class="guided-track-bar" id="guidedTrackBar">
        <span class="guided-track-pill">${t3("Intermediate Track • Level 2", "Nivel Intermedio • Escudos Extra", "Fortgeschritten • Stufe 2")}</span>
        <button type="button" class="guided-track-switch" id="guidedSwitchToBasicBtn">${t3("← Back to Basic Walkthrough", "← Volver al Recorrido Básico", "← Zurück zum Basis-Rundgang")}</button>
      </div>
    ` : "");

    const routerChoiceHtml = cur.hasRouterChoice ? `
      <div class="guided-choice-block" role="group" aria-label="${t3("Choose your router situation", "Elige tu tipo de router", "Wählen Sie Ihre Router-Situation")}">
        <div class="guided-choice-label">${t3("Which sounds like your situation today?", "¿Cuál se parece a tu situación hoy?", "Was trifft heute auf Sie zu?")}</div>
        <div class="guided-choice-grid">
          <button type="button" class="guided-choice-btn${state.routerPath === "isp" ? " active" : ""}" data-router-path="isp">
            <strong>${t3("Using my internet company’s router", "Uso el router de mi proveedor", "Ich nutze den Router meines Anbieters")}</strong>
            <span>${t3("Tigo, +Móvil, Starlink, Comcast, etc. — lock down what you have now.", "Tigo, +Móvil, Starlink u otro proveedor — asegurar el que ya tienes.", "Tigo, +Móvil, Starlink usw. — sichern Sie das Gerät ab, das Sie haben.")}</span>
          </button>
          <button type="button" class="guided-choice-btn${state.routerPath === "own" ? " active" : ""}" data-router-path="own">
            <strong>${t3("Setting up my own new router", "Voy a conectar mi propio router nuevo", "Ich richte meinen eigenen neuen Router ein")}</strong>
            <span>${t3("Ubiquiti UniFi, Firewalla, or another personal router.", "Ubiquiti UniFi, Firewalla u otro router propio.", "Ubiquiti UniFi, Firewalla oder einen anderen eigenen Router.")}</span>
          </button>
        </div>
      </div>
    ` : "";

    const ipChips = [
      { ip: "192.168.0.1", label: t3("Tigo / Cable (192.168.0.1)", "Tigo / Cable (192.168.0.1)", "Tigo / Kabel (192.168.0.1)") },
      { ip: "192.168.100.1", label: t3("Huawei Fiber (192.168.100.1)", "Fibra Huawei (192.168.100.1)", "Huawei Glasfaser (192.168.100.1)") },
      { ip: "192.168.1.1", label: t3("+Móvil / ZTE / Standard (192.168.1.1)", "+Móvil / ZTE (192.168.1.1)", "+Móvil / ZTE / Standard (192.168.1.1)") },
      { ip: "starlink", label: t3("Starlink (Phone App)", "Starlink (App)", "Starlink (Handy-App)") }
    ];

    const ipPickerHtml = cur.hasIpPicker ? `
      <div class="guided-ip-picker" role="group" aria-label="${t3("Preview typical router addresses", "Elige la dirección típica de tu proveedor", "Typische Router-Adressen anzeigen")}">
        <span class="guided-ip-label">${t3("Tap to preview your provider’s typical address:", "Prueba cómo se ve la dirección de tu proveedor:", "Tippen Sie an, um die typische Adresse Ihres Anbieters zu sehen:")}</span>
        <div class="guided-ip-chips">
          ${ipChips.map(c => `<button type="button" class="guided-ip-chip${state.selectedIp === c.ip ? " active" : ""}" data-ip-val="${c.ip}">${c.label}</button>`).join("")}
        </div>
      </div>
    ` : "";

    const dnsChips = [
      { id: "quad9", label: t3("Quad9 (9.9.9.9 • Nonprofit)", "Quad9 (9.9.9.9 • Sin fines de lucro)", "Quad9 (9.9.9.9 • Gemeinnützig)") },
      { id: "cf-sec", label: t3("Cloudflare Security (1.1.1.2)", "Cloudflare Security (1.1.1.2)", "Cloudflare Security (1.1.1.2)") },
      { id: "cf-family", label: t3("Cloudflare Family (1.1.1.3)", "Cloudflare Familia (1.1.1.3)", "Cloudflare Familie (1.1.1.3)") }
    ];

    const dnsPickerHtml = cur.hasDnsPicker ? `
      <div class="guided-ip-picker" role="group" aria-label="${t3("Preview free malware-blocking DNS addresses", "Elige un DNS gratuito con filtro de seguridad", "Kostenlose Sicherheits-DNS-Adressen anzeigen")}">
        <span class="guided-ip-label">${t3("Tap a free security DNS to preview the exact numbers to type:", "Toca un DNS gratuito para ver los números exactos a escribir:", "Tippen Sie einen kostenlosen Sicherheits-DNS an:")}</span>
        <div class="guided-ip-chips">
          ${dnsChips.map(c => `<button type="button" class="guided-ip-chip${state.selectedDns === c.id ? " active" : ""}" data-dns-val="${c.id}">${c.label}</button>`).join("")}
        </div>
      </div>
    ` : "";

    const pmCatalog = cur.hasPmCompare ? getPmCatalog() : null;
    const activePmId = pmCatalog && pmCatalog[state.selectedPm] ? state.selectedPm : "bitwarden";
    const pmCompareHtml = cur.hasPmCompare ? `
      <details class="guided-action-drawer" id="guidedPmDrawer">
        <summary>
          <span class="guided-action-icon" aria-hidden="true">&#128273;</span>
          <span class="guided-action-text">
            <strong>${t3("Compare Bitwarden, 1Password &amp; Proton Pass", "Comparar Bitwarden, 1Password y Proton Pass", "Bitwarden, 1Password &amp; Proton Pass vergleichen")}</strong>
            <span>${t3("Strengths, trade-offs &amp; pricing — hover or tap any vault", "Fortalezas, detalles y precios — pasa el cursor o toca cualquiera", "Stärken, Hinweise &amp; Preise — drüberfahren oder antippen")}</span>
          </span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-action-body">
          <div class="guided-pm-compare" id="guidedPmCompare" role="region" aria-label="${t3("Compare trusted password managers", "Comparar gestores de contraseñas confiables", "Geprüfte Passwort-Manager vergleichen")}">
            <div class="guided-pm-tabs" role="tablist" aria-label="${t3("Password managers", "Gestores de contraseñas", "Passwort-Manager")}">
              ${PM_IDS.map(id => {
                const pm = pmCatalog[id];
                const isSel = id === activePmId;
                return `
                  <button type="button" class="guided-pm-tab ${pm.tone}${isSel ? " active" : ""}" role="tab" aria-selected="${isSel}" aria-controls="guidedPmDetail" data-pm-tab="${id}">
                    <strong>${pm.name}</strong>
                    <span>${pm.pillSub}</span>
                  </button>
                `;
              }).join("")}
            </div>
            <div class="guided-pm-detail" id="guidedPmDetail" role="tabpanel" aria-live="polite" data-active-pm="${activePmId}">
              ${renderPmDetailHtml(pmCatalog[activePmId])}
            </div>
          </div>
        </div>
      </details>
    ` : "";

    const creditSimCardsHtml = cur.hasCreditSimCards ? `
      <details class="guided-action-drawer" id="guidedCreditSimDrawer">
        <summary>
          <span class="guided-action-icon" aria-hidden="true">&#128274;</span>
          <span class="guided-action-text">
            <strong>${t3("Show me how to lock my credit or number-lock my phone", "Muéstrame cómo congelar mi crédito o bloquear mi número celular", "Zeig mir, wie ich meinen Kredit oder meine Handynummer sperre")}</strong>
            <span>${t3("Official free freeze links, phone numbers &amp; carrier steps", "Enlaces oficiales gratis, teléfonos y pasos por operadora", "Offizielle kostenlose Links, Telefonnummern &amp; Anbieter-Schritte")}</span>
          </span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-action-body">
          <div class="guided-quick-cards" id="guidedCreditSimCards">
            <div class="guided-quick-card credit">
              <h3>${t3("Your Credit File", "Tu Reporte de Crédito", "Ihre Kreditakte")}</h3>
              <div class="guided-quick-sub">${t3("U.S. Credit (Free — pick Security Freeze)", "EE.UU. (gratis — elige Security Freeze)", "USA (kostenlos — Security Freeze wählen)")}</div>
              <ul class="guided-quick-list">
                <li><a href="https://www.equifax.com/personal/credit-report-services/credit-freeze/" target="_blank" rel="noopener noreferrer">Equifax &nearr;</a> <span>1-888-298-0045</span></li>
                <li><a href="https://www.experian.com/freeze/center.html" target="_blank" rel="noopener noreferrer">Experian &nearr;</a> <span>1-888-397-3742</span></li>
                <li><a href="https://www.transunion.com/credit-freeze" target="_blank" rel="noopener noreferrer">TransUnion &nearr;</a> <span>1-800-916-8800</span></li>
              </ul>
              <div class="guided-quick-sub" style="margin-top:10px;">${t3("Panama (Credit Alerts)", "Panamá (Alertas de crédito)", "Panama (Kredit-Warnungen)")}</div>
              <ul class="guided-quick-list">
                <li><a href="https://apcexperian.com" target="_blank" rel="noopener noreferrer">APC Experian &nearr;</a> <span>+507 261-8161</span></li>
              </ul>
            </div>

            <div class="guided-quick-card mobile">
              <h3>${t3("Your Mobile Number", "Tu Número Celular", "Ihre Handynummer")}</h3>
              <div class="guided-quick-sub">${t3("U.S. Carriers (in your carrier app)", "Operadoras en EE.UU. (en tu app)", "US-Anbieter (in der Anbieter-App)")}</div>
              <ul class="guided-quick-list">
                <li><strong>Verizon:</strong> <span>${t3("Turn ON Number Lock", "Activar Number Lock", "Number Lock auf EIN")}</span></li>
                <li><strong>AT&amp;T:</strong> <span>${t3("Turn ON Account Lock / Transfer PIN", "Activar Wireless Account Lock", "Account Lock / Transfer PIN aktivieren")}</span></li>
                <li><strong>T-Mobile:</strong> <span>${t3("Turn ON Block SIM Changes", "Activar Block SIM Changes", "Block SIM Changes aktivieren")}</span></li>
                <li><strong>Boost Mobile:</strong> <a href="boost_mobile_number_lock_guide.html">${t3("Step-by-step Boost guide &rarr;", "Guía paso a paso Boost &rarr;", "Boost-Schritt-für-Schritt-Guide &rarr;")}</a></li>
              </ul>
              <div class="guided-quick-sub" style="margin-top:10px;">${t3("Panama (app chat or branch with ID)", "Panamá (chat, app o sucursal con cédula)", "Panama (App-Chat oder Filiale mit Ausweis)")}</div>
              <ul class="guided-quick-list">
                <li><strong>Tigo / +Móvil:</strong> <span>${t3("Ask for Account Security PIN / SIM-change lock", "Pedir PIN de seguridad / bloqueo de cambio de SIM", "Nach Konto-Sicherheits-PIN / SIM-Wechselsperre fragen")}</span></li>
              </ul>
            </div>
          </div>
          <p class="guided-quick-more">${t3(
            "Want deeper details later? You can always check <a href='identity-defense.html'>Guide 5: Credit Freeze &amp; SIM Defense</a> anytime.",
            "¿Quieres más detalles después? Siempre puedes abrir <a href='identity-defense.html'>Guía 5: Bloqueo de Crédito y SIM</a> cuando quieras.",
            "Möchten Sie später mehr Details? Öffnen Sie jederzeit <a href='identity-defense.html'>Leitfaden 5: Kreditsperre &amp; SIM-Schutz</a>."
          )}</p>
        </div>
      </details>
    ` : "";

    const interCheckupDrawerHtml = cur.hasInterCheckupDrawer ? `
      <details class="guided-action-drawer" id="guidedInterCheckupDrawer">
        <summary>
          <span class="guided-action-icon" aria-hidden="true">&#128269;</span>
          <span class="guided-action-text">
            <strong>${t3("Open my free, safe checkup links (read-only)", "Abrir mis enlaces seguros y gratuitos de chequeo", "Kostenlose, sichere Check-Links öffnen")}</strong>
            <span>${t3("Have I Been Pwned, GRC ShieldsUP!, Fing &amp; Malwarebytes Free", "Have I Been Pwned, GRC ShieldsUP!, Fing y Malwarebytes Gratis", "Have I Been Pwned, GRC ShieldsUP!, Fing &amp; Malwarebytes Free")}</span>
          </span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-action-body">
          <div class="guided-quick-cards" id="guidedInterCheckupCards">
            <div class="guided-quick-card credit">
              <h3>${t3("Home Network &amp; Ports", "Red de Casa y Puertos", "Heimnetz &amp; Ports")}</h3>
              <div class="guided-quick-sub">${t3("Free, read-only checks", "Chequeos gratis de solo lectura", "Kostenlose Lese-Checks")}</div>
              <ul class="guided-quick-list">
                <li><a href="https://www.grc.com/shieldsup" target="_blank" rel="noopener noreferrer">GRC ShieldsUP! &nearr;</a> <span>${t3("Choose All Service Ports", "Elige All Service Ports", "All Service Ports wählen")}</span></li>
                <li><strong>${t3("Connected Devices:", "Equipos Conectados:", "Verbundene Geräte:")}</strong> <span>${t3("Router app or Fing app", "App del router o app Fing", "Router-App oder Fing-App")}</span></li>
              </ul>
            </div>
            <div class="guided-quick-card mobile">
              <h3>${t3("Email &amp; Device Check", "Correo y Computadora", "E-Mail &amp; Gerät")}</h3>
              <div class="guided-quick-sub">${t3("Trusted free tools", "Herramientas gratis confiables", "Geprüfte kostenlose Tools")}</div>
              <ul class="guided-quick-list">
                <li><a href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer">Have I Been Pwned &nearr;</a> <span>${t3("Check old email leaks", "Revisar filtraciones", "Alte E-Mail-Lecks prüfen")}</span></li>
                <li><a href="https://www.virustotal.com" target="_blank" rel="noopener noreferrer">VirusTotal &nearr;</a> <span>${t3("Check suspicious links", "Revisar enlaces raros", "Verdächtige Links prüfen")}</span></li>
              </ul>
            </div>
          </div>
          <p class="guided-quick-more">${t3(
            "Want the full worksheet with Malwarebytes tips? Open <a href='scans.html'>Guide 4: Security Scans</a> anytime.",
            "¿Quieres la hoja completa con consejos de Malwarebytes? Abre <a href='scans.html'>Guía 4: Escaneos de Seguridad</a> cuando quieras.",
            "Möchten Sie das komplette Arbeitsblatt mit Malwarebytes-Tipps? Öffnen Sie <a href='scans.html'>Leitfaden 4: Sicherheits-Scans</a>."
          )}</p>
        </div>
      </details>
    ` : "";

    const interBrowserDnsDrawerHtml = cur.hasInterBrowserDnsDrawer ? `
      <details class="guided-action-drawer" id="guidedInterBrowserDnsDrawer">
        <summary>
          <span class="guided-action-icon" aria-hidden="true">&#127760;</span>
          <span class="guided-action-text">
            <strong>${t3("Turn ON Browser Secure DNS (DNS-over-HTTPS) &amp; HTTPS-Only Mode (30 seconds)", "Activa DNS Seguro (DNS-over-HTTPS) y Solo HTTPS en tu navegador (30 segundos)", "Sicheres Browser-DNS (DNS-over-HTTPS) &amp; Nur-HTTPS einschalten (30 Sek.)")}</strong>
            <span>${t3("Works even on locked ISP routers &amp; travel Wi-Fi — plus the “Connection is not private” rule", "Funciona incluso en routers bloqueados o Wi-Fi de hoteles — más la regla de “Conexión no privada”", "Schützt auch bei gesperrten Routern &amp; Hotel-WLAN — plus die „Verbindung nicht privat“-Regel")}</span>
          </span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-action-body">
          <div class="guided-quick-cards" id="guidedInterBrowserDnsCards">
            <div class="guided-quick-card mobile">
              <h3>${t3("Browser Secure DNS + HTTPS-Only", "DNS Seguro + Solo HTTPS en tu Navegador", "Browser-DNS + Nur-HTTPS-Modus")}</h3>
              <div class="guided-quick-sub">${t3("Hover a browser for exact steps, or click to copy its address-bar shortcut", "Pasa el cursor por tu navegador o toca un botón para copiar el acceso directo", "Über einen Browser fahren oder zum Kopieren anklicken")}</div>
              <ul class="guided-quick-list">
                <li>
                  <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Chrome<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>${t3("Google Chrome — Exact Steps", "Google Chrome — Pasos Exactos", "Google Chrome — Genaue Schritte")}</strong><ul><li>${t3("Paste <code>chrome://settings/security</code> into Chrome’s top address bar (or ⋮ Menu → Settings → Privacy and security → Security).", "Pega <code>chrome://settings/security</code> en la barra superior de Chrome (o ⋮ Menú → Configuración → Privacidad y seguridad → Seguridad).", "<code>chrome://settings/security</code> oben einfügen (oder ⋮ Menü → Einstellungen → Datenschutz & Sicherheit → Sicherheit).")}</li><li>${t3("Turn ON <strong>Use secure DNS</strong> → choose <strong>Quad9</strong> or <strong>Cloudflare</strong>.", "Enciende <strong>Usar DNS seguro</strong> → elige <strong>Quad9</strong> o <strong>Cloudflare</strong>.", "<strong>Sicheres DNS verwenden</strong> EIN → <strong>Quad9</strong> oder <strong>Cloudflare</strong>.")}</li><li>${t3("Turn ON <strong>Always use secure connections</strong>.", "Enciende <strong>Usar siempre conexiones seguras</strong>.", "<strong>Immer sichere Verbindungen verwenden</strong> EIN.")}</li></ul></span></span>
                  <button type="button" class="dns-shortcut-chip compact" data-copy-shortcut="chrome://settings/security"><code>chrome://settings/security</code> &#128203;</button>
                </li>
                <li>
                  <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Edge<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>${t3("Microsoft Edge — Exact Steps", "Microsoft Edge — Pasos Exactos", "Microsoft Edge — Genaue Schritte")}</strong><ul><li>${t3("Paste <code>edge://settings/privacy/security</code> into Edge’s top address bar (or … Menu → Settings → Privacy, search, and services → Security).", "Pega <code>edge://settings/privacy/security</code> arriba en Edge (o … Menú → Configuración → Privacidad, búsqueda y servicios → Seguridad).", "<code>edge://settings/privacy/security</code> oben einfügen (oder … Menü → Einstellungen → Datenschutz & Dienste → Sicherheit).")}</li><li>${t3("Turn ON <strong>Use secure DNS</strong> → <em>Choose a service provider</em> → <strong>Quad9</strong> or <strong>Cloudflare</strong>.", "Enciende <strong>Usar DNS seguro</strong> → <em>Elegir proveedor</em> → <strong>Quad9</strong> o <strong>Cloudflare</strong>.", "<strong>Sicheres DNS verwenden</strong> EIN → <em>Anbieter wählen</em> → <strong>Quad9</strong> oder <strong>Cloudflare</strong>.")}</li><li>${t3("Turn ON <strong>Automatic HTTPS</strong>.", "Enciende <strong>HTTPS automático</strong>.", "<strong>Automatisches HTTPS</strong> EIN.")}</li></ul></span></span>
                  <button type="button" class="dns-shortcut-chip compact" data-copy-shortcut="edge://settings/privacy/security"><code>edge://settings/privacy/security</code> &#128203;</button>
                </li>
                <li>
                  <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Brave<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>${t3("Brave — Exact Steps", "Brave — Pasos Exactos", "Brave — Genaue Schritte")}</strong><ul><li>${t3("Paste <code>brave://settings/security</code> into Brave’s top bar and turn ON <strong>Use secure DNS</strong> (<strong>Quad9</strong> or <strong>Cloudflare</strong>).", "Pega <code>brave://settings/security</code> arriba en Brave y enciende <strong>Usar DNS seguro</strong> (<strong>Quad9</strong> o <strong>Cloudflare</strong>).", "<code>brave://settings/security</code> oben einfügen und <strong>Sicheres DNS</strong> EIN (<strong>Quad9</strong> oder <strong>Cloudflare</strong>).")}</li><li>${t3("Then open <code>brave://settings/shields</code> → set <strong>Upgrade connections to HTTPS</strong> to <strong>Strict</strong>.", "Luego abre <code>brave://settings/shields</code> → pon <strong>Actualizar conexiones a HTTPS</strong> en <strong>Estricto</strong>.", "Dann <code>brave://settings/shields</code> öffnen → <strong>HTTPS-Upgrade</strong> auf <strong>Streng</strong>.")}</li></ul></span></span>
                  <button type="button" class="dns-shortcut-chip compact" data-copy-shortcut="brave://settings/security"><code>brave://settings/security</code> &#128203;</button>
                </li>
                <li>
                  <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Firefox<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>${t3("Mozilla Firefox — Exact Steps", "Mozilla Firefox — Pasos Exactos", "Mozilla Firefox — Genaue Schritte")}</strong><ul><li>${t3("Paste <code>about:preferences#privacy</code> into Firefox’s top bar (or ☰ Menu → Settings → Privacy & Security) and scroll near the bottom.", "Pega <code>about:preferences#privacy</code> arriba en Firefox (o ☰ Menú → Ajustes → Privacidad y seguridad) y baja casi al final.", "<code>about:preferences#privacy</code> oben einfügen (oder ☰ Menü → Einstellungen → Datenschutz & Sicherheit) und nach unten scrollen.")}</li><li>${t3("Under <strong>DNS over HTTPS</strong>, pick <strong>Increased Protection</strong> (or Max) → <strong>Cloudflare</strong> or <strong>Quad9</strong>.", "En <strong>DNS sobre HTTPS</strong>, elige <strong>Protección aumentada</strong> (o Máxima) → <strong>Cloudflare</strong> o <strong>Quad9</strong>.", "Bei <strong>DNS über HTTPS</strong> <strong>Erhöhter Schutz</strong> → <strong>Cloudflare</strong> oder <strong>Quad9</strong>.")}</li><li>${t3("Under <strong>HTTPS-Only Mode</strong>, choose <strong>Enable in all windows</strong>.", "En <strong>Modo solo HTTPS</strong>, activa <strong>en todas las ventanas</strong>.", "Bei <strong>Nur-HTTPS-Modus</strong> <strong>In allen Fenstern aktivieren</strong>.")}</li></ul></span></span>
                  <button type="button" class="dns-shortcut-chip compact" data-copy-shortcut="about:preferences#privacy"><code>about:preferences#privacy</code> &#128203;</button>
                </li>
              </ul>
            </div>

            <div class="guided-quick-card warn">
              <h3>${t3("Serious Warning: “Your connection is not private”", "Alerta Seria: “La conexión no es privada”", "Ernste Warnung: „Ihre Verbindung ist nicht privat“")}</h3>
              <div class="guided-quick-sub">${t3("Never ignore this red screen on a real website", "Nunca ignores esta pantalla roja en un sitio real", "Diese rote Warnung auf echten Websites nie ignorieren")}</div>
              <ul class="guided-quick-list">
                <li><strong>${t3("STOP immediately:", "DETENTE al instante:", "SOFORT STOPPEN:")}</strong> <span>${t3("If your bank, email, or any public website shows “Your connection is not private” or a certificate error, close the tab — NEVER click Advanced → Proceed.", "Si tu banco, correo o cualquier página real muestra “La conexión no es privada” o error de certificado, cierra la pestaña — NUNCA toques Avanzado → Continuar.", "Zeigt Bank, E-Mail oder eine echte Website „Ihre Verbindung ist nicht privat“ oder einen Zertifikatsfehler, Tab sofort schließen — NIEMALS Erweitert → Weiter klicken.")}</span></li>
                <li><strong>${t3("What it can mean:", "Qué puede significar:", "Was es bedeuten kann:")}</strong> <span>${t3("A hijacked router, hostile hotel/café Wi-Fi, or spoofed website may be trying to intercept your login. Switch to cellular (5G/LTE) or a trusted network first.", "Un router comprometido, un Wi-Fi público hostil o un sitio falso podría estar interceptando tu sesión. Cambia a datos móviles (5G/LTE) o a una red confiable.", "Ein kompromittierter Router, unsicheres öffentliches WLAN oder eine gefälschte Seite könnte versuchen, Ihre Anmeldung abzufangen. Wechseln Sie auf Mobilfunk (5G/LTE).")}</span></li>
                <li><strong>${t3("Only exception:", "Única excepción:", "Einzige Ausnahme:")}</strong> <span>${t3("Typing your own home router’s private 192.168.x.x address while on your home Wi-Fi.", "Entrar a la dirección privada 192.168.x.x de tu propio router desde el Wi-Fi de tu casa.", "Die private 192.168.x.x-Adresse Ihres eigenen Routers im Heim-WLAN.")}</span></li>
              </ul>
            </div>
          </div>
        </div>
      </details>
    ` : "";

    const adminPwdHtml = cur.adminPwdTitle ? `
      <details class="guided-explainer" id="guidedAdminPwdDrawer">
        <summary>
          <span class="guided-explainer-q">?</span>
          <span>${cur.adminPwdTitle}</span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-explainer-body">${cur.adminPwdBody}</div>
      </details>
    ` : "";

    const whatIsHtml = cur.whatIsTitle ? `
      <details class="guided-explainer" id="guidedExplainer">
        <summary>
          <span class="guided-explainer-q">?</span>
          <span>${cur.whatIsTitle}</span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-explainer-body">${cur.whatIsBody}</div>
      </details>
    ` : "";

    const undoHtml = cur.undoText ? `
      <details class="guided-undo" id="guidedUndoDrawer">
        <summary>
          <span>${t3("&#128737; Made a mistake or want to undo? How to roll back this step", "&#128737; ¿Cometiste un error o te arrepentiste? Cómo deshacer este paso", "&#128737; Fehler gemacht oder rückgängig machen? So geht es zurück")}</span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-undo-body">${cur.undoText}</div>
      </details>
    ` : "";

    const hasInterProgress = state.interStep > 0 || Object.keys(state.interDone).length > 0;
    const hasAdvProgress = state.advStep > 0 || Object.keys(state.advDone).length > 0;

    const advKeepassDrawerHtml = cur.hasAdvKeepassDrawer ? `
      <details class="guided-action-drawer" id="guidedAdvKeepassDrawer">
        <summary>
          <span class="guided-action-icon" aria-hidden="true">&#128451;</span>
          <span class="guided-action-text">
            <strong>${t3("Compare Cloud Vault vs. 100% Offline KeePassXC (plus mobile apps)", "Comparar Bóveda en la Nube vs. KeePassXC 100% Local (y apps móviles)", "Cloud-Tresor vs. 100 % Offline-KeePassXC vergleichen (inkl. Handy-Apps)")}</strong>
            <span>${t3("When offline makes sense, plus KeePassium (iPhone) &amp; KeePassDX (Android)", "Cuándo conviene offline, más KeePassium (iPhone) y KeePassDX (Android)", "Wann Offline sinnvoll ist + KeePassium (iPhone) &amp; KeePassDX (Android)")}</span>
          </span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-action-body">
          <div class="guided-quick-cards" id="guidedAdvKeepassCards">
            <div class="guided-quick-card credit">
              <h3>${t3("KeePassXC (100% Offline)", "KeePassXC (100% Local)", "KeePassXC (100 % Offline)")}</h3>
              <div class="guided-quick-sub">${t3("Maximum sovereignty", "Máximo control propio", "Maximale Kontrolle")}</div>
              <ul class="guided-quick-list">
                <li><strong>${t3("Desktop:", "Computadora:", "Computer:")}</strong> <span><a href="https://keepassxc.org" target="_blank" rel="noopener noreferrer">KeePassXC.org &nearr;</a></span></li>
                <li><strong>iPhone / Mac:</strong> <span>KeePassium / Strongbox</span></li>
                <li><strong>Android:</strong> <span>KeePassDX</span></li>
                <li><strong>${t3("Backup duty:", "Respaldos:", "Backup-Pflicht:")}</strong> <span>${t3("You copy .kdbx to 2+ drives", "Copias .kdbx en 2+ discos", "Sie sichern .kdbx selbst")}</span></li>
              </ul>
            </div>
            <div class="guided-quick-card mobile">
              <h3>${t3("Best Hybrid Approach", "Mejor Enfoque Híbrido", "Bester Hybrid-Ansatz")}</h3>
              <div class="guided-quick-sub">${t3("Easy daily + offline safety net", "Fácil a diario + red offline", "Bequem im Alltag + Offline-Netz")}</div>
              <ul class="guided-quick-list">
                <li><strong>${t3("Daily autofill:", "Uso diario:", "Alltag:")}</strong> <span>Bitwarden / 1Password / Proton Pass</span></li>
                <li><strong>${t3("Offline backup:", "Respaldo local:", "Offline-Kopie:")}</strong> <span>${t3("Export into recovery.kdbx 2×/yr", "Exportar a recovery.kdbx 2×/año", "2×/Jahr nach recovery.kdbx")}</span></li>
                <li><strong>${t3("External drive:", "Disco externo:", "Externe Platte:")}</strong> <span>${t3("Keep standalone copy safe", "Guardar copia independiente", "Eigenständige Kopie lagern")}</span></li>
              </ul>
            </div>
          </div>
        </div>
      </details>
    ` : "";

    const intermediateDrawerHtml = (!isInter && !isAdv && cur.isFinal) ? `
      <details class="guided-inter-drawer" id="guidedIntermediateDrawer">
        <summary>
          <span class="guided-inter-drawer-icon" aria-hidden="true">&#10024;</span>
          <span class="guided-inter-drawer-label">${t3(
            "Feel ready to perform some additional security steps?",
            "¿Te sientes listo para realizar algunos pasos adicionales de seguridad?",
            "Fühlen Sie sich bereit für ein paar zusätzliche Sicherheits-Schritte?"
          )}</span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-inter-drawer-body">
          <div class="guided-inter-invite" id="guidedIntermediateInvite">
            <div class="guided-inter-invite-eyebrow">${t3("Optional Next Level • Intermediate Walkthrough", "Siguiente Nivel Opcional • Recorrido Intermedio", "Optionaler nächster Schritt • Fortgeschritten")}</div>
            <p class="guided-inter-invite-desc">${t3(
              "Zero rush — only if you feel up to it today (or come back next week). Our calm 8-screen <strong>Intermediate Walkthrough</strong> walks you through Guest/IoT Wi-Fi, malware-blocking DNS, email &amp; app cleanup, offline backups, home checkups, and outage readiness.",
              "Sin ningún apuro — solo si te sientes con ánimo hoy (o vuelve la próxima semana). Nuestro tranquilo <strong>Recorrido Intermedio</strong> de 8 pantallas te guía por Wi-Fi para invitados/IoT, DNS seguro, limpieza de correo y apps, respaldo físico, chequeo de tu red y preparación sin internet.",
              "Ganz ohne Druck — nur, wenn Sie heute Lust dazu haben (oder kommen Sie nächste Woche wieder). Unser ruhiger 8-Schritte-<strong>Fortgeschrittenen-Rundgang</strong> führt durch Gäste-/IoT-WLAN, sicheres DNS, E-Mail- &amp; App-Aufräumen, Offline-Backup, Heimnetz-Check und Ausfall-Vorsorge."
            )}</p>
            <button type="button" class="guided-inter-cta-btn" id="guidedStartIntermediateBtn">${hasInterProgress
              ? t3("Continue Intermediate Walkthrough →", "Continuar Recorrido Intermedio →", "Fortgeschrittenen-Rundgang fortsetzen →")
              : t3("Start Intermediate Walkthrough →", "Comenzar Recorrido Intermedio →", "Fortgeschrittenen-Rundgang starten →")}</button>
          </div>
        </div>
      </details>
    ` : "";

    const advancedDrawerHtml = (isInter && cur.isFinal) ? `
      <details class="guided-inter-drawer is-advanced" id="guidedAdvancedDrawer">
        <summary>
          <span class="guided-inter-drawer-icon" aria-hidden="true">&#128737;</span>
          <span class="guided-inter-drawer-label">${t3(
            "Feel ready to perform some advanced security steps?",
            "¿Te sientes listo para realizar algunos pasos avanzados de seguridad?",
            "Fühlen Sie sich bereit für ein paar fortgeschrittene Experten-Schritte?"
          )}</span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-inter-drawer-body">
          <div class="guided-inter-invite is-advanced" id="guidedAdvancedInvite">
            <div class="guided-inter-invite-eyebrow">${t3("Optional Next Level • Advanced Walkthrough", "Siguiente Nivel Opcional • Recorrido Avanzado", "Optionaler nächster Schritt • Experte")}</div>
            <p class="guided-inter-invite-desc">${t3(
              "Strictly optional — only if you want maximum-strength hardening. Our calm 6-screen <strong>Advanced Walkthrough</strong> covers a dedicated Firewalla firewall, MAC address allow-listing, physical hardware security keys (YubiKey), a 100% offline KeePassXC vault, and offline label-printer OPSEC.",
              "Estrictamente opcional — solo si buscas blindaje al máximo nivel. Nuestro tranquilo <strong>Recorrido Avanzado</strong> de 6 pantallas cubre un firewall dedicado Firewalla, Lista Blanca MAC, llaves físicas de seguridad (YubiKey), bóveda 100% offline KeePassXC y OPSEC de etiquetas físicas.",
              "Völlig optional — nur, wenn Sie maximalen Schutz wünschen. Unser ruhiger 6-Schritte-<strong>Experten-Rundgang</strong> behandelt eine dedizierte Firewalla-Firewall, MAC-Allow-Listing, physische YubiKeys, den 100 % lokalen KeePassXC-Tresor und Etikettendrucker-OPSEC."
            )}</p>
            <button type="button" class="guided-inter-cta-btn is-advanced" id="guidedStartAdvancedBtn">${hasAdvProgress
              ? t3("Continue Advanced Walkthrough →", "Continuar Recorrido Avanzado →", "Experten-Rundgang fortsetzen →")
              : t3("Start Advanced Walkthrough →", "Comenzar Recorrido Avanzado →", "Experten-Rundgang starten →")}</button>
          </div>
        </div>
      </details>
    ` : "";

    const footerHtml = cur.isFinal
      ? `
        <div class="guided-final-summary">
          ${isAdv ? "" : (isInter ? advancedDrawerHtml : intermediateDrawerHtml)}
          <div class="guided-final-actions">
            <a class="guided-next-btn" href="overview.html">${t3("Go to Plan Overview →", "Ir al Resumen del Plan →", "Zur Plan-Übersicht →")}</a>
            <button type="button" class="guided-back-btn" id="guidedRestartBtn">${isAdv
              ? t3("↺ Review Advanced from Step 1", "↺ Repasar Avanzado desde el Paso 1", "↺ Experte ab Schritt 1 ansehen")
              : isInter
                ? t3("↺ Review Intermediate from Step 1", "↺ Repasar Intermedio desde el Paso 1", "↺ Fortgeschritten ab Schritt 1 ansehen")
                : t3("↺ Review Again from Step 1", "↺ Empezar de Nuevo desde el Paso 1", "↺ Ab Schritt 1 erneut ansehen")}</button>
            ${isAdv ? `<button type="button" class="guided-back-btn" id="guidedReturnInterBtn">${t3("← Back to Intermediate", "← Volver a Intermedio", "← Zurück zu Fortgeschritten")}</button>` : ""}
            ${(isInter || isAdv) ? `<button type="button" class="guided-back-btn" id="guidedReturnBasicBtn">${t3("← Back to Basic Walkthrough", "← Volver al Recorrido Básico", "← Zurück zum Basis-Rundgang")}</button>` : ""}
          </div>
        </div>
      `
      : `
        <div class="guided-nav-row">
          <div class="guided-nav-left">
            <button type="button" class="guided-back-btn" id="guidedBackBtn" ${idx === 0 ? "hidden" : ""}>${t3("← Back", "← Paso anterior", "← Zurück")}</button>
            <button type="button" class="guided-skip-btn" id="guidedSkipBtn">${t3("Skip for now", "Saltar por ahora", "Vorerst überspringen")}</button>
          </div>
          <button type="button" class="guided-next-btn" id="guidedNextBtn">${cur.ctaLabel}</button>
        </div>
      `;

    stage.innerHTML = `
      <article class="guided-card${isAdv ? " is-advanced" : (isInter ? " is-intermediate" : "")}">
        ${trackBarHtml}
        <div class="guided-card-top">
          <span class="guided-phase-pill">${cur.phase}</span>
          <div class="guided-card-top-right">
            <button type="button" class="calm-inline-pill guided-breather-pill" id="guidedBreatherToggle" aria-expanded="${breatherOpen ? "true" : "false"}" aria-controls="guidedBreatherPanel">${t3("&#127807; Need a 1-Minute Breather?", "&#127807; ¿1 minuto para respirar?", "&#127807; 1 Minute Atempause?")}</button>
            <span class="guided-step-count">${t3(`Step ${idx + 1} of ${steps.length}`, `Paso ${idx + 1} de ${steps.length}`, `Schritt ${idx + 1} von ${steps.length}`)}</span>
          </div>
        </div>

        <div class="guided-dots-row" aria-label="${t3("Step progress", "Progreso de pasos", "Schritt-Fortschritt")}">${dotsHtml}</div>

        <h2 class="guided-card-title">${cur.title}</h2>
        <div class="guided-card-body">${cur.body}</div>
        ${cur.warnNote ? `<div class="guided-warn-box" id="guidedWarnBox" role="note">${cur.warnNote}</div>` : ""}

        ${ipPickerHtml}
        ${dnsPickerHtml}

        <div class="guided-art-frame">${cur.svg}</div>

        ${routerChoiceHtml}
        ${pmCompareHtml}
        ${creditSimCardsHtml}
        ${interCheckupDrawerHtml}
        ${interBrowserDnsDrawerHtml}
        ${advKeepassDrawerHtml}
        ${adminPwdHtml}
        ${whatIsHtml}
        ${undoHtml}
        ${footerHtml}

        <p class="guided-reassurance">${t3(
          "Your spot saves automatically in your own browser — if you close this tab, you can pick up right here tomorrow.",
          "Tu avance se guarda automáticamente solo en tu navegador — si cierras esta ventana, mañana continuarás exactamente aquí.",
          "Ihre Stelle wird automatisch nur in Ihrem Browser gespeichert — wenn Sie diesen Tab schließen, machen Sie morgen genau hier weiter."
        )}</p>
      </article>
    `;

    // Bind interactive controls
    stage.querySelector("#guidedBreatherToggle")?.addEventListener("click", () => {
      if (!breatherPanel) return;
      const isHidden = breatherPanel.hidden;
      breatherPanel.hidden = !isHidden;
      const btn = document.getElementById("guidedBreatherToggle");
      btn?.setAttribute("aria-expanded", String(isHidden));
      if (!isHidden) stopBreather();
      else breatherPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    stage.querySelectorAll("[data-goto-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (isAdv) state.advStep = Number(btn.dataset.gotoStep);
        else if (isInter) state.interStep = Number(btn.dataset.gotoStep);
        else state.step = Number(btn.dataset.gotoStep);
        saveState(state);
        render();
      });
    });

    stage.querySelectorAll("[data-router-path]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.routerPath = btn.dataset.routerPath === "own" ? "own" : "isp";
        saveState(state);
        render();
      });
    });

    stage.querySelectorAll("[data-ip-val]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedIp = btn.dataset.ipVal;
        saveState(state);
        render();
      });
    });

    stage.querySelectorAll("[data-dns-val]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedDns = btn.dataset.dnsVal;
        saveState(state);
        render();
      });
    });

    stage.querySelector("#guidedGotchasBtn")?.addEventListener("click", () => {
      const btn = stage.querySelector("#guidedGotchasBtn");
      const box = stage.querySelector("#guidedGotchasBox");
      if (!btn || !box) return;
      const willOpen = box.hidden;
      box.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
      btn.classList.toggle("open", willOpen);
    });

    stage.querySelector("#guidedOpenBrowserDnsBtn")?.addEventListener("click", () => {
      const d = stage.querySelector("#guidedInterBrowserDnsDrawer");
      if (d) {
        d.open = true;
        d.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    stage.querySelector("#guidedStartIntermediateBtn")?.addEventListener("click", () => {
      state.track = "intermediate";
      if (state.interStep >= TOTAL_INTER_STEPS - 1) state.interStep = 0;
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    stage.querySelector("#guidedStartAdvancedBtn")?.addEventListener("click", () => {
      state.track = "advanced";
      if (state.advStep >= TOTAL_ADV_STEPS - 1) state.advStep = 0;
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const switchToInter = () => {
      state.track = "intermediate";
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    stage.querySelector("#guidedSwitchToInterBtn")?.addEventListener("click", switchToInter);
    stage.querySelector("#guidedReturnInterBtn")?.addEventListener("click", switchToInter);

    const switchToBasic = () => {
      state.track = "basic";
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    stage.querySelector("#guidedSwitchToBasicBtn")?.addEventListener("click", switchToBasic);
    stage.querySelector("#guidedReturnBasicBtn")?.addEventListener("click", switchToBasic);

    if (cur.hasPmCompare && pmCatalog) {
      const pmDrawer = stage.querySelector("#guidedPmDrawer");
      const pmDetail = stage.querySelector("#guidedPmDetail");
      const pmTabs = Array.from(stage.querySelectorAll("[data-pm-tab]"));
      const pmInlineBtns = Array.from(stage.querySelectorAll("[data-pm-pick]"));

      function showPm(id, pin) {
        if (!pmCatalog[id] || !pmDetail) return;
        if (pin) {
          state.selectedPm = id;
          saveState(state);
        }
        pmDetail.dataset.activePm = id;
        pmDetail.innerHTML = renderPmDetailHtml(pmCatalog[id]);
        pmTabs.forEach(t => {
          const isMatch = t.dataset.pmTab === id;
          t.classList.toggle("active", isMatch);
          t.setAttribute("aria-selected", String(isMatch));
        });
        pmInlineBtns.forEach(b => {
          b.classList.toggle("active", b.dataset.pmPick === id);
        });
      }

      // Highlight initial pinned inline button
      pmInlineBtns.forEach(b => b.classList.toggle("active", b.dataset.pmPick === activePmId));

      pmTabs.forEach(tab => {
        const id = tab.dataset.pmTab;
        tab.addEventListener("mouseenter", () => showPm(id, false));
        tab.addEventListener("focus", () => showPm(id, false));
        tab.addEventListener("click", () => showPm(id, true));
      });

      const tabList = stage.querySelector(".guided-pm-tabs");
      tabList?.addEventListener("mouseleave", () => {
        showPm(state.selectedPm, false);
      });

      pmInlineBtns.forEach(btn => {
        const id = btn.dataset.pmPick;
        btn.addEventListener("mouseenter", () => {
          if (pmDrawer && pmDrawer.open) showPm(id, false);
        });
        btn.addEventListener("mouseleave", () => {
          if (pmDrawer && pmDrawer.open) showPm(state.selectedPm, false);
        });
        btn.addEventListener("click", () => {
          if (pmDrawer) pmDrawer.open = true;
          showPm(id, true);
          pmDrawer?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });
    }

    stage.querySelector("#guidedBackBtn")?.addEventListener("click", () => {
      if (isAdv) {
        if (state.advStep > 0) state.advStep--;
      } else if (isInter) {
        if (state.interStep > 0) state.interStep--;
      } else {
        if (state.step > 0) state.step--;
      }
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    stage.querySelector("#guidedSkipBtn")?.addEventListener("click", () => {
      if (isAdv) {
        if (state.advStep < steps.length - 1) state.advStep++;
      } else if (isInter) {
        if (state.interStep < steps.length - 1) state.interStep++;
      } else {
        if (state.step < steps.length - 1) state.step++;
      }
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    stage.querySelector("#guidedNextBtn")?.addEventListener("click", () => {
      doneMap[cur.id] = true;
      if (isAdv) {
        if (state.advStep < steps.length - 1) state.advStep++;
      } else if (isInter) {
        if (state.interStep < steps.length - 1) state.interStep++;
      } else {
        if (state.step < steps.length - 1) state.step++;
      }
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    stage.querySelector("#guidedRestartBtn")?.addEventListener("click", () => {
      if (isAdv) state.advStep = 0;
      else if (isInter) state.interStep = 0;
      else state.step = 0;
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    if (window.CyberSite && typeof window.CyberSite.initTooltips === "function") {
      window.CyberSite.initTooltips();
    }
  }

  // Bind inline breather panel controls
  const breatherPanel = document.getElementById("guidedBreatherPanel");
  const startBtn = document.getElementById("guidedBreathStartBtn");
  const closeBtn = document.getElementById("guidedBreathCloseBtn");

  startBtn?.addEventListener("click", () => {
    if (breathRunning) stopBreather();
    else startBreather();
  });

  closeBtn?.addEventListener("click", () => {
    stopBreather();
    if (breatherPanel) breatherPanel.hidden = true;
    document.getElementById("guidedBreatherToggle")?.setAttribute("aria-expanded", "false");
  });

  window.addEventListener("cyber:langchange", () => render());
  render();
})();
