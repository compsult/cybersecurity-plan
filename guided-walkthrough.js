// Calm, anxiety-friendly 8-screen visual guided walkthrough (English & Panamanian Spanish)
// Saves spot privately in localStorage, includes friendly bilingual SVGs, "What is this?" explainers,
// inline 4-4-4-4 calm breather, and per-screen Rollback / Undo safety nets.
(function () {
  const STATE_KEY = "cyber_guided_walkthrough_v1";
  const TOTAL_STEPS = 9;

  function isEs() {
    return Boolean(window.CyberI18n && window.CyberI18n.isEs());
  }

  function readState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "{}");
      return {
        step: Number.isInteger(raw.step) && raw.step >= 0 && raw.step < TOTAL_STEPS ? raw.step : 0,
        routerPath: raw.routerPath === "own" ? "own" : "isp",
        selectedIp: typeof raw.selectedIp === "string" && raw.selectedIp ? raw.selectedIp : "192.168.0.1",
        done: raw.done && typeof raw.done === "object" ? raw.done : {}
      };
    } catch (e) {
      return { step: 0, routerPath: "isp", selectedIp: "192.168.0.1", done: {} };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  let state = readState();

  // ---------- BESPOKE FRIENDLY BILINGUAL SVG ILLUSTRATIONS ----------

  function svgRouterMeet(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${es ? "Dibujo amigable de un router de casa con luces verdes conectando un celular y una laptop" : "Friendly drawing of a home router with green lights connecting a phone and laptop"}">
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
        <text x="90" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">${es ? "Cable de pared" : "Wall Internet"}</text>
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
        <text x="310" y="246" text-anchor="middle" font-size="14" font-weight="800" fill="#0f2f6b">${es ? "Tu Router (La Puerta Principal)" : "Your Router (Your Front Door)"}</text>
        <!-- Friendly phone + laptop on right -->
        <path d="M 412 162 Q 454 148 486 156" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>
        <rect x="492" y="118" width="84" height="58" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <rect x="500" y="126" width="68" height="40" rx="4" fill="#dbeafe"/>
        <rect x="480" y="176" width="108" height="9" rx="4.5" fill="#64748b"/>
        <rect x="454" y="150" width="32" height="56" rx="7" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <rect x="459" y="158" width="22" height="36" rx="3" fill="#dcfce7"/>
        <text x="524" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">${es ? "Tus equipos seguros" : "Your Home Devices"}</text>
      </svg>`;
  }

  function svgRouterSticker(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${es ? "Dibujo de la calcomanía debajo del router señalando dirección IP, usuario y contraseña" : "Drawing of the bottom sticker on a router highlighting IP address, username, and password"}">
        <rect width="640" height="280" rx="18" fill="#f8fafc"/>
        <!-- Tilted router underside on left -->
        <rect x="44" y="72" width="196" height="128" rx="18" fill="#e2e8f0" stroke="#64748b" stroke-width="2.2"/>
        <rect x="74" y="98" width="136" height="76" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="88" y1="116" x2="178" y2="116" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
        <line x1="88" y1="134" x2="162" y2="134" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
        <line x1="88" y1="152" x2="188" y2="152" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
        <text x="142" y="226" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">${es ? "Mira debajo o atrás de la caja" : "Look on the bottom or back"}</text>
        <!-- Connector lines to magnified sticker card -->
        <path d="M 210 102 L 288 42" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 5"/>
        <path d="M 210 172 L 288 232" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 5"/>
        <!-- Magnified friendly sticker -->
        <rect x="288" y="34" width="312" height="208" rx="16" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.5"/>
        <rect x="288" y="34" width="312" height="38" rx="14" fill="#eff6ff"/>
        <text x="308" y="59" font-size="13.5" font-weight="800" fill="#1e40af">${es ? "CALCOMANÍA DE FÁBRICA (EJEMPLO)" : "FACTORY STICKER (EXAMPLE)"}</text>
        <!-- Row 1: Admin Address -->
        <rect x="306" y="84" width="276" height="40" rx="9" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8"/>
        <circle cx="326" cy="104" r="11" fill="#16a34a"/>
        <text x="326" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">1</text>
        <text x="346" y="100" font-size="11.5" font-weight="700" fill="#166534">${es ? "Dirección / IP de Acceso:" : "Admin / Gateway Address:"}</text>
        <text x="346" y="116" font-size="13.5" font-weight="800" fill="#0f172a">http://192.168.0.1</text>
        <!-- Row 2: Username -->
        <rect x="306" y="132" width="276" height="40" rx="9" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.8"/>
        <circle cx="326" cy="152" r="11" fill="#2563eb"/>
        <text x="326" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">2</text>
        <text x="346" y="148" font-size="11.5" font-weight="700" fill="#1e40af">${es ? "Usuario de Admin:" : "Admin Username:"}</text>
        <text x="346" y="164" font-size="13.5" font-weight="800" fill="#0f172a">admin</text>
        <!-- Row 3: Password -->
        <rect x="306" y="180" width="276" height="44" rx="9" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.8"/>
        <circle cx="326" cy="202" r="11" fill="#d97706"/>
        <text x="326" y="206" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">3</text>
        <text x="346" y="198" font-size="11.5" font-weight="700" fill="#92400e">${es ? "Contraseña de Admin (o Pre-Shared Key):" : "Admin Password (or Pre-Shared Key):"}</text>
        <text x="346" y="215" font-size="13.5" font-weight="800" fill="#0f172a">aB7x-92kM  (${es ? "la tuya será única" : "yours is unique"})</text>
      </svg>`;
  }

  function svgOwnRouterPlug(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${es ? "Dibujo mostrando el cable Ethernet conectado directo a tu router nuevo mientras la caja vieja queda desconectada" : "Drawing showing the wall Ethernet cable plugged directly into your new router while the old ISP box sits unplugged"}">
        <rect width="640" height="280" rx="18" fill="#f0fdf4"/>
        <!-- Wall Ethernet jack -->
        <rect x="52" y="106" width="70" height="86" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/>
        <rect x="74" y="132" width="26" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="87" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">${es ? "Cable de pared" : "Wall Cable"}</text>
        <!-- Direct cable into WAN port -->
        <path d="M 100 144 C 165 144, 170 154, 240 154" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
        <polygon points="234,145 250,154 234,163" fill="#16a34a"/>
        <!-- New Router -->
        <rect x="252" y="96" width="166" height="106" rx="20" fill="#ffffff" stroke="#15803d" stroke-width="2.8"/>
        <rect x="274" y="136" width="60" height="32" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1.8"/>
        <text x="304" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">WAN</text>
        <circle cx="372" cy="144" r="7" fill="#22c55e"/>
        <circle cx="394" cy="144" r="7" fill="#22c55e"/>
        <text x="335" y="119" text-anchor="middle" font-size="13" font-weight="800" fill="#0f2f6b">${es ? "TU ROUTER NUEVO" : "YOUR NEW ROUTER"}</text>
        <text x="335" y="226" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">${es ? "Enchufa el cable en el puerto WAN" : "Click cable into WAN / Internet port"}</text>
        <!-- Old ISP box off to side -->
        <rect x="466" y="116" width="126" height="74" rx="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="529" y="150" text-anchor="middle" font-size="12.5" font-weight="700" fill="#64748b">${es ? "Caja vieja" : "Old ISP Box"}</text>
        <text x="529" y="168" text-anchor="middle" font-size="11.5" fill="#64748b">${es ? "(guardada por si acaso)" : "(kept handy for rollback)"}</text>
      </svg>`;
  }

  function svgBrowserIp(es, ip) {
    const isStarlink = ip === "starlink";
    const displayUrl = isStarlink ? "Starlink App → Settings" : `http://${ip}`;
    return `
      <svg class="guided-svg" viewBox="0 0 640 296" role="img" aria-label="${es ? "Dibujo de un navegador web con una flecha verde señalando la barra de direcciones arriba" : "Friendly drawing of a web browser with a green arrow pointing to the top address bar"}">
        <rect width="640" height="296" rx="18" fill="#eff6ff"/>
        <!-- Browser window -->
        <rect x="42" y="54" width="556" height="218" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>
        <!-- Top Chrome/Safari bar -->
        <path d="M 42 68 Q 42 54 56 54 L 584 54 Q 598 54 598 68 L 598 112 L 42 112 Z" fill="#f1f5f9"/>
        <circle cx="66" cy="83" r="6" fill="#fca5a5"/>
        <circle cx="86" cy="83" r="6" fill="#fcd34d"/>
        <circle cx="106" cy="83" r="6" fill="#86efac"/>
        <!-- Highlighted Address Bar -->
        <rect x="130" y="66" width="446" height="34" rx="17" fill="#ffffff" stroke="#16a34a" stroke-width="3"/>
        <text x="150" y="88" font-size="15" font-weight="800" fill="#0f172a" font-family="ui-monospace, monospace">${displayUrl}</text>
        <rect x="488" y="72" width="80" height="22" rx="11" fill="#16a34a"/>
        <text x="528" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${es ? "Enter ↵" : "Enter ↵"}</text>
        <!-- Friendly green callout banner pointing DOWN to address bar -->
        <rect x="148" y="10" width="344" height="32" rx="16" fill="#16a34a"/>
        <text x="320" y="31" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">${isStarlink
          ? (es ? "En Starlink, abre la App de Starlink en tu celular" : "For Starlink, open the Starlink App on your phone")
          : (es ? "↓ Escribe el número AQUÍ ARRIBA (Barra de direcciones)" : "↓ Type the number UP HERE (Top Address Bar)")}</text>
        <polygon points="312,42 328,42 320,56" fill="#16a34a"/>
        <!-- Middle of browser page: gently crossed-out Google search box -->
        <text x="320" y="152" text-anchor="middle" font-size="18" font-weight="800" fill="#cbd5e1">Search</text>
        <rect x="172" y="166" width="296" height="38" rx="19" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="320" y="190" text-anchor="middle" font-size="13.5" font-weight="700" fill="#94a3b8">${es ? "No lo escribas en el buscador de Google" : "Don’t type it in the middle Google search box"}</text>
        <!-- Reassurance strip at bottom of browser -->
        <rect x="96" y="220" width="448" height="34" rx="10" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.5"/>
        <text x="320" y="241" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">${es ? "✓ Al abrirse, inicia sesión con el usuario y clave de la calcomanía." : "✓ When the login box appears, sign in with the sticker username &amp; password."}</text>
      </svg>`;
  }

  function svgOwnRouterApp(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${es ? "Dibujo de una app móvil configurando el nombre y contraseña del Wi-Fi nuevo" : "Drawing of a phone app setting up your new Wi-Fi name and password"}">
        <rect width="640" height="280" rx="18" fill="#eff6ff"/>
        <!-- Phone frame -->
        <rect x="206" y="20" width="228" height="240" rx="26" fill="#ffffff" stroke="#1e3a8a" stroke-width="3"/>
        <rect x="288" y="30" width="64" height="6" rx="3" fill="#cbd5e1"/>
        <text x="320" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#0f2f6b">${es ? "App de tu Router Nuevo" : "Your New Router App"}</text>
        <!-- Field 1 -->
        <text x="228" y="88" font-size="11.5" font-weight="700" fill="#475569">${es ? "1. Nombre nuevo de Wi-Fi" : "1. New Wi-Fi Name"}</text>
        <rect x="226" y="96" width="188" height="34" rx="9" fill="#f8fafc" stroke="#93c5fd" stroke-width="2"/>
        <text x="238" y="118" font-size="13" font-weight="700" fill="#0f172a">Casa-Segura-WiFi</text>
        <!-- Field 2 -->
        <text x="228" y="152" font-size="11.5" font-weight="700" fill="#475569">${es ? "2. Contraseña fuerte (WPA3)" : "2. Strong Password (WPA3)"}</text>
        <rect x="226" y="160" width="188" height="34" rx="9" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>
        <text x="238" y="182" font-size="13" font-weight="700" fill="#166534">mango-river-74-cedar</text>
        <!-- Save button -->
        <rect x="226" y="208" width="188" height="36" rx="10" fill="#1d4ed8"/>
        <text x="320" y="231" text-anchor="middle" font-size="13.5" font-weight="800" fill="#ffffff">${es ? "Guardar y Conectar ✓" : "Save &amp; Connect ✓"}</text>
      </svg>`;
  }

  function svgRouterSwitches(es, ownPath) {
    const row3Label = ownPath
      ? (es ? "Actualizaciones Automáticas" : "Automatic Security Updates")
      : (es ? "Acceso Remoto y WPS" : "Remote Management &amp; WPS");
    const row3Badge = ownPath
      ? (es ? "ENCENDIDO ✓" : "ON ✓")
      : (es ? "APAGADO ✓" : "OFF ✓");
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${es ? "Panel sencillo mostrando 3 interruptores de seguridad del router" : "Simple panel showing 3 calm router safety switches"}">
        <rect width="640" height="280" rx="18" fill="#f8fafc"/>
        <rect x="64" y="26" width="512" height="228" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <text x="90" y="58" font-size="14" font-weight="800" fill="#0f2f6b">${es ? "Solo 3 Ajustes Importantes (Nada Más)" : "Just 3 Simple Switches (Nothing Else Needed)"}</text>
        <!-- Switch 1 -->
        <rect x="88" y="76" width="464" height="48" rx="11" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.6"/>
        <text x="108" y="105" font-size="14" font-weight="700" fill="#0f172a">${es ? "1. Contraseña de Administrador nueva" : "1. New unique Admin Password"}</text>
        <rect x="430" y="87" width="106" height="26" rx="13" fill="#16a34a"/>
        <text x="483" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">${es ? "LISTO ✓" : "UPDATED ✓"}</text>
        <!-- Switch 2 -->
        <rect x="88" y="134" width="464" height="48" rx="11" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.6"/>
        <text x="108" y="163" font-size="14" font-weight="700" fill="#0f172a">${es ? "2. Wi-Fi fuerte (WPA2 / WPA3)" : "2. Strong Wi-Fi Password (WPA2 / WPA3)"}</text>
        <rect x="430" y="145" width="106" height="26" rx="13" fill="#16a34a"/>
        <text x="483" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">${es ? "SEGURO ✓" : "LOCKED ✓"}</text>
        <!-- Switch 3 -->
        <rect x="88" y="192" width="464" height="48" rx="11" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.6"/>
        <text x="108" y="221" font-size="14" font-weight="700" fill="#0f172a">3. ${row3Label}</text>
        <rect x="430" y="203" width="106" height="26" rx="13" fill="#1d4ed8"/>
        <text x="483" y="220" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">${row3Badge}</text>
      </svg>`;
  }

  function svgReconnectDevices(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${es ? "Dibujo amigable mostrando cómo reconectar tu celular, laptop y televisor uno por uno a tu nuevo Wi-Fi" : "Friendly drawing showing how to reconnect your phone, laptop, and TV one by one to your new Wi-Fi"}">
        <defs>
          <linearGradient id="gwBgReconnect" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0fdf4"/>
            <stop offset="100%" stop-color="#eff6ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="280" rx="18" fill="url(#gwBgReconnect)"/>
        <!-- Reassurance banner at top -->
        <rect x="78" y="16" width="484" height="32" rx="16" fill="#dcfce7" stroke="#86efac" stroke-width="1.5"/>
        <text x="320" y="37" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">${es ? "✓ Si se desconectaron al cambiar la clave, ¡tu candado nuevo funcionó!" : "✓ Disconnecting for a moment means your new Wi-Fi lock worked!"}</text>

        <!-- Card 1: Phone (Start Here) -->
        <rect x="34" y="66" width="178" height="190" rx="16" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>
        <rect x="92" y="82" width="62" height="92" rx="11" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
        <rect x="99" y="92" width="48" height="64" rx="5" fill="#dcfce7"/>
        <path d="M 112 124 L 120 132 L 135 114" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="123" y="198" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${es ? "1. Tu Celular" : "1. Your Phone"}</text>
        <text x="123" y="216" text-anchor="middle" font-size="12" fill="#475569">${es ? "Ajustes → Wi-Fi" : "Settings → Wi-Fi"}</text>
        <text x="123" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">${es ? "Empieza aquí ✓" : "Start here ✓"}</text>

        <!-- Card 2: Laptop / Tablet -->
        <rect x="231" y="66" width="178" height="190" rx="16" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>
        <rect x="271" y="92" width="98" height="66" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
        <rect x="279" y="100" width="82" height="48" rx="4" fill="#dbeafe"/>
        <path d="M 308 124 L 316 132 L 332 114" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="259" y="158" width="122" height="10" rx="5" fill="#64748b"/>
        <text x="320" y="198" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${es ? "2. Laptop / Tablet" : "2. Laptop / Tablet"}</text>
        <text x="320" y="216" text-anchor="middle" font-size="12" fill="#475569">${es ? "Toca tu Wi-Fi nuevo" : "Tap your Wi-Fi name"}</text>
        <text x="320" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">${es ? "Escribe clave nueva ✓" : "Enter new password ✓"}</text>

        <!-- Card 3: TV & Others (No Rush) -->
        <rect x="428" y="66" width="178" height="190" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="466" y="92" width="102" height="64" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
        <rect x="474" y="100" width="86" height="48" rx="4" fill="#f1f5f9"/>
        <rect x="502" y="160" width="30" height="8" rx="4" fill="#94a3b8"/>
        <text x="517" y="198" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">${es ? "3. TV e Impresoras" : "3. TVs &amp; Printers"}</text>
        <text x="517" y="216" text-anchor="middle" font-size="12" fill="#64748b">${es ? "Hazlo después, sin prisa" : "Whenever you use them"}</text>
        <text x="517" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">${es ? "Opcional hoy" : "No rush today"}</text>
      </svg>`;
  }

  function svgPasswordVault(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${es ? "Dibujo de una sola llave maestra abriendo una bóveda con claves únicas para cada cuenta" : "Drawing of one single master key opening a calm safe full of unique passwords"}">
        <defs>
          <linearGradient id="gwBg5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f5f3ff"/>
            <stop offset="100%" stop-color="#eff6ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="280" rx="18" fill="url(#gwBg5)"/>
        <!-- One Master Key on left -->
        <circle cx="114" cy="134" r="34" fill="#fef3c7" stroke="#d97706" stroke-width="3.5"/>
        <circle cx="114" cy="134" r="12" fill="#ffffff" stroke="#d97706" stroke-width="2.5"/>
        <rect x="148" y="128" width="66" height="12" rx="6" fill="#d97706"/>
        <rect x="184" y="140" width="10" height="14" rx="3" fill="#d97706"/>
        <rect x="200" y="140" width="10" height="10" rx="3" fill="#d97706"/>
        <text x="148" y="202" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400e">${es ? "Solo 1 Frase Maestra" : "Just 1 Master Passphrase"}</text>
        <text x="148" y="220" text-anchor="middle" font-size="12" fill="#64748b">${es ? "(la única que memorizas)" : "(the only one you memorize)"}</text>
        <!-- Arrow into vault -->
        <path d="M 232 134 L 274 134" stroke="#6d28d9" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="268,125 284,134 268,143" fill="#6d28d9"/>
        <!-- Friendly vault box -->
        <rect x="292" y="42" width="298" height="196" rx="18" fill="#ffffff" stroke="#6d28d9" stroke-width="2.6"/>
        <text x="314" y="72" font-size="14" font-weight="800" fill="#4c1d95">${es ? "Tu Bóveda Cifrada" : "Your Encrypted Password Vault"}</text>
        <!-- 4 tidy unique site cards inside -->
        <rect x="314" y="88" width="120" height="58" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
        <text x="326" y="110" font-size="12.5" font-weight="800" fill="#1e40af">${es ? "Correo" : "Email"}</text>
        <text x="326" y="130" font-size="11.5" font-family="ui-monospace, monospace" fill="#475569">9#kP!m2xQ...</text>

        <rect x="448" y="88" width="120" height="58" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
        <text x="460" y="110" font-size="12.5" font-weight="800" fill="#166534">${es ? "Banco" : "Bank"}</text>
        <text x="460" y="130" font-size="11.5" font-family="ui-monospace, monospace" fill="#475569">T4@vR8$nL...</text>

        <rect x="314" y="158" width="120" height="58" rx="10" fill="#fffbeb" stroke="#fde68a"/>
        <text x="326" y="180" font-size="12.5" font-weight="800" fill="#92400e">${es ? "Compras" : "Shopping"}</text>
        <text x="326" y="200" font-size="11.5" font-family="ui-monospace, monospace" fill="#475569">W7!zC3&amp;bP...</text>

        <rect x="448" y="158" width="120" height="58" rx="10" fill="#f5f3ff" stroke="#ddd6fe"/>
        <text x="460" y="180" font-size="12.5" font-weight="800" fill="#5b21b6">${es ? "Salud / Portal" : "Healthcare"}</text>
        <text x="460" y="200" font-size="11.5" font-family="ui-monospace, monospace" fill="#475569">K2%hM9*qA...</text>
      </svg>`;
  }

  function svgBigThree2FA(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 280" role="img" aria-label="${es ? "Las 3 cuentas clave protegidas con un código de 6 dígitos en tu celular" : "Your Big 3 accounts protected by a 6-digit phone verification code"}">
        <rect width="640" height="280" rx="18" fill="#f0fdf4"/>
        <!-- 3 Big Accounts stacked calmly on left -->
        <rect x="48" y="40" width="290" height="56" rx="12" fill="#ffffff" stroke="#86efac" stroke-width="2"/>
        <circle cx="80" cy="68" r="15" fill="#16a34a"/>
        <text x="80" y="73" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">1</text>
        <text x="108" y="64" font-size="14" font-weight="800" fill="#0f172a">${es ? "Tu Correo Principal" : "Your Primary Email"}</text>
        <text x="108" y="82" font-size="12" fill="#475569">${es ? "Haz este primero — controla el resto" : "Do this first — it controls resets"}</text>

        <rect x="48" y="112" width="290" height="56" rx="12" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
        <circle cx="80" cy="140" r="15" fill="#2563eb"/>
        <text x="80" y="145" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">2</text>
        <text x="108" y="136" font-size="14" font-weight="800" fill="#0f172a">${es ? "Tu Banco Principal" : "Your Main Bank"}</text>
        <text x="108" y="154" font-size="12" fill="#475569">${es ? "Clave única + Verificación en 2 pasos" : "Unique password + 2-Step Login"}</text>

        <rect x="48" y="184" width="290" height="56" rx="12" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
        <circle cx="80" cy="212" r="15" fill="#7c3aed"/>
        <text x="80" y="217" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">3</text>
        <text x="108" y="208" font-size="14" font-weight="800" fill="#0f172a">${es ? "Cuenta Apple o Google" : "Apple or Google Account"}</text>
        <text x="108" y="226" font-size="12" fill="#475569">${es ? "Protege tu celular y tus respaldos" : "Protects your phone &amp; backups"}</text>

        <!-- Phone showing friendly 6-digit 2FA code -->
        <rect x="406" y="34" width="176" height="212" rx="24" fill="#ffffff" stroke="#0f2f6b" stroke-width="2.8"/>
        <rect x="468" y="44" width="52" height="5" rx="2.5" fill="#cbd5e1"/>
        <text x="494" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">${es ? "VERIFICACIÓN 2FA" : "2-STEP CODE (2FA)"}</text>
        <rect x="424" y="96" width="140" height="54" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
        <text x="494" y="131" text-anchor="middle" font-size="24" font-weight="800" letter-spacing="2" font-family="ui-monospace, monospace" fill="#1d4ed8">482 917</text>
        <text x="494" y="176" text-anchor="middle" font-size="12" fill="#475569">${es ? "Un cerrojo extra" : "An extra deadbolt"}</text>
        <text x="494" y="194" text-anchor="middle" font-size="12" fill="#475569">${es ? "que cambia cada 30s" : "refreshed every 30s"}</text>
      </svg>`;
  }

  function svgCreditSim(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 310" role="img" aria-label="${es ? "Dibujos amigables de dos pantallas típicas: congelar tu crédito gratis y encender el bloqueo de número en la app de tu operadora" : "Friendly drawings of two typical screens: turning on a free Security Freeze and toggling Number Lock ON in your mobile carrier app"}">
        <defs>
          <linearGradient id="gwBgCreditSim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffbeb"/>
            <stop offset="100%" stop-color="#eff6ff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="310" rx="18" fill="url(#gwBgCreditSim)"/>

        <!-- LEFT: Typical Credit Bureau Screen -->
        <rect x="24" y="20" width="292" height="270" rx="16" fill="#ffffff" stroke="#d97706" stroke-width="2.4"/>
        <!-- Mini browser bar -->
        <path d="M 24 36 Q 24 20 40 20 L 300 20 Q 316 20 316 36 L 316 58 L 24 58 Z" fill="#fef3c7"/>
        <circle cx="44" cy="39" r="4.5" fill="#f59e0b" opacity="0.7"/>
        <circle cx="58" cy="39" r="4.5" fill="#fbbf24" opacity="0.8"/>
        <text x="176" y="43" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">${es ? "PANTALLA TÍPICA DE CRÉDITO" : "TYPICAL CREDIT BUREAU SCREEN"}</text>

        <!-- Muted paid upsell row (Skip) -->
        <rect x="40" y="74" width="260" height="52" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="54" y="96" font-size="12.5" font-weight="700" fill="#94a3b8">${es ? "“Credit Lock” ($25/mes)" : "Paid “Credit Lock” ($25/mo)"}</text>
        <text x="54" y="114" font-size="11" fill="#94a3b8">${es ? "Anuncio pago — no hace falta" : "Optional upsell — not needed"}</text>
        <rect x="236" y="88" width="52" height="24" rx="12" fill="#e2e8f0"/>
        <text x="262" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#64748b">${es ? "Omitir" : "Skip"}</text>

        <!-- Highlighted FREE Security Freeze row (Toggle ON) -->
        <rect x="40" y="140" width="260" height="76" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
        <text x="54" y="164" font-size="13.5" font-weight="800" fill="#14532d">${es ? "Security Freeze (Gratis)" : "Security Freeze (Free)"}</text>
        <text x="54" y="182" font-size="11.5" fill="#166534">${es ? "Bloquea préstamos falsos" : "Blocks unauthorized loans"}</text>
        <text x="54" y="200" font-size="11.5" font-weight="700" fill="#15803d">${es ? "✓ Sin afectar tu puntaje" : "✓ Zero credit score impact"}</text>
        <!-- Friendly green toggle ON -->
        <rect x="234" y="156" width="52" height="28" rx="14" fill="#16a34a"/>
        <circle cx="272" cy="170" r="10.5" fill="#ffffff"/>
        <text x="260" y="203" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${es ? "ACTIVO" : "FROZEN"}</text>

        <!-- Bottom Panama note inside left screen -->
        <rect x="40" y="228" width="260" height="44" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.5"/>
        <text x="170" y="247" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${es ? "En Panamá: APC Experian" : "In Panama: APC Experian"}</text>
        <text x="170" y="263" text-anchor="middle" font-size="11" fill="#78350f">${es ? "Enciende Alertas por correo ✓" : "Turn ON Email Credit Alerts ✓"}</text>

        <!-- RIGHT: Typical Mobile Carrier App Phone Screen -->
        <rect x="348" y="16" width="268" height="278" rx="28" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.8"/>
        <!-- Phone notch / speaker bar -->
        <rect x="451" y="26" width="62" height="5" rx="2.5" fill="#cbd5e1"/>
        <!-- App top header -->
        <rect x="364" y="42" width="236" height="34" rx="10" fill="#eff6ff"/>
        <text x="482" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">${es ? "APP OPERADORA → SEGURIDAD" : "CARRIER APP → SECURITY"}</text>

        <!-- Setting Row 1: Number / Port-Out Lock ON -->
        <rect x="364" y="88" width="236" height="66" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
        <text x="378" y="111" font-size="13" font-weight="800" fill="#0f172a">${es ? "Bloqueo de Número" : "Number Lock"}</text>
        <text x="378" y="128" font-size="11" fill="#166534">${es ? "Impide portar tu línea" : "Blocks SIM / port-out"}</text>
        <text x="378" y="144" font-size="11" font-weight="700" fill="#15803d">${es ? "Toca para ENCENDER →" : "Tap to switch ON →"}</text>
        <!-- Crisp green toggle ON -->
        <rect x="536" y="102" width="52" height="28" rx="14" fill="#16a34a"/>
        <circle cx="574" cy="116" r="10.5" fill="#ffffff"/>
        <text x="562" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">ON ✓</text>

        <!-- Setting Row 2: Account Security PIN -->
        <rect x="364" y="164" width="236" height="58" rx="12" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.8"/>
        <text x="378" y="186" font-size="12.5" font-weight="800" fill="#0f172a">${es ? "PIN de Cuenta / SIM" : "Account Transfer PIN"}</text>
        <text x="378" y="203" font-size="11" fill="#475569">${es ? "Clave secreta de 4–6 dígitos" : "Private 4–6 digit passcode"}</text>
        <rect x="536" y="179" width="52" height="26" rx="8" fill="#dbeafe"/>
        <text x="562" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">•••• ✓</text>

        <!-- Bottom reassurance pill inside phone -->
        <rect x="364" y="234" width="236" height="42" rx="11" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
        <text x="482" y="252" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">${es ? "✓ Tu número queda blindado" : "✓ Your phone number is locked"}</text>
        <text x="482" y="267" text-anchor="middle" font-size="10.5" fill="#475569">${es ? "(Se puede apagar si cambias de empresa)" : "(Easy to turn off if you switch carriers)"}</text>
      </svg>`;
  }

  function svgCelebration(es) {
    return `
      <svg class="guided-svg" viewBox="0 0 640 240" role="img" aria-label="${es ? "Escudo verde de tranquilidad celebrando tu avance" : "Calm green security shield celebrating your progress"}">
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
        <!-- Soft gentle stars -->
        <circle cx="196" cy="76" r="7" fill="#fbbf24" opacity="0.8"/>
        <circle cx="448" cy="84" r="6" fill="#60a5fa" opacity="0.8"/>
        <circle cx="222" cy="166" r="5" fill="#34d399" opacity="0.8"/>
        <circle cx="424" cy="164" r="7" fill="#a78bfa" opacity="0.7"/>
        <text x="320" y="218" text-anchor="middle" font-size="15" font-weight="800" fill="#166534">${es ? "¡Lo hiciste a tu propio ritmo!" : "You did it — calmly, at your own pace!"}</text>
      </svg>`;
  }

  // ---------- 8 GUIDED SCREENS ----------

  function getSteps(es) {
    const own = state.routerPath === "own";
    return [
      {
        id: "router-meet",
        phase: es ? "Parte 1 de 4 • Internet de tu Casa" : "Part 1 of 4 • Your Home Internet",
        title: es ? "Conoce tu router (sin apuros)" : "Meet your home router (no rush)",
        body: es
          ? "Empezamos con la pequeña caja que trae Wi-Fi a tu casa. Proteger esta sola caja cuida todos tus celulares, televisores y computadoras al mismo tiempo."
          : "We’ll start with the small box that brings Wi-Fi into your home. Locking this one box protects every phone, TV, and computer in your house at once.",
        svg: svgRouterMeet(es),
        whatIsTitle: es ? "Espera — ¿qué es exactamente un router?" : "Wait — what is a router?",
        whatIsBody: es
          ? "Piensa en un router como la <strong>puerta principal y el buzón</strong> del internet de tu casa. Recibe el internet desde el cable de la pared y lo reparte de forma inalámbrica (Wi-Fi) a tus dispositivos. Normalmente es una cajita blanca o negra con luces pequeñas cerca de un tomacorriente."
          : "Think of a router like the <strong>front door and mailroom</strong> for your home’s internet. It takes internet from the wall cable and shares it wirelessly (Wi-Fi) to your devices. It’s usually a small white or black box with blinking lights plugged into the wall.",
        hasRouterChoice: true,
        undoText: es
          ? "Todavía no hemos cambiado nada. Puedes cambiar de opción, cerrar esta página o descansar cuando quieras — tu lugar se guarda solo."
          : "Nothing has been changed yet. You can switch paths, close this tab, or pause anytime — your spot stays saved privately in your browser.",
        ctaLabel: es ? "Listo — Siguiente Paso →" : "Got it — Next Step →"
      },
      own
        ? {
            id: "router-prep",
            phase: es ? "Parte 1 de 4 • Internet de tu Casa" : "Part 1 of 4 • Your Home Internet",
            title: es ? "Conecta tu router nuevo al cable de la pared" : "Plug your new router into the wall cable",
            body: es
              ? "Desenchufa la caja vieja del proveedor (guárdala cerca por si quieres volver atrás), enchufa el cable de internet de la pared en el puerto <strong>WAN / Internet</strong> de tu router nuevo, y conéctalo a la corriente."
              : "Unplug your old ISP box (keep it nearby just in case), click the wall Ethernet cable into your new router’s <strong>WAN / Internet</strong> port, and plug in its power cord.",
            svg: svgOwnRouterPlug(es),
            whatIsTitle: es ? "¿Qué pasa si mi cable de pared es de rosca (coaxial) o fibra?" : "What if my wall cable screws on (coax) or is thin fiber?",
            whatIsBody: es
              ? "¡No hay problema! Deja el módem del proveedor conectado a la pared y pon un solo cable de red desde su Puerto 1 hacia el puerto WAN de tu router nuevo (luego puedes pedir <em>Modo Puente</em>). Si prefieres empezar asegurando la caja del proveedor hoy, vuelve atrás y elige la opción del router del proveedor."
              : "No problem at all! Leave your ISP’s modem plugged into the wall and connect one Ethernet cable from its Port 1 into your new router’s WAN port (later you can request <em>Bridge Mode</em>). Or go Back and start with the ISP router path today.",
            undoText: es
              ? "<strong>Reversión instantánea:</strong> Si el internet no conecta, simplemente desenchufa tu router nuevo y vuelve a conectar el cable de la pared a tu caja vieja del proveedor. En 2 minutos regresa tu Wi-Fi original."
              : "<strong>Instant rollback:</strong> If the internet doesn’t connect, unplug your new router and plug the wall cable straight back into your old ISP box. Your original Wi-Fi returns in about 2 minutes.",
            ctaLabel: es ? "Ya lo enchufé — Siguiente →" : "It’s plugged in — Next →"
          }
        : {
            id: "router-prep",
            phase: es ? "Parte 1 de 4 • Internet de tu Casa" : "Part 1 of 4 • Your Home Internet",
            title: es ? "Encuentra la calcomanía de fábrica en tu router" : "Find the factory sticker on your router",
            body: es
              ? "Sin desconectar nada, mira debajo o detrás de tu router (puedes tomarle una foto con tu celular para leerla cómodo sin agacharte). Busca tres datos: la <strong>dirección IP</strong>, el <strong>usuario</strong> y la <strong>contraseña de administrador</strong>."
              : "Without unplugging anything, peek at the bottom or back of your router (tip: snap a quick photo with your phone so you can zoom in comfortably). Look for 3 items: the <strong>IP address</strong>, <strong>username</strong>, and <strong>admin password</strong>.",
            svg: svgRouterSticker(es),
            whatIsTitle: es ? "¿Qué hago si no encuentro la calcomanía o está borrosa?" : "What if there’s no sticker or it’s hard to read?",
            whatIsBody: es
              ? "No te preocupes. Si usas <strong>Starlink</strong>, no necesitas calcomanía — todo se hace desde la App de Starlink. En <strong>Tigo</strong> o <strong>+Móvil</strong>, la dirección casi siempre es <code>192.168.0.1</code>, <code>192.168.1.1</code> o <code>192.168.100.1</code> (y puedes ver ejemplos exactos en <a href='configure-isp.html'>Configurar Router del Proveedor</a>)."
              : "Don’t worry at all. If you use <strong>Starlink</strong>, there’s no sticker needed — everything lives inside the Starlink App. On <strong>Tigo</strong>, <strong>+Móvil</strong>, or most cable/fiber boxes, the address is almost always <code>192.168.0.1</code>, <code>192.168.1.1</code>, or <code>192.168.100.1</code>.",
            undoText: es
              ? "Solo estás mirando la etiqueta — nada cambia en tu Wi-Fi. (Si tomaste una foto en tu celular, puedes borrarla después de terminar.)"
              : "You’re only reading the sticker — nothing on your Wi-Fi changes. (If you took a phone photo of the sticker, you can delete the photo after we finish.)",
            ctaLabel: es ? "Ya ubiqué los datos — Siguiente →" : "Found it — Next →"
          },
      own
        ? {
            id: "router-login",
            phase: es ? "Parte 1 de 4 • Internet de tu Casa" : "Part 1 of 4 • Your Home Internet",
            title: es ? "Abre la app de tu router nuevo" : "Open your new router’s phone app",
            body: es
              ? "Espera 2 minutos a que las luces queden estables, abre la app del fabricante (como <strong>UniFi</strong> o <strong>Firewalla</strong>) y sigue sus pantallas para crear un <strong>nombre nuevo de Wi-Fi</strong> y una <strong>contraseña fuerte</strong>."
              : "Wait 2 minutes for the lights to turn steady, open the router’s official phone app (such as <strong>UniFi</strong> or <strong>Firewalla</strong>), and follow its prompts to set a <strong>new Wi-Fi name</strong> and <strong>strong password</strong>.",
            svg: svgOwnRouterApp(es),
            whatIsTitle: es ? "¿Qué hace que una contraseña de Wi-Fi sea fuerte y fácil?" : "What makes a Wi-Fi password both strong and easy?",
            whatIsBody: es
              ? "Usa 4 palabras al azar separadas por guiones y un número (como <code>mango-rio-farol-74</code>). Es muy fácil de escribir en tu televisor o celular, pero casi imposible de adivinar para un atacante."
              : "Pick 4 random words with a number (like <code>mango-river-lantern-74</code>). It’s easy to type on a TV or phone, yet virtually impossible for anyone to guess.",
            undoText: es
              ? "Si cometes un error durante la configuración, mantén presionado el pequeño botón hundido de <strong>Reset</strong> atrás con un clip por 10 segundos para empezar de cero limpiamente."
              : "If anything goes sideways during setup, hold the tiny recessed <strong>Reset</strong> pinhole on the back with a paperclip for 10 seconds to start fresh cleanly.",
            ctaLabel: es ? "Listo — Siguiente →" : "Done — Next →"
          }
        : {
            id: "router-login",
            phase: es ? "Parte 1 de 4 • Internet de tu Casa" : "Part 1 of 4 • Your Home Internet",
            title: es ? "Ahora entra a tu router desde tu navegador" : "OK, now log into your router",
            body: es
              ? "Mientras estás conectado al <strong>Wi-Fi de tu casa</strong> (revisa que tu celular muestre el ícono de Wi-Fi y no datos 5G/LTE), abre Chrome, Safari o Edge y escribe la dirección IP en la <strong>barra superior</strong> (como muestra el dibujo). Luego inicia sesión con el usuario y clave de tu calcomanía. <em>Dato tranquilo: si el navegador dice “No es seguro” o “La conexión no es privada” en <code>192.168.x.x</code>, es 100% normal dentro de tu casa — toca <strong>Avanzado → Continuar</strong>.</em>"
              : "While connected to your <strong>home Wi-Fi</strong> (check that your phone shows the Wi-Fi icon, not 5G/LTE cellular data), open Chrome, Safari, or Edge and type the router IP address into the <strong>very top address bar</strong> (as drawn below). Then sign in with your sticker username &amp; password. <em>Calm note: if your browser shows “Not Secure” or “Connection is not private” on <code>192.168.x.x</code>, that’s 100% normal inside your own home — click <strong>Advanced → Proceed</strong>.</em>",
            svg: svgBrowserIp(es, state.selectedIp),
            hasIpPicker: true,
            whatIsTitle: es ? "¿Qué es un número como 192.168.0.1?" : "What is a number like 192.168.0.1?",
            whatIsBody: es
              ? "Es simplemente el <strong>número de puerta interno</strong> de tu router dentro de tu propia casa. No es una página pública de internet — solo funciona cuando estás conectado a tu red de casa y te deja ver los ajustes de tu caja."
              : "It’s simply your router’s <strong>private house number</strong> inside your own home. It’s not a public website — it only opens when you’re on your own Wi-Fi and shows your router’s private settings screen.",
            undoText: es
              ? "Abrir esta página e iniciar sesión es 100% de solo lectura — no cambia nada. Si te sientes cansado, puedes cerrar la pestaña y tu Wi-Fi seguirá igual."
              : "Opening this page and signing in changes zero settings. If you feel tired or unsure, simply close the browser tab — your Wi-Fi stays completely untouched.",
            ctaLabel: es ? "Ya entré — Siguiente →" : "I’m logged in — Next →"
          },
      {
        id: "router-switches",
        phase: es ? "Parte 1 de 4 • Internet de tu Casa" : "Part 1 of 4 • Your Home Internet",
        title: es ? "Activa solo 3 cambios sencillos en tu router" : "Flip just 3 simple safety switches",
        body: own
          ? (es
              ? "En la app de tu router nuevo, verifica 3 cosas tranquilas: (1) tienes una <strong>clave de administrador única</strong>, (2) tu Wi-Fi usa seguridad <strong>WPA2/WPA3</strong>, y (3) las <strong>Actualizaciones Automáticas</strong> están ENCENDIDAS (y Administración Remota APAGADA). <em>Aviso tranquilo: al guardar tu clave Wi-Fi nueva, tus equipos se desconectarán un momento — en la siguiente pantalla los reconectamos.</em> <a href='configure-router.html'>Ver guía detallada del router →</a>"
              : "Inside your new router’s app, confirm 3 calm settings: (1) a unique <strong>Admin password</strong>, (2) <strong>WPA2/WPA3</strong> Wi-Fi security, and (3) <strong>Automatic Updates</strong> ON (with Remote Management OFF). <em>Calm heads-up: right after saving a new Wi-Fi password, your devices will disconnect briefly — the next screen walks you right through reconnecting.</em> <a href='configure-router.html'>See full router guide →</a>")
          : (es
              ? "Ignora todos los menús complicados — haz estos 3 cambios <strong>en este orden</strong> (tocando <strong>Guardar / Aplicar</strong> en cada uno): <strong>(1)</strong> cambia la clave de administrador de fábrica, <strong>(2)</strong> apaga Administración Remota y WPS, y <strong>(3)</strong> cambia tu <strong>contraseña de Wi-Fi AL FINAL</strong> (porque cambiar el Wi-Fi desconecta tus equipos un momento; en la siguiente pantalla los reconectamos). <a href='configure-isp.html'>Ver pantallas exactas de Tigo, +Móvil y Starlink →</a>"
              : "Ignore every complicated menu — do these 3 switches <strong>in this calm order</strong> (clicking <strong>Save / Apply</strong> after each): <strong>(1)</strong> replace the factory Admin password, <strong>(2)</strong> turn OFF Remote Management &amp; WPS, and <strong>(3)</strong> change your <strong>Wi-Fi password LAST</strong> (because changing Wi-Fi drops your connection briefly — the next screen walks you right through reconnecting). <a href='configure-isp.html'>See exact Tigo, +Móvil &amp; Starlink screens →</a>"),
        svg: svgRouterSwitches(es, own),
        whatIsTitle: es ? "¿Qué significan WPS y Administración Remota?" : "What do WPS and Remote Management mean?",
        whatIsBody: es
          ? "<strong>Administración Remota</strong> permite entrar a tu router desde fuera de tu casa por internet (apagarlo cierra esa puerta). <strong>WPS</strong> es un botón viejo de conexión rápida con un PIN fácil de adivinar — apagarlo no afecta tu Wi-Fi normal."
          : "<strong>Remote Management</strong> lets someone log into your router from outside your home over the internet (turning it OFF locks that outside door). <strong>WPS</strong> is an older push-button shortcut with a weak PIN — turning it OFF won’t hurt your normal Wi-Fi.",
        undoText: es
          ? "<strong>Red de seguridad total:</strong> Si olvidas tu clave nueva o algo deja de conectarse, presiona el agujero hundido de <strong>Reset</strong> detrás del router con un clip por 10–15 segundos. En 2–3 minutos regresa limpio a la etiqueta original de fábrica."
          : "<strong>Full safety net:</strong> If you ever forget the new password or lose Wi-Fi, hold the recessed <strong>Reset</strong> pinhole on the back with a paperclip for 10–15 seconds. In 2–3 minutes it returns cleanly to its factory sticker defaults.",
        ctaLabel: es ? "Cambios guardados — Siguiente →" : "Settings saved — Next →"
      },
      {
        id: "router-reconnect",
        phase: es ? "Parte 1 de 4 • Internet de tu Casa" : "Part 1 of 4 • Your Home Internet",
        title: es ? "Ahora reconecta tu celular, laptop y TV (¡es normal!)" : "Now reconnect your phone, laptop &amp; TV (totally normal!)",
        body: es
          ? "Al cambiar tu contraseña de Wi-Fi, tus equipos se desconectan un momento — <strong>¡no rompiste nada, eso confirma que tu nueva cerradura funciona!</strong> Abre <strong>Ajustes → Wi-Fi</strong> en un equipo a la vez (empieza por tu celular) y entra tu clave nueva. Los televisores o impresoras pueden esperar hasta cuando los uses."
          : "When you change your Wi-Fi password, your devices drop off Wi-Fi for a moment — <strong>you didn’t break anything, it means your new lock worked!</strong> Open <strong>Settings → Wi-Fi</strong> on one device at a time (start with your phone) and type your new password. TVs, printers, and smart plugs can wait until you actually use them.",
        svg: svgReconnectDevices(es),
        whatIsTitle: es ? "¿Qué hago si un equipo dice “Contraseña incorrecta” o no se conecta?" : "What if a device says “Incorrect Password” or won’t connect?",
        whatIsBody: es
          ? "A veces un celular o computadora se queda pegado a la contraseña vieja. Toca <strong>Olvidar esta red</strong> en los ajustes de Wi-Fi de ese equipo, espera 5 segundos, vuelve a seleccionar tu Wi-Fi y escribe la contraseña nueva (revisa mayúsculas y <code>0</code> vs <code>O</code>). Si ves dos nombres (como <code>Casa</code> y <code>Casa_5G</code>), cualquiera sirve — <code>5G</code> es más rápido cerca del router y el normal llega más lejos."
          : "Sometimes a phone or laptop clings to the old saved password. Tap <strong>Forget This Network</strong> inside that device’s Wi-Fi settings, wait 5 seconds, then tap your Wi-Fi name again and enter the new password (double-check capital letters and <code>0</code> vs <code>O</code>). If you see two names (like <code>HomeWiFi</code> and <code>HomeWiFi_5G</code>), either works — <code>5G</code> is faster nearby and regular reaches farther through walls.",
        undoText: es
          ? "<strong>¿Necesitas pausar o volver atrás?</strong> Si una laptop de trabajo o equipo importante no logra conectar y necesitas internet ya, puedes volver temporalmente a tu clave anterior dentro del router (o mantener presionado el botón hundido <strong>Reset</strong> por 10–15 segundos para volver a la calcomanía de fábrica)."
          : "<strong>Need to pause or roll back?</strong> If a work laptop or important device won’t connect and you need Wi-Fi immediately, you can temporarily set the Wi-Fi password back to your old one inside your router (or hold the recessed <strong>Reset</strong> pinhole for 10–15 seconds to return to factory sticker defaults).",
        ctaLabel: es ? "Equipos reconectados — Siguiente →" : "Devices reconnected — Next →"
      },
      {
        id: "passwords-vault",
        phase: es ? "Parte 2 de 4 • Tus Contraseñas" : "Part 2 of 4 • Your Passwords",
        title: es ? "Deja de recordar 50 contraseñas — usa una bóveda" : "Stop memorizing 50 passwords — use one safe vault",
        body: es
          ? "Instala un gestor confiable como <strong>Bitwarden</strong> (gratis), <strong>1Password</strong> o <strong>Proton Pass</strong> en tu celular y navegador, y elige <strong>una Frase Maestra de 4 palabras al azar</strong>. <strong>Consejo clave:</strong> anota tu frase sin rotular (en un lugar seguro fuera de internet) <em>antes</em> de tocar Crear Cuenta, y no borres tus claves viejas del navegador hasta usar tu bóveda nueva cómodamente unos días. <a href='passwords.html'>Ver comparativa de gestores →</a>"
          : "Install a trusted vault like <strong>Bitwarden</strong> (free), <strong>1Password</strong>, or <strong>Proton Pass</strong> on your phone and computer browser, and pick <strong>one memorable 4-word Master Passphrase</strong>. <strong>Key tip:</strong> write your unlabeled passphrase down in a safe offline spot <em>before</em> clicking Create Account — and don’t delete your old browser passwords until your new vault feels comfortable for a few days. <a href='passwords.html'>See full password guide →</a>",
        svg: svgPasswordVault(es),
        whatIsTitle: es ? "¿Qué es un gestor de contraseñas? ¿Es seguro poner todo en un solo lugar?" : "What is a password manager — is putting everything in one place safe?",
        whatIsBody: es
          ? "Piénsalo como una <strong>caja fuerte blindada</strong>: es mucho más seguro guardar tus llaves dentro de una bóveda cifrada con una cerradura súper fuerte que usar la misma llave barata en 50 sitios distintos. Ni siquiera la empresa del gestor puede leer tus contraseñas."
          : "Think of it like a <strong>heavy bank vault</strong>: keeping unique keys inside one strongly encrypted vault is vastly safer than using the same weak key on 50 websites. Even the password-manager company itself cannot read your vault.",
        undoText: es
          ? "Instalar un gestor no borra ninguna contraseña existente en tu navegador ni en tus sitios. Si cambias de idea, puedes desinstalarlo cuando quieras, y si editas mal una clave, su <strong>Historial de contraseñas</strong> guarda la versión anterior."
          : "Installing a password manager never deletes your existing logins. You can uninstall it anytime, and if a password update ever glitches, its built-in <strong>Password History</strong> keeps your previous working password.",
        ctaLabel: es ? "Bóveda lista — Siguiente →" : "Vault ready — Next →"
      },
      {
        id: "big-three",
        phase: es ? "Parte 3 de 4 • Tus Cuentas Más Importantes" : "Part 3 of 4 • Your Most Important Accounts",
        title: es ? "Protege tus “3 Grandes” cuentas (empieza solo con 1)" : "Protect your “Big 3” accounts (start with just 1)",
        body: es
          ? "Empieza solo por tu <strong>Correo Principal</strong> (y luego tu <strong>Banco</strong> y <strong>Apple/Google</strong>): dale una clave única en tu bóveda y enciende la <strong>Verificación en 2 Pasos (2FA)</strong> — guarda los <strong>8–10 Códigos de Respaldo</strong> que aparecen antes de cerrar la ventana (son tu llave de repuesto si pierdes el celular). Mantén abierta tu Ventana A mientras pruebas en una ventana privada. <em>Aviso tranquilo: si tu app de correo (Apple Mail / Outlook) pide contraseña después, solo escribe la nueva (o una Contraseña de App).</em>"
          : "Start with just your <strong>Primary Email</strong> (and later your <strong>Main Bank</strong> and <strong>Apple/Google</strong>): give each a unique password in your vault and turn ON <strong>2-Step Verification (2FA)</strong> — save the <strong>8–10 Backup / Recovery Codes</strong> shown before closing the popup (they’re your spare key if your phone is ever lost). Keep Window A signed in while testing in a Private window. <em>Calm heads-up: if Apple Mail or Outlook asks for your email password afterward, just enter the new one (or an App Password).</em>",
        svg: svgBigThree2FA(es),
        whatIsTitle: es ? "¿Qué es la Verificación en 2 Pasos (2FA)?" : "What is 2-Step Verification (2FA)?",
        whatIsBody: es
          ? "Es como poner un <strong>cerrojo adicional</strong> en tu puerta. Además de tu contraseña, el sitio pide un código rápido de 6 dígitos en tu celular (o un toque de llave física). Aunque alguien robe tu contraseña, sin ese segundo paso no puede entrar."
          : "It’s like adding a <strong>deadbolt on top of your doorknob</strong>. Even if someone steals your password, the site also asks for a quick 6-digit code from your phone (or a tap of a key) — stopping intruders cold.",
        undoText: es
          ? "<strong>Regla de Dos Ventanas:</strong> Mientras tu Ventana A siga abierta, puedes desactivar o borrar cualquier app autenticadora o clave que no funcionó en segundos. Si un sitio no guardó bien tu clave nueva, recupérala en el Historial de tu gestor o con “Olvidé mi contraseña”."
          : "<strong>Two-Window Safety Rule:</strong> While Window A stays signed in, you can delete or turn off a misbehaving 2FA method in seconds. If a new password didn’t save cleanly, recover the old one from your vault’s Password History or “Forgot Password”.",
        ctaLabel: es ? "Entendido — Siguiente →" : "Got it — Next →"
      },
      {
        id: "credit-sim",
        phase: es ? "Parte 4 de 4 • Tu Crédito y Tu Celular" : "Part 4 of 4 • Your Credit &amp; Phone",
        title: es ? "Bloquea préstamos falsos y el robo de tu número" : "Block fake loans and phone-number theft",
        body: es
          ? "Todo lo que necesitas está aquí mismo abajo — elige solo lo que aplica a tu caso y hazlo sin prisa. En EE.UU., <strong>ignora botones pagos de “Credit Lock”</strong> y elige siempre <strong>“Security Freeze” (100% gratis)</strong>."
          : "Everything you need is right below — pick only what applies to you and go at your own pace. In the U.S., <strong>skip paid “Credit Lock” upsells</strong> and choose <strong>“Security Freeze” (100% free, no credit card needed)</strong>.",
        svg: svgCreditSim(es),
        hasCreditSimCards: true,
        whatIsTitle: es ? "¿Congelar mi crédito daña mi puntaje o bloquea mis tarjetas actuales?" : "Does freezing my credit hurt my score or stop my current cards?",
        whatIsBody: es
          ? "<strong>¡Para nada!</strong> Tus tarjetas actuales siguen funcionando exactamente igual, tu puntaje de crédito no cambia ni un punto, y es 100% gratis. Solo impide que un extraño saque un préstamo o tarjeta nueva usando tu nombre."
          : "<strong>Not at all!</strong> Your existing credit cards keep working normally, your credit score is completely untouched, and it’s 100% free. It simply stops strangers from opening new loans in your name.",
        undoText: es
          ? "<strong>100% reversible:</strong> Levantar temporalmente (o quitar) un congelamiento en EE.UU. es gratis y toma menos de 5 minutos. También puedes apagar las alertas de APC Experian o desactivar el bloqueo de tu operadora cuando quieras cambiar de compañía."
          : "<strong>100% reversible:</strong> Temporarily lifting (or removing) a U.S. credit freeze is free and takes under 5 minutes. You can also turn off APC Experian alerts or unlock your carrier PIN anytime you switch phone providers.",
        ctaLabel: es ? "Ver mi Resumen Final →" : "See My Calm Finish →"
      },
      {
        id: "done",
        phase: es ? "¡Completado! • A tu Propio Ritmo" : "All Done! • At Your Own Pace",
        title: es ? "Respira hondo — diste pasos reales para protegerte" : "Take a proud breath — you took real steps today",
        body: es
          ? "Incluso si hoy solo completaste 1 o 2 pantallas y dejaste el resto para otra semana, ya estás mucho más protegido que antes. <strong>Dos hábitos sin esfuerzo desde hoy:</strong> (1) deja encendidas las actualizaciones automáticas en tu celular y computadora, y (2) recuerda que empresas reales como Microsoft o Apple <strong>nunca</strong> muestran avisos escandalosos pidiéndote llamar a un número por un “virus”."
          : "Even if you only completed 1 or 2 steps today and saved the rest for another week, you are already far safer than before. <strong>Two effortless habits from here:</strong> (1) leave automatic updates ON for your phone and computer, and (2) remember real companies like Microsoft or Apple <strong>never</strong> flash a loud virus pop-up telling you to call a phone number.",
        svg: svgCelebration(es),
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
    if (lbl) lbl.textContent = isEs() ? "Listo" : "Ready";
    if (btn) btn.textContent = isEs() ? "Iniciar Respiración Tranquila" : "Start Calm Breathing";
  }

  function startBreather() {
    stopBreather();
    breathRunning = true;
    const orb = document.getElementById("guidedBreathOrb");
    const lbl = document.getElementById("guidedBreathLabel");
    const btn = document.getElementById("guidedBreathStartBtn");
    if (btn) btn.textContent = isEs() ? "Detener" : "Pause";

    const phases = isEs()
      ? [
          { text: "Inhala…", cls: "inhale" },
          { text: "Sostén…", cls: "hold" },
          { text: "Exhala…", cls: "exhale" },
          { text: "Descansa…", cls: "rest" }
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
        if (lbl) lbl.textContent = isEs() ? "¡Muy bien!" : "Well done";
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
    const es = isEs();
    document.title = es
      ? "Guíame Paso a Paso — Plan Personal de Ciberseguridad"
      : "Guide Me Step-by-Step — Personal Cybersecurity Plan";
    const map = [
      ["guidedEyebrow", es ? "Modo Guiado Tranquilo • Un Paso Suave a la Vez" : "Calm Guided Mode • One Gentle Step at a Time"],
      ["guidedPageTitle", es ? "Guíame Paso a Paso para Proteger mi Vida Digital" : "Guide Me Through Securing My Digital Life"],
      ["guidedPageSub", es ? "Sin apuros, sin jerga y sin exámenes. Avanza a tu propio ritmo — puedes pausar, saltar, respirar 1 minuto o deshacer cualquier paso." : "No rush, no jargon, and no test. Move at your own pace — you can pause, skip, take a breather, or undo any step whenever you want."],
      ["guidedBreatherToggle", es ? "🌿 ¿Necesitas 1 minuto para respirar?" : "🌿 Need a 1-Minute Breather?"],
      ["guidedBreatherHeading", es ? "Toma una pausa tranquila de 1 minuto aquí mismo" : "Take a gentle 1-minute pause right here"],
      ["guidedBreatherDesc", es ? "Tu lugar está guardado. Sigue el círculo suave por unas respiraciones lentas — inhala 4 segundos, sostén 4, exhala 4, descansa 4 — y sigue solo cuando te sientas listo." : "Your spot is saved. Follow the soft circle for a few slow breaths — inhale 4 seconds, hold 4, exhale 4, rest 4 — then continue only when you feel ready."],
      ["guidedBreathCloseBtn", es ? "Ya estoy listo para seguir" : "I’m ready to continue"]
    ];
    map.forEach(([id, txt]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    });
    if (!breathRunning) {
      const lbl = document.getElementById("guidedBreathLabel");
      const btn = document.getElementById("guidedBreathStartBtn");
      if (lbl) lbl.textContent = es ? "Listo" : "Ready";
      if (btn) btn.textContent = es ? "Iniciar Respiración Tranquila" : "Start Calm Breathing";
    }
  }

  // ---------- RENDER CURRENT SCREEN ----------

  function render() {
    syncChromeLanguage();
    const stage = document.getElementById("guidedStage");
    if (!stage) return;

    const es = isEs();
    const steps = getSteps(es);
    const idx = Math.max(0, Math.min(state.step, steps.length - 1));
    const cur = steps[idx];

    const dotsHtml = steps.map((s, i) => {
      const cls = i === idx ? "active" : (state.done[s.id] ? "done" : "");
      return `<button type="button" class="guided-dot ${cls}" data-goto-step="${i}" aria-label="${es ? `Ir al paso ${i + 1}` : `Go to step ${i + 1}`}" ${i === idx ? 'aria-current="step"' : ""}></button>`;
    }).join("");

    const routerChoiceHtml = cur.hasRouterChoice ? `
      <div class="guided-choice-block" role="group" aria-label="${es ? "Elige tu tipo de router" : "Choose your router situation"}">
        <div class="guided-choice-label">${es ? "¿Cuál se parece a tu situación hoy?" : "Which sounds like your situation today?"}</div>
        <div class="guided-choice-grid">
          <button type="button" class="guided-choice-btn${state.routerPath === "isp" ? " active" : ""}" data-router-path="isp">
            <strong>${es ? "Uso el router de mi proveedor" : "Using my internet company’s router"}</strong>
            <span>${es ? "Tigo, +Móvil, Starlink u otro proveedor — asegurar el que ya tienes." : "Tigo, +Móvil, Starlink, Comcast, etc. — lock down what you have now."}</span>
          </button>
          <button type="button" class="guided-choice-btn${state.routerPath === "own" ? " active" : ""}" data-router-path="own">
            <strong>${es ? "Voy a conectar mi propio router nuevo" : "Setting up my own new router"}</strong>
            <span>${es ? "Ubiquiti UniFi, Firewalla u otro router propio." : "Ubiquiti UniFi, Firewalla, or another personal router."}</span>
          </button>
        </div>
      </div>
    ` : "";

    const ipChips = [
      { ip: "192.168.0.1", label: es ? "Tigo / Cable (192.168.0.1)" : "Tigo / Cable (192.168.0.1)" },
      { ip: "192.168.100.1", label: es ? "Fibra Huawei (192.168.100.1)" : "Huawei Fiber (192.168.100.1)" },
      { ip: "192.168.1.1", label: es ? "+Móvil / ZTE (192.168.1.1)" : "+Móvil / ZTE / Standard (192.168.1.1)" },
      { ip: "starlink", label: es ? "Starlink (App)" : "Starlink (Phone App)" }
    ];

    const ipPickerHtml = cur.hasIpPicker ? `
      <div class="guided-ip-picker" role="group" aria-label="${es ? "Elige la dirección típica de tu proveedor" : "Preview typical router addresses"}">
        <span class="guided-ip-label">${es ? "Prueba cómo se ve la dirección de tu proveedor:" : "Tap to preview your provider’s typical address:"}</span>
        <div class="guided-ip-chips">
          ${ipChips.map(c => `<button type="button" class="guided-ip-chip${state.selectedIp === c.ip ? " active" : ""}" data-ip-val="${c.ip}">${c.label}</button>`).join("")}
        </div>
      </div>
    ` : "";

    const creditSimCardsHtml = cur.hasCreditSimCards ? `
      <div class="guided-quick-cards" id="guidedCreditSimCards">
        <div class="guided-quick-card credit">
          <h3>${es ? "Tu Reporte de Crédito" : "Your Credit File"}</h3>
          <div class="guided-quick-sub">${es ? "EE.UU. (gratis — elige Security Freeze)" : "U.S. Credit (Free — pick Security Freeze)"}</div>
          <ul class="guided-quick-list">
            <li><a href="https://www.equifax.com/personal/credit-report-services/credit-freeze/" target="_blank" rel="noopener noreferrer">Equifax &nearr;</a> <span>1-888-298-0045</span></li>
            <li><a href="https://www.experian.com/freeze/center.html" target="_blank" rel="noopener noreferrer">Experian &nearr;</a> <span>1-888-397-3742</span></li>
            <li><a href="https://www.transunion.com/credit-freeze" target="_blank" rel="noopener noreferrer">TransUnion &nearr;</a> <span>1-800-916-8800</span></li>
          </ul>
          <div class="guided-quick-sub" style="margin-top:10px;">${es ? "Panamá (Alertas de crédito)" : "Panama (Credit Alerts)"}</div>
          <ul class="guided-quick-list">
            <li><a href="https://apcexperian.com" target="_blank" rel="noopener noreferrer">APC Experian &nearr;</a> <span>+507 261-8161</span></li>
          </ul>
        </div>

        <div class="guided-quick-card mobile">
          <h3>${es ? "Tu Número Celular" : "Your Mobile Number"}</h3>
          <div class="guided-quick-sub">${es ? "Operadoras en EE.UU. (en tu app)" : "U.S. Carriers (in your carrier app)"}</div>
          <ul class="guided-quick-list">
            <li><strong>Verizon:</strong> <span>${es ? "Activar Number Lock" : "Turn ON Number Lock"}</span></li>
            <li><strong>AT&amp;T:</strong> <span>${es ? "Activar Wireless Account Lock" : "Turn ON Account Lock / Transfer PIN"}</span></li>
            <li><strong>T-Mobile:</strong> <span>${es ? "Activar Block SIM Changes" : "Turn ON Block SIM Changes"}</span></li>
          </ul>
          <div class="guided-quick-sub" style="margin-top:10px;">${es ? "Panamá (chat, app o sucursal con cédula)" : "Panama (app chat or branch with ID)"}</div>
          <ul class="guided-quick-list">
            <li><strong>Tigo / +Móvil:</strong> <span>${es ? "Pedir PIN de seguridad / bloqueo de cambio de SIM" : "Ask for Account Security PIN / SIM-change lock"}</span></li>
          </ul>
        </div>
      </div>
      <p class="guided-quick-more">${es
        ? "¿Quieres más detalles después? Siempre puedes abrir <a href='identity-defense.html'>Guía 5: Bloqueo de Crédito y SIM</a> cuando quieras."
        : "Want deeper details later? You can always check <a href='identity-defense.html'>Guide 5: Credit Freeze &amp; SIM Defense</a> anytime."}</p>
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
          <span>${es ? "&#128737; ¿Cometiste un error o te arrepentiste? Cómo deshacer este paso" : "&#128737; Made a mistake or want to undo? How to roll back this step"}</span>
          <span class="chevron" aria-hidden="true">&#9656;</span>
        </summary>
        <div class="guided-undo-body">${cur.undoText}</div>
      </details>
    ` : "";

    const completedCount = Object.keys(state.done).length;
    const actionStepTotal = steps.length - 1;
    const footerHtml = cur.isFinal
      ? `
        <div class="guided-final-summary">
          <p>${es
            ? `Completaste <strong>${completedCount}</strong> de ${actionStepTotal} pasos guiados en esta sesión. Puedes volver cuando quieras y retomar cualquier paso sin presión.`
            : `You completed <strong>${completedCount}</strong> of ${actionStepTotal} guided steps so far. Come back anytime to do another piece whenever you feel up to it.`}</p>
          <div class="guided-final-actions">
            <a class="guided-next-btn" href="overview.html">${es ? "Ir al Resumen del Plan →" : "Go to Plan Overview →"}</a>
            <button type="button" class="guided-back-btn" id="guidedRestartBtn">${es ? "↺ Empezar de Nuevo desde el Paso 1" : "↺ Review Again from Step 1"}</button>
          </div>
        </div>
      `
      : `
        <div class="guided-nav-row">
          <div class="guided-nav-left">
            <button type="button" class="guided-back-btn" id="guidedBackBtn" ${idx === 0 ? "hidden" : ""}>${es ? "← Paso anterior" : "← Back"}</button>
            <button type="button" class="guided-skip-btn" id="guidedSkipBtn">${es ? "Saltar por ahora" : "Skip for now"}</button>
          </div>
          <button type="button" class="guided-next-btn" id="guidedNextBtn">${cur.ctaLabel}</button>
        </div>
      `;

    stage.innerHTML = `
      <article class="guided-card">
        <div class="guided-card-top">
          <span class="guided-phase-pill">${cur.phase}</span>
          <span class="guided-step-count">${es ? `Paso ${idx + 1} de ${steps.length}` : `Step ${idx + 1} of ${steps.length}`}</span>
        </div>

        <div class="guided-dots-row" aria-label="${es ? "Progreso de pasos" : "Step progress"}">${dotsHtml}</div>

        <h2 class="guided-card-title">${cur.title}</h2>
        <p class="guided-card-body">${cur.body}</p>

        ${ipPickerHtml}

        <div class="guided-art-frame">${cur.svg}</div>

        ${routerChoiceHtml}
        ${creditSimCardsHtml}
        ${whatIsHtml}
        ${undoHtml}
        ${footerHtml}

        <p class="guided-reassurance">${es
          ? "Tu avance se guarda automáticamente solo en tu navegador — si cierras esta ventana, mañana continuarás exactamente aquí."
          : "Your spot saves automatically in your own browser — if you close this tab, you can pick up right here tomorrow."}</p>
      </article>
    `;

    // Bind interactive controls
    stage.querySelectorAll("[data-goto-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.step = Number(btn.dataset.gotoStep);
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

    stage.querySelector("#guidedBackBtn")?.addEventListener("click", () => {
      if (state.step > 0) {
        state.step--;
        saveState(state);
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    stage.querySelector("#guidedSkipBtn")?.addEventListener("click", () => {
      if (state.step < steps.length - 1) {
        state.step++;
        saveState(state);
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    stage.querySelector("#guidedNextBtn")?.addEventListener("click", () => {
      state.done[cur.id] = true;
      if (state.step < steps.length - 1) {
        state.step++;
      }
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    stage.querySelector("#guidedRestartBtn")?.addEventListener("click", () => {
      state.step = 0;
      saveState(state);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Bind inline breather toggle
  const breatherBtn = document.getElementById("guidedBreatherToggle");
  const breatherPanel = document.getElementById("guidedBreatherPanel");
  const startBtn = document.getElementById("guidedBreathStartBtn");
  const closeBtn = document.getElementById("guidedBreathCloseBtn");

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
