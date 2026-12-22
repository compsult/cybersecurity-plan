// Trilingual (EN / Panamanian ES / DE) visual awareness page:
// Bank Deposit Insurance (FDIC / CDIC) vs. Individual Account Fraud Reimbursement
(function () {
  const COUNTRY_KEY = "cyber_bank_country_v1";
  let countryGlobalBound = false;

  const US_FLAG_SVG = `<svg class="bp-flag" width="24" height="16" viewBox="0 0 36 24" aria-hidden="true">
    <rect width="36" height="24" rx="2.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
    <rect y="0" width="36" height="2.4" fill="#b22234"/>
    <rect y="4.8" width="36" height="2.4" fill="#b22234"/>
    <rect y="9.6" width="36" height="2.4" fill="#b22234"/>
    <rect y="14.4" width="36" height="2.4" fill="#b22234"/>
    <rect y="19.2" width="36" height="2.4" fill="#b22234"/>
    <rect x="0" y="0" width="16" height="12.5" fill="#3c3b6e"/>
    <circle cx="4" cy="3.5" r="0.9" fill="#ffffff"/><circle cx="8" cy="3.5" r="0.9" fill="#ffffff"/><circle cx="12" cy="3.5" r="0.9" fill="#ffffff"/>
    <circle cx="6" cy="6.4" r="0.9" fill="#ffffff"/><circle cx="10" cy="6.4" r="0.9" fill="#ffffff"/>
    <circle cx="4" cy="9.3" r="0.9" fill="#ffffff"/><circle cx="8" cy="9.3" r="0.9" fill="#ffffff"/><circle cx="12" cy="9.3" r="0.9" fill="#ffffff"/>
  </svg>`;

  const CANADA_FLAG_SVG = `<svg class="bp-flag" width="24" height="16" viewBox="0 0 36 24" aria-hidden="true">
    <rect width="36" height="24" rx="2.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
    <rect x="0" y="0" width="9" height="24" rx="2" fill="#d80621"/>
    <rect x="27" y="0" width="9" height="24" rx="2" fill="#d80621"/>
    <rect x="7" y="0" width="2" height="24" fill="#d80621"/>
    <rect x="27" y="0" width="2" height="24" fill="#d80621"/>
    <path d="M18 4.2 L19.4 8.2 L21.7 7.3 L20.9 10.6 L23.5 10.1 L22.4 11.7 L23.8 12.6 L20.5 14.3 L21.1 16 L18.6 15.5 L18.6 19.6 L17.4 19.6 L17.4 15.5 L14.9 16 L15.5 14.3 L12.2 12.6 L13.6 11.7 L12.5 10.1 L15.1 10.6 L14.3 7.3 L16.6 8.2 Z" fill="#d80621"/>
  </svg>`;

  const PANAMA_FLAG_SVG = `<svg class="bp-flag" width="24" height="16" viewBox="0 0 36 24" aria-hidden="true">
    <rect width="36" height="24" rx="2.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
    <rect x="18" y="0" width="18" height="12" fill="#d21034"/>
    <rect x="0" y="12" width="18" height="12" fill="#005293"/>
    <polygon points="9,2.6 10.1,5.6 13.2,5.6 10.7,7.4 11.6,10.3 9,8.5 6.4,10.3 7.3,7.4 4.8,5.6 7.9,5.6" fill="#005293"/>
    <polygon points="27,13.6 28.1,16.6 31.2,16.6 28.7,18.4 29.6,21.3 27,19.5 24.4,21.3 25.3,18.4 22.8,16.6 25.9,16.6" fill="#d21034"/>
  </svg>`;

  const ALL_COUNTRIES_SVG = `<svg class="bp-flag" width="22" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5"/>
    <line x1="2.5" y1="12" x2="21.5" y2="12"/>
    <path d="M12 2.5a14 14 0 0 1 0 19a14 14 0 0 1 0-19"/>
  </svg>`;

  function getCountry() {
    try {
      const saved = localStorage.getItem(COUNTRY_KEY);
      if (saved === "us" || saved === "ca" || saved === "pa" || saved === "all") return saved;
    } catch (e) {}
    return "us";
  }

  function setCountry(code) {
    try { localStorage.setItem(COUNTRY_KEY, code); } catch (e) {}
  }

  function getCountriesData() {
    return [
      {
        code: "us",
        name: t3("United States", "Estados Unidos", "USA"),
        tag: "FDIC + Regulation E",
        sub: t3("FDIC ($250k) & Federal Reg E", "FDIC ($250k) y Regulación E", "FDIC (250k $) & US Regulation E"),
        flag: US_FLAG_SVG,
        rules: [
          {
            tone: "safe",
            title: t3("Bank Insolvency (Always Covered)", "Quiebra del Banco (Siempre Cubierto)", "Bankinsolvenz (Immer abgedeckt)"),
            body: t3(
              "<strong>FDIC</strong> insures up to <strong>$250,000</strong> per depositor and ownership category &mdash; even if the bank fails because of a cyberattack. Personal passwords or MFA can never void FDIC.",
              "<strong>FDIC</strong> asegura hasta <strong>$250,000</strong> por depositante y categoría &mdash; incluso si el banco quiebra por un ciberataque. Tus contraseñas o el uso de 2FA nunca anulan FDIC.",
              "Die <strong>FDIC</strong> sichert bis zu <strong>250.000 $</strong> je Einleger und Kategorie &mdash; selbst wenn die Bank durch einen Cyberangriff insolvent wird. Passwörter oder MFA hebeln FDIC niemals aus."
            )
          },
          {
            tone: "safe",
            title: t3("Does Password Reuse or Missing MFA Void Regulation E? No.", "¿Anula la Regulación E Repetir Claves o No Tener MFA? No.", "Hebeln gleiche Passwörter oder fehlendes MFA Reg E aus? Nein."),
            body: t3(
              "Under federal <strong>Regulation E (12 CFR &sect; 1005.6)</strong>, consumer negligence cannot be used by a bank to void protection or raise your liability on an <em>unauthorized</em> electronic transfer &mdash; and banks cannot contract around this federal rule.",
              "Bajo la <strong>Regulación E federal (12 CFR &sect; 1005.6)</strong>, la negligencia del consumidor no puede usarse para anular tus derechos ni subir tu límite en transferencias electrónicas <em>no autorizadas</em> &mdash; los bancos no pueden anular esta regla por contrato.",
              "Laut US-Bundesrecht <strong>Regulation E (12 CFR &sect; 1005.6)</strong> darf Verbraucher-Fahrlässigkeit bei <em>unbefugten</em> elektronischen Überweisungen nicht genutzt werden, um Ihren Schutz aufzuheben oder Ihre Haftung zu erhöhen."
            )
          },
          {
            tone: "warn",
            title: t3("What DOES Put Your Money at Risk in the U.S.", "Qué SÍ Pone en Riesgo Tu Dinero en EE.UU.", "Was Ihr Geld in den USA WIRKLICH gefährdet"),
            body: t3(
              "(1) <strong>Reporting slowly:</strong> within <strong>2 business days</strong> = $50 max loss; within 60 days of your statement = $500 max; after 60 days = potentially unlimited. (2) Being tricked into <strong>sending a wire or Zelle yourself</strong> (banks often deny refunds). (3) <strong>Business accounts</strong>, which are not covered by consumer Regulation E.",
              "(1) <strong>Reportar tarde:</strong> dentro de <strong>2 días hábiles</strong> = $50 máx.; hasta 60 días del estado = $500 máx.; después de 60 días = potencialmente ilimitado. (2) Ser engañado para <strong>enviar tú mismo un giro o Zelle</strong> (suelen rechazar reembolsos). (3) <strong>Cuentas comerciales</strong>, que no tienen Regulación E.",
              "(1) <strong>Spätes Melden:</strong> innerhalb von <strong>2 Werktagen</strong> = max. 50 $; innerhalb von 60 Tagen ab Kontoauszug = max. 500 $; danach potenziell unbegrenzt. (2) Selbst veranlasste Betrugs-Überweisungen (<strong>Wire / Zelle</strong>). (3) <strong>Geschäftskonten</strong> (nicht durch Verbraucher-Reg E geschützt)."
            )
          }
        ]
      },
      {
        code: "ca",
        name: t3("Canada", "Canadá", "Kanada"),
        tag: t3("CDIC + Online Security Guarantee", "CDIC + Garantía Bancaria", "CDIC + Sicherheitsgarantie"),
        sub: t3("CDIC ($100k) & Bank Guarantees", "CDIC ($100k) y Garantías Bancarias", "CDIC (100k $) & Bankgarantien"),
        flag: CANADA_FLAG_SVG,
        rules: [
          {
            tone: "safe",
            title: t3("Bank Insolvency (Always Covered)", "Quiebra del Banco (Siempre Cubierto)", "Bankinsolvenz (Immer abgedeckt)"),
            body: t3(
              "<strong>CDIC</strong> insures up to <strong>$100,000</strong> per insured deposit category at member banks &mdash; including if a cyberattack collapses the bank. Personal password or MFA habits can never void CDIC.",
              "<strong>CDIC</strong> asegura hasta <strong>$100,000</strong> por categoría asegurada en bancos miembros &mdash; incluso si un ciberataque tumba el banco. Tus claves o 2FA nunca anulan CDIC.",
              "Die <strong>CDIC</strong> sichert bis zu <strong>100.000 $</strong> je Kategorie bei Mitgliedsbanken &mdash; auch wenn ein Cyberangriff die Bank zerstört. Persönliche Passwörter oder MFA hebeln CDIC niemals aus."
            )
          },
          {
            tone: "warn",
            title: t3("What CAN Void Individual Fraud Reimbursement", "Qué SÍ Puede Anular Tu Reembolso por Fraude", "Was individuelle Erstattungen gefährden KANN"),
            body: t3(
              "Individual account theft is governed by each bank’s contractual <strong>Online Security Guarantee</strong> (not CDIC). <strong>Reusing passwords</strong> across websites, sharing codes/PINs, or <strong>neglecting to enable available MFA</strong> can violate your Electronic Access Agreement and lead to a denied claim.",
              "El robo individual se rige por la <strong>Garantía de Seguridad en Línea</strong> contractual de tu banco (no CDIC). <strong>Reutilizar contraseñas</strong>, compartir códigos/PINs o <strong>no activar el MFA disponible</strong> puede incumplir tu contrato y causar el rechazo del reclamo.",
              "Individueller Kontodiebstahl fällt unter die vertragliche <strong>Online-Sicherheitsgarantie</strong> Ihrer Bank (nicht CDIC). <strong>Wiederverwendete Passwörter</strong>, geteilte Codes/PINs oder <strong>nicht aktiviertes MFA</strong> können gegen den Vertrag verstoßen und zu Ablehnungen führen."
            )
          },
          {
            tone: "safe",
            title: t3("What Generally Does NOT Void Your Guarantee", "Qué Normalmente NO Anula Tu Garantía", "Was Ihren Schutz in der Regel NICHT aufhebt"),
            body: t3(
              "A hidden <strong>home router takeover or DNS hijacking</strong> (where you acted reasonably and were not negligent) generally does <strong>not</strong> void your bank’s Online Security Guarantee &mdash; provided you <strong>report the unauthorized activity promptly</strong>.",
              "Un <strong>secuestro oculto de tu router o de DNS</strong> (donde actuaste de forma razonable y sin negligencia) generalmente <strong>no</strong> anula la garantía de tu banco &mdash; siempre que <strong>reportes el movimiento de inmediato</strong>.",
              "Eine unbemerkte <strong>Heimrouter-Übernahme oder DNS-Umleitung</strong> (ohne Fahrlässigkeit Ihrerseits) hebt die Sicherheitsgarantie in der Regel <strong>nicht</strong> auf &mdash; vorausgesetzt, Sie <strong>melden den Vorfall sofort</strong>."
            )
          }
        ]
      },
      {
        code: "pa",
        name: t3("Panama", "Panamá", "Panama"),
        tag: t3("Expat & Local Note", "Nota Local / Expats", "Expat- & Lokal-Hinweis"),
        sub: t3("No government deposit insurance", "Sin seguro estatal de depósitos", "Keine staatliche Einlagensicherung"),
        flag: PANAMA_FLAG_SVG,
        rules: [
          {
            tone: "warn",
            title: t3("No Government Deposit Insurance", "Sin Seguro Estatal de Depósitos", "Keine staatliche Einlagensicherung"),
            body: t3(
              "Panama does <strong>not</strong> have an FDIC- or CDIC-style government deposit insurance agency covering balances if a local bank becomes insolvent.",
              "Panamá <strong>no</strong> cuenta con una entidad estatal tipo FDIC o CDIC que cubra los saldos si un banco local se vuelve insolvente.",
              "Panama besitzt <strong>keine staatliche Einlagensicherung</strong> vergleichbar mit FDIC oder CDIC für den Fall einer Bankinsolvenz."
            )
          },
          {
            tone: "info",
            title: t3("Individual Account Fraud Disputes", "Disputas por Fraude en Cuentas Personales", "Individuelle Betrugsfälle"),
            body: t3(
              "Unauthorized transfers are investigated case-by-case under each bank’s own policies and local banking rules &mdash; and resolving disputes can take time.",
              "Las transferencias no autorizadas se investigan caso por caso según la política de cada banco y las normas locales &mdash; y resolver disputas puede tomar tiempo.",
              "Unbefugte Abbuchungen werden von jeder Bank einzeln nach eigenen Richtlinien geprüft &mdash; Streitfälle können Zeit in Anspruch nehmen."
            )
          },
          {
            tone: "safe",
            title: t3("Best Calm Safeguard in Panama", "Mejor Protección Tranquila en Panamá", "Bester ruhiger Schutz in Panama"),
            body: t3(
              "Use unique password-vault logins, strong 2FA, instant SMS/app transaction alerts, and split your savings/checking across <strong>at least 2 independent banks</strong> (plus your U.S./Canadian home bank if you are an expat).",
              "Usa claves únicas en bóveda, 2FA fuerte, alertas instantáneas por app/SMS y divide tus fondos entre <strong>al menos 2 bancos independientes</strong> (además de tu banco de origen si eres expat).",
              "Nutzen Sie einzigartige Tresor-Passwörter, starkes 2FA, sofortige Umsatz-Warnungen und teilen Sie Ihr Guthaben auf <strong>mindestens 2 unabhängige Banken</strong> auf (plus Ihre Heimatbank als Expat)."
            )
          }
        ]
      }
    ];
  }

  function renderCountryCard(country) {
    const itemsHtml = country.rules.map(r => `
      <div class="bp-rule-item ${r.tone}">
        <div class="bp-rule-title">${r.title}</div>
        <p class="bp-rule-body">${r.body}</p>
      </div>
    `).join("");
    return `
      <article class="bp-country-panel" data-country-panel="${country.code}">
        <div class="bp-country-panel-head">
          <div class="bp-country-panel-title">
            ${country.flag}
            <h3>${country.name}</h3>
          </div>
          <span class="bp-tag bp-tag-lg">${country.tag}</span>
        </div>
        <div class="bp-rules-stack">
          ${itemsHtml}
        </div>
      </article>
    `;
  }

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

  function svgTwoUmbrellas() {
    return `
      <svg class="bp-svg" viewBox="0 0 640 300" role="img" aria-label="${t3(
        "Friendly side-by-side diagram showing two different umbrellas: Deposit Insurance (FDIC/CDIC) covers bank collapse, while Individual Account Theft uses completely different fraud rules",
        "Diagrama amigable con dos paraguas distintos: el Seguro de Depósitos (FDIC/CDIC) cubre quiebra del banco, mientras el robo de cuenta individual usa reglas distintas de fraude",
        "Freundliche Grafik mit zwei verschiedenen Schirmen: Einlagensicherung (FDIC/CDIC) schützt bei Bankpleite, während individueller Kontodiebstahl völlig anderen Betrugsregeln folgt"
      )}">
        <defs>
          <linearGradient id="bpBg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0fdf4"/>
            <stop offset="100%" stop-color="#fffbeb"/>
          </linearGradient>
        </defs>
        <rect width="640" height="300" rx="18" fill="url(#bpBg1)"/>

        <!-- LEFT CARD: DEPOSIT INSURANCE (FDIC / CDIC) -->
        <rect x="20" y="20" width="290" height="260" rx="16" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>
        <rect x="34" y="34" width="262" height="32" rx="10" fill="#dcfce7"/>
        <text x="165" y="55" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">${t3("UMBRELLA #1: DEPOSIT INSURANCE", "PARAGUAS #1: SEGURO DE DEPÓSITOS", "SCHIRM #1: EINLAGENSICHERUNG")}</text>

        <!-- Friendly Green Umbrella Canopy + Handle -->
        <path d="M 105 118 A 60 40 0 0 1 225 118 Z" fill="#16a34a"/>
        <line x1="165" y1="118" x2="165" y2="148" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
        <path d="M 165 148 A 8 8 0 0 1 149 148" fill="none" stroke="#15803d" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Mini Bank Building under umbrella -->
        <polygon points="165,124 134,138 196,138" fill="#dbeafe" stroke="#1e40af" stroke-width="1.8"/>
        <rect x="140" y="138" width="50" height="28" rx="3" fill="#ffffff" stroke="#1e40af" stroke-width="1.8"/>
        <line x1="152" y1="142" x2="152" y2="162" stroke="#2563eb" stroke-width="3"/>
        <line x1="165" y1="142" x2="165" y2="162" stroke="#2563eb" stroke-width="3"/>
        <line x1="178" y1="142" x2="178" y2="162" stroke="#2563eb" stroke-width="3"/>

        <text x="165" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${t3("Bank Collapses / Fails", "Si el Banco Quiebra", "Wenn die Bank pleitegeht")}</text>
        <text x="165" y="205" text-anchor="middle" font-size="11" fill="#475569">${t3("(Even if caused by a cyberattack!)", "(¡Incluso por un ciberataque!)", "(Selbst durch einen Cyberangriff!)")}</text>

        <rect x="36" y="218" width="258" height="48" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.6"/>
        <text x="165" y="238" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">${t3("✓ FDIC ($250k US) / CDIC ($100k CA)", "✓ FDIC ($250k EE.UU.) / CDIC ($100k CA)", "✓ FDIC (250k $) / CDIC (100k $ CA)")}</text>
        <text x="165" y="255" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${t3("Passwords or MFA can NEVER void this", "Tus claves o 2FA NUNCA anulan esto", "Passwörter/MFA hebeln dies NIE aus")}</text>

        <!-- RIGHT CARD: INDIVIDUAL ACCOUNT THEFT -->
        <rect x="330" y="20" width="290" height="260" rx="16" fill="#ffffff" stroke="#d97706" stroke-width="2.4"/>
        <rect x="344" y="34" width="262" height="32" rx="10" fill="#fef3c7"/>
        <text x="475" y="55" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">${t3("UMBRELLA #2: FRAUD RULES", "PARAGUAS #2: REGLAS DE FRAUDE", "SCHIRM #2: BETRUGSREGELN")}</text>

        <!-- Amber/Blue Umbrella + Laptop/Card -->
        <path d="M 415 118 A 60 40 0 0 1 535 118 Z" fill="#d97706"/>
        <line x1="475" y1="118" x2="475" y2="148" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
        <rect x="442" y="130" width="66" height="40" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
        <rect x="450" y="140" width="24" height="10" rx="2" fill="#f59e0b"/>
        <line x1="450" y1="158" x2="498" y2="158" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>

        <text x="475" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${t3("Your Account Is Drained", "Roban Tu Cuenta Personal", "Ihr eigenes Konto wird geleert")}</text>
        <text x="475" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">${t3("Your BANK pays (not FDIC / CDIC)", "Paga TU BANCO (no FDIC / CDIC)", "Ihre BANK zahlt (nicht FDIC/CDIC)")}</text>

        <rect x="346" y="218" width="258" height="48" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
        <text x="475" y="238" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">${t3("US: Reg E covers theft (report fast!)", "EE.UU.: Reg E cubre robo (¡avisa rápido!)", "USA: Reg E schützt (schnell melden!)")}</text>
        <text x="475" y="255" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">${t3("CA: Bank Guarantee (unique pwd + MFA)", "CA: Garantía Bancaria (clave única + MFA)", "CA: Bankgarantie (Einzel-Passwort + MFA)")}</text>
      </svg>`;
  }

  function svgFourTraps() {
    return `
      <svg class="bp-svg" viewBox="0 0 640 296" role="img" aria-label="${t3(
        "Friendly 4-part diagram showing four real-world traps that can leave bank customers unprotected and the simple calm habit that prevents each one",
        "Diagrama amigable en 4 partes mostrando las cuatro trampas reales que pueden dejarte sin reembolso y el hábito sencillo que evita cada una",
        "Freundliche 4-Teile-Grafik: vier reale Fallen, die den Bankschutz gefährden, und die einfache Lösung für jede davon"
      )}">
        <rect width="640" height="296" rx="18" fill="#f8fafc"/>

        <!-- Tile 1: Canada Password Reuse / No MFA -->
        <rect x="20" y="20" width="290" height="122" rx="14" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
        <rect x="34" y="32" width="112" height="22" rx="11" fill="#fef3c7"/>
        <text x="90" y="47" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">${t3("TRAP 1 • CANADA", "TRAMPA 1 • CANADÁ", "FALLE 1 • KANADA")}</text>
        <text x="34" y="74" font-size="13" font-weight="800" fill="#0f172a">${t3("Reused Password or No MFA", "Clave Repetida o Sin MFA", "Gleiches Passwort / Kein MFA")}</text>
        <text x="34" y="92" font-size="11" fill="#475569">${t3("Can void your bank's Security Guarantee", "Puede anular la Garantía de tu banco", "Kann die Bankgarantie gefährden")}</text>
        <rect x="34" y="104" width="262" height="26" rx="8" fill="#f0fdf4" stroke="#86efac"/>
        <text x="165" y="121" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("✓ Fix: Unique Vault Password + 2FA", "✓ Solución: Clave Única + 2FA", "✓ Lösung: Tresor-Passwort + 2FA")}</text>

        <!-- Tile 2: U.S. Waiting Too Long -->
        <rect x="330" y="20" width="290" height="122" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
        <rect x="344" y="32" width="126" height="22" rx="11" fill="#dbeafe"/>
        <text x="407" y="47" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">${t3("TRAP 2 • U.S. CLOCK", "TRAMPA 2 • RELOJ EE.UU.", "FALLE 2 • US-FRIST")}</text>
        <text x="344" y="74" font-size="13" font-weight="800" fill="#0f172a">${t3("Reporting Too Late (Reg E)", "Reportar Muy Tarde (Reg E)", "Zu spät melden (Reg E)")}</text>
        <text x="344" y="92" font-size="11" fill="#475569">${t3("2 days = $50 · 60d = $500 · >60d = Unlimited", "2 días = $50 · 60d = $500 · >60d = Ilimitado", "2 T. = 50 $ · 60 T. = 500 $ · >60 T. = Offen")}</text>
        <rect x="344" y="104" width="262" height="26" rx="8" fill="#f0fdf4" stroke="#86efac"/>
        <text x="475" y="121" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("✓ Fix: Turn ON Instant Bank Alerts", "✓ Solución: Activar Alertas Bancarias", "✓ Lösung: Sofort-Benachrichtigungen")}</text>

        <!-- Tile 3: Authorized Push Scam -->
        <rect x="20" y="154" width="290" height="122" rx="14" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
        <rect x="34" y="166" width="150" height="22" rx="11" fill="#fee2e2"/>
        <text x="109" y="181" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">${t3("TRAP 3 • US & CANADA", "TRAMPA 3 • EE.UU. Y CA", "FALLE 3 • USA & KANADA")}</text>
        <text x="34" y="208" font-size="13" font-weight="800" fill="#0f172a">${t3("Sending a Scam Wire / Zelle", "Enviar Tú un Giro o Zelle Falso", "Selbst überwiesen (Betrug)")}</text>
        <text x="34" y="226" font-size="11" fill="#475569">${t3("If YOU press Send, banks often deny refunds", "Si TÚ envías el dinero, suelen rechazarlo", "Selbst ausgelöst = oft keine Erstattung")}</text>
        <rect x="34" y="238" width="262" height="26" rx="8" fill="#f0fdf4" stroke="#86efac"/>
        <text x="165" y="255" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("✓ Fix: Pause 10s • Call Back of Card", "✓ Solución: Pausa 10s • Llama al Banco", "✓ Lösung: 10s Pause • Bank anrufen")}</text>

        <!-- Tile 4: Panama & Business Accounts -->
        <rect x="330" y="154" width="290" height="122" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
        <rect x="344" y="166" width="174" height="22" rx="11" fill="#f3e8ff"/>
        <text x="431" y="181" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6d28d9">${t3("TRAP 4 • PANAMA & BUSINESS", "TRAMPA 4 • PANAMÁ / NEGOCIO", "FALLE 4 • PANAMA / FIRMA")}</text>
        <text x="344" y="208" font-size="13" font-weight="800" fill="#0f172a">${t3("No FDIC/CDIC or No Reg E", "Sin Seguro Estatal o Reg E", "Kein FDIC/CDIC / Kein Reg E")}</text>
        <text x="344" y="226" font-size="11" fill="#475569">${t3("Panama has no FDIC; business ≠ consumer", "Panamá no tiene FDIC; empresas sin Reg E", "Panama ohne FDIC; Firmen ohne Reg E")}</text>
        <rect x="344" y="238" width="262" height="26" rx="8" fill="#f0fdf4" stroke="#86efac"/>
        <text x="475" y="255" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">${t3("✓ Fix: Split Across 2 Banks + Strong 2FA", "✓ Solución: 2 Bancos + 2FA Fuerte", "✓ Lösung: 2 Banken + Starkes 2FA")}</text>
      </svg>`;
  }

  function render() {
    const app = document.getElementById("bankProtectionApp");
    if (!app) return;

    document.title = t3(
      "Bank Insurance vs. Fraud Protection — Personal Cybersecurity Plan",
      "Seguro Bancario vs. Protección contra Fraude — Plan Personal de Ciberseguridad",
      "Bankversicherung vs. Betrugsschutz — Persönlicher Cybersicherheitsplan"
    );

    const curCountry = getCountry();
    const countries = getCountriesData();
    const activeCountryObj = countries.find(c => c.code === curCountry);
    const allLabel = t3("All 3 Countries (Compare)", "Los 3 Países (Comparar)", "Alle 3 Länder (Vergleich)");
    const allSub = t3("U.S., Canada & Panama stacked", "EE.UU., Canadá y Panamá juntos", "USA, Kanada & Panama untereinander");

    const activeBtnFlag = activeCountryObj ? activeCountryObj.flag : ALL_COUNTRIES_SVG;
    const activeBtnLabel = activeCountryObj ? activeCountryObj.name : allLabel;

    const dropdownOptionsHtml = countries.map(c => {
      const isAct = c.code === curCountry;
      return `
        <button type="button" class="bp-country-option${isAct ? " active" : ""}" role="menuitemradio" aria-checked="${isAct}" data-country="${c.code}">
          ${c.flag}
          <span class="bp-country-opt-text"><span>${c.name}</span><span class="bp-country-opt-sub">${c.sub}</span></span>
          <span class="bp-country-opt-check" aria-hidden="true">${isAct ? "&#10003;" : ""}</span>
        </button>
      `;
    }).join("") + `
      <button type="button" class="bp-country-option${curCountry === "all" ? " active" : ""}" role="menuitemradio" aria-checked="${curCountry === "all"}" data-country="all">
        ${ALL_COUNTRIES_SVG}
        <span class="bp-country-opt-text"><span>${allLabel}</span><span class="bp-country-opt-sub">${allSub}</span></span>
        <span class="bp-country-opt-check" aria-hidden="true">${curCountry === "all" ? "&#10003;" : ""}</span>
      </button>
    `;

    const visiblePanelsHtml = curCountry === "all"
      ? countries.map(renderCountryCard).join("")
      : renderCountryCard(activeCountryObj || countries[0]);

    app.innerHTML = `
      <header class="top-bar bp-top-bar">
        <div class="bp-top-row">
          <div>
            <div class="eyebrow">${t3("Financial &amp; Legal Awareness &bull; U.S., Canada &amp; Panama", "Conciencia Financiera y Legal &bull; EE.UU., Canadá y Panamá", "Finanz- &amp; Rechtswissen &bull; USA, Kanada &amp; Panama")}</div>
            <h1>${t3("Bank Insurance vs. Fraud Protection", "Seguro Bancario vs. Protección contra Fraude", "Bankversicherung vs. Betrugsschutz")}</h1>
          </div>
          <div class="actions">
            <a class="calm-inline-pill" href="you-can-do-this.html" data-calm-link="true"><span aria-hidden="true">&#127807;</span> ${t3("Calm Reset", "Pausa Tranquila", "Kurze Pause")}</a>
            <button type="button" class="primary" onclick="window.print()">${t3("Print / Save PDF", "Imprimir / Guardar PDF", "Drucken / PDF")}</button>
          </div>
        </div>
        <p class="subtitle bp-subtitle-full">${t3(
          "A common surprise in personal cybersecurity: <strong>government deposit insurance (FDIC / CDIC) only covers bank failure &mdash; not individual account theft.</strong> The reassuring news: if hackers ever steal from your account, <strong>your bank</strong> normally reimburses you under separate fraud rules &mdash; as long as you know a few key caveats and simple habits.",
          "Una sorpresa muy común en ciberseguridad: <strong>el seguro estatal de depósitos (FDIC / CDIC) solo cubre la quiebra del banco &mdash; no el robo individual de tu cuenta.</strong> La buena noticia: si alguien roba de tu cuenta, normalmente <strong>tu propio banco</strong> te reembolsa bajo reglas distintas de fraude &mdash; siempre que conozcas algunos detalles clave y hábitos sencillos.",
          "Eine häufige Überraschung: <strong>Die staatliche Einlagensicherung (FDIC / CDIC) schützt nur bei einer Bankpleite &mdash; nicht bei individuellem Kontodiebstahl.</strong> Die beruhigende Nachricht: Bei unbefugtem Diebstahl erstattet normalerweise <strong>Ihre eigene Bank</strong> den Schaden nach gesonderten Betrugsregeln &mdash; wenn Sie einige wichtige Bedingungen und ruhige Gewohnheiten kennen."
        )}</p>
      </header>

      <div class="section-title">${t3("1. Two Completely Different Umbrellas", "1. Dos Paraguas Completamente Distintos", "1. Zwei völlig verschiedene Schutzschirme")}</div>
      <div class="bp-svg-frame">${svgTwoUmbrellas()}</div>

      <section class="compare bp-compare-grid" style="margin-top:12px;">
        <details class="risk-card low bp-compare-drawer" id="bpBankFailsDrawer">
          <summary class="bp-compare-summary">
            <span class="bp-compare-head">
              <span class="badge">${t3("Always Covered (US &amp; Canada)", "Siempre Cubierto (EE.UU. y Canadá)", "Immer abgedeckt (USA &amp; Kanada)")}</span>
              <h2>${t3("If the Bank Itself Is Hacked &amp; Collapses", "Si el Propio Banco Es Hackeado y Quiebra", "Wenn die Bank selbst gehackt wird &amp; pleitegeht")}</h2>
            </span>
            <span class="chevron" aria-hidden="true">&#9656;</span>
          </summary>
          <div class="bp-compare-body">
            <p>${t3(
              "If a catastrophic cyberattack ever makes a member bank fail or become insolvent, <strong>FDIC</strong> (U.S., up to $250,000 per category) and <strong>CDIC</strong> (Canada, up to $100,000 per category) step in automatically. <strong>Your personal passwords or MFA settings can never void FDIC or CDIC.</strong>",
              "Si un ciberataque catastrófico hace que un banco miembro quiebre o sea insolvente, <strong>FDIC</strong> (EE.UU., hasta $250,000 por categoría) y <strong>CDIC</strong> (Canadá, hasta $100,000 por categoría) responden automáticamente. <strong>Tus contraseñas o el uso de 2FA nunca anulan FDIC ni CDIC.</strong>",
              "Falls ein schwerer Cyberangriff eine Mitgliedsbank insolvent macht, greifen <strong>FDIC</strong> (USA, bis 250.000 $ je Kategorie) und <strong>CDIC</strong> (Kanada, bis 100.000 $ je Kategorie) automatisch. <strong>Ihre Passwörter oder MFA-Einstellungen können FDIC/CDIC niemals aushebeln.</strong>"
            )}</p>
          </div>
        </details>
        <details class="risk-card bp-caveat-card bp-compare-drawer" id="bpAccountDrainedDrawer">
          <summary class="bp-compare-summary">
            <span class="bp-compare-head">
              <span class="badge">${t3("Important Distinction &amp; Caveats", "Distinción Importante y Condiciones", "Wichtiger Unterschied &amp; Bedingungen")}</span>
              <h2>${t3("If Hackers Drain Your Personal Account", "Si Hackers Vacían Tu Cuenta Personal", "Wenn Hacker Ihr persönliches Konto leeren")}</h2>
            </span>
            <span class="chevron" aria-hidden="true">&#9656;</span>
          </summary>
          <div class="bp-compare-body">
            <p>${t3(
              "When an open bank account is drained by unauthorized activity, <strong>FDIC and CDIC do not pay &mdash; your bank reimburses you instead</strong> under separate fraud rules. <strong>The reassuring caveat:</strong> U.S. federal <strong>Regulation E</strong> strongly protects unauthorized transfers even if you reused a password (just report within 2 business days), and Canadian banks offer <strong>Online Security Guarantees</strong>.",
              "Cuando vacían tu cuenta mientras el banco sigue abierto, <strong>FDIC y CDIC no pagan &mdash; te reembolsa tu propio banco</strong> bajo reglas distintas de fraude. <strong>La buena noticia y sus condiciones:</strong> en EE.UU., la <strong>Regulación E</strong> protege firmemente las transferencias no autorizadas (solo reporta en 2 días hábiles), y los bancos canadienses ofrecen <strong>Garantías de Seguridad en Línea</strong>.",
              "Wird Ihr laufendes Konto unbefugt geleert, zahlen <strong>nicht FDIC oder CDIC &mdash; sondern Ihre eigene Bank</strong> nach eigenen Betrugsregeln. <strong>Die beruhigende Einschränkung:</strong> Die US-<strong>Regulation E</strong> schützt unbefugte Abbuchungen stark (melden Sie innerhalb von 2 Werktagen), und kanadische Banken bieten <strong>Online-Sicherheitsgarantien</strong>."
            )}</p>
            <div class="bp-caveat-subhead">${t3("What you must watch out for are the real caveats:", "Las condiciones reales que debes cuidar son:", "Worauf Sie wirklich achten sollten:")}</div>
            <ul class="bp-caveat-list">
              <li>${t3("<strong>Slow reporting (U.S.)</strong> &mdash; report within 2 business days to cap liability at $50.", "<strong>Reportar tarde (EE.UU.)</strong> &mdash; reporta en 2 días hábiles para limitar el riesgo a $50.", "<strong>Spätes Melden (USA)</strong> &mdash; innerhalb von 2 Werktagen melden (max. 50 $ Haftung).")}</li>
              <li>${t3("<strong>Password reuse or missing MFA (Canada)</strong> &mdash; can violate your bank’s Online Security Guarantee.", "<strong>Repetir contraseñas o no usar MFA (Canadá)</strong> &mdash; puede anular la Garantía de tu banco.", "<strong>Wiederverwendete Passwörter oder fehlendes MFA (Kanada)</strong> &mdash; kann die Bankgarantie gefährden.")}</li>
              <li>${t3("<strong>Self-sent scam wires / Zelle</strong> &mdash; if a scammer tricks <em>you</em> into sending money, banks often deny refunds.", "<strong>Giros o Zelle enviados por ti bajo engaño</strong> &mdash; si te engañan para enviar el dinero, suelen rechazar reembolsos.", "<strong>Selbst überwiesene Betrugszahlungen (Wire / Zelle)</strong> &mdash; werden häufig nicht erstattet.")}</li>
              <li>${t3("<strong>Business accounts</strong> &mdash; not covered by consumer Regulation E protections.", "<strong>Cuentas comerciales</strong> &mdash; no cuentan con la protección de consumidor de la Regulación E.", "<strong>Geschäftskonten</strong> &mdash; fallen nicht unter den Verbraucher-Schutz von Regulation E.")}</li>
            </ul>
          </div>
        </details>
      </section>

      <div class="section-title">${t3("2. The 4 Traps That Leave People Unprotected (and Calm Fixes)", "2. Las 4 Trampas Que Dejan Sin Cobertura (y Cómo Evitarlas)", "2. Die 4 Fallen ohne Schutz (und ihre einfache Lösung)")}</div>
      <div class="bp-svg-frame">${svgFourTraps()}</div>

      <div class="section-title">${t3("3. Country-by-Country Rules: What Does &amp; Doesn’t Void Protection", "3. Reglas por País: Qué Anula y Qué NO Anula tu Protección", "3. Regeln nach Land: Was den Schutz gefährdet &amp; was nicht")}</div>
      <div class="bp-country-bar">
        <span class="bp-country-bar-label">${t3("Choose a country to read its rules in large print:", "Elige un país para leer sus reglas en letra grande:", "Wählen Sie ein Land für die große, gut lesbare Ansicht:")}</span>
        <div class="bp-country-picker" id="bpCountryPicker">
          <button type="button" class="bp-country-btn" id="bpCountryToggleBtn" aria-haspopup="menu" aria-expanded="false" aria-controls="bpCountryMenu">
            ${activeBtnFlag}<span>${activeBtnLabel}</span><span class="lang-caret" aria-hidden="true">&#9662;</span>
          </button>
          <div class="bp-country-menu" id="bpCountryMenu" role="menu" aria-label="${t3("Choose country", "Elegir país", "Land wählen")}" hidden>
            ${dropdownOptionsHtml}
          </div>
        </div>
      </div>
      <div class="bp-country-panels" id="bpCountryPanels">
        ${visiblePanelsHtml}
      </div>

      <div class="section-title">${t3("4. Four Calm Habits That Keep Your Money Protected", "4. Cuatro Hábitos Tranquilos Que Mantienen Tu Dinero Protegido", "4. Vier ruhige Gewohnheiten für sicheren Bankschutz")}</div>
      <div class="bp-actions-grid">
        <a class="bp-action-card" href="passwords.html">
          <strong>${t3("1. Unique Bank Passwords + MFA", "1. Claves Únicas + 2FA en Cada Banco", "1. Einzigartige Bank-Passwörter + MFA")}</strong>
          <span>${t3("Use a password vault so no bank shares a password with any other website &mdash; protects both your login and Canadian bank guarantees. &rarr;", "Usa una bóveda para que ningún banco comparta clave con otro sitio &mdash; protege tu cuenta y las garantías bancarias. &rarr;", "Nutzen Sie einen Passwort-Tresor, damit keine Bank ein Passwort teilt &mdash; schützt Zugang und Bankgarantien. &rarr;")}</span>
        </a>
        <a class="bp-action-card" href="identity-defense.html">
          <strong>${t3("2. Turn ON Instant Bank &amp; Login Alerts", "2. Enciende Alertas Instantáneas del Banco", "2. Sofort-Warnungen der Bank einschalten")}</strong>
          <span>${t3("Get a text or email for any transfer over $1 so you never miss the U.S. 2-business-day Regulation E window, plus lock down your SIM &amp; credit. &rarr;", "Recibe aviso por cualquier movimiento mayor a $1 para reaccionar de inmediato, además de bloquear tu SIM y crédito. &rarr;", "Erhalten Sie sofort eine Nachricht bei jeder Abbuchung, um die 2-Tage-Frist einzuhalten, plus SIM- &amp; Kreditschutz. &rarr;")}</span>
        </a>
        <a class="bp-action-card" href="preparedness.html">
          <strong>${t3("3. Keep 2 Separate Banks + Offline Statements", "3. Mantén 2 Bancos y Estados Offline", "3. Zwei unabhängige Banken &amp; Offline-Belege")}</strong>
          <span>${t3("A backup bank keeps life calm during outages and spreads risk cleanly in countries without FDIC/CDIC. &rarr;", "Un segundo banco te da calma ante caídas y reparte el riesgo en países sin FDIC/CDIC. &rarr;", "Eine Zweitbank hält den Alltag bei Ausfällen ruhig und streut das Risiko dort, wo es keine Einlagensicherung gibt. &rarr;")}</span>
        </a>
        <a class="bp-action-card" href="hacked.html">
          <strong>${t3("4. Know Who to Call First If Something Looks Wrong", "4. Sabe a Quién Llamar Primero si Algo Falla", "4. Im Ernstfall sofort richtig anrufen")}</strong>
          <span>${t3("Never send an urgent wire/Zelle from a surprise message &mdash; and if you suspect fraud, call the number printed on the back of your card first. &rarr;", "Nunca envíes un giro urgente por un mensaje sorpresa &mdash; y ante sospecha de fraude, llama primero al número detrás de tu tarjeta. &rarr;", "Senden Sie nie hektisch Geld auf Zuruf &mdash; bei Verdacht zuerst die Nummer auf der Rückseite Ihrer Bankkarte anrufen. &rarr;")}</span>
        </a>
      </div>

      <div class="scenario-box" style="margin-top:16px;">
        <strong>${t3("Educational Disclaimer:", "Aviso Educativo:", "Bildungshinweis:")}</strong> ${t3(
          "This page is a plain-English educational overview, not legal or financial advice. Deposit insurance caps, Regulation E rules, and individual bank security guarantees can change over time &mdash; always check your own bank’s current account agreement (and see our <a href='disclaimer.html'>Terms of Service &amp; Disclaimer</a>).",
          "Esta página es un resumen educativo en lenguaje sencillo, no asesoría legal ni financiera. Los límites de seguro de depósitos y garantías bancarias pueden cambiar &mdash; revisa siempre el contrato actual de tu banco (y consulta nuestros <a href='disclaimer.html'>Términos y Aviso Legal</a>).",
          "Diese Seite dient ausschließlich der verständlichen Aufklärung und ist keine Rechts- oder Finanzberatung. Grenzen und Bankbedingungen können sich ändern &mdash; prüfen Sie stets die aktuellen Bedingungen Ihrer Bank (siehe <a href='disclaimer.html'>Nutzungsbedingungen &amp; Haftungsausschluss</a>)."
        )}
      </div>

      <nav class="page-pager" aria-label="${t3("Plan navigation", "Navegación del plan", "Plan-Navigation")}">
        <a class="btn-link" href="preparedness.html">&larr; ${t3("Back: Outage Preparedness", "Atrás: Preparación ante Apagones", "Zurück: Ausfall-Vorsorge")}</a>
        <a class="btn-link primary" href="overview.html">${t3("Back to Plan Overview", "Volver al Resumen del Plan", "Zur Plan-Übersicht")} &rarr;</a>
      </nav>
    `;

    bindCountryDropdown(app);
  }

  function closeCountryMenu() {
    const btn = document.getElementById("bpCountryToggleBtn");
    const menu = document.getElementById("bpCountryMenu");
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (menu) menu.hidden = true;
  }

  function bindCountryDropdown(root) {
    const btn = root.querySelector("#bpCountryToggleBtn");
    const menu = root.querySelector("#bpCountryMenu");
    if (!btn || !menu) return;

    btn.addEventListener("click", e => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    btn.addEventListener("keydown", e => {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        menu.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        const first = menu.querySelector(".bp-country-option.active") || menu.querySelector(".bp-country-option");
        if (first) first.focus();
      } else if (e.key === "Escape") {
        closeCountryMenu();
      }
    });

    menu.querySelectorAll(".bp-country-option").forEach(opt => {
      opt.addEventListener("click", e => {
        e.stopPropagation();
        const code = opt.dataset.country;
        if (code) {
          setCountry(code);
          render();
        }
      });
    });

    if (!countryGlobalBound) {
      countryGlobalBound = true;
      document.addEventListener("click", () => closeCountryMenu());
      document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeCountryMenu();
      });
    }
  }

  window.addEventListener("cyber:langchange", render);
  render();
})();
