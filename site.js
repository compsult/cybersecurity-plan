// Lightweight multi-language engine with on-demand lazy loading for i18n-es.js and i18n-de.js
(function () {
  if (window.CyberI18n) return;
  const LANG_KEY = "cyber_lang_v1";
  const ORIGINAL_HTML = new WeakMap();
  const ORIGINAL_PLACEHOLDER = new WeakMap();
  const translatedHtmlEls = new Set();
  const translatedPhEls = new Set();
  const PACKS = {};
  const PACK_SCRIPTS = { es: "i18n-es.js", de: "i18n-de.js" };
  const PACK_PROMISES = {};
  let originalDocTitle = null;

  const PANAMA_FLAG_SVG = `<svg class="lang-flag" width="24" height="16" viewBox="0 0 36 24" aria-hidden="true">
    <rect width="36" height="24" rx="2.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
    <rect x="18" y="0" width="18" height="12" fill="#d21034"/>
    <rect x="0" y="12" width="18" height="12" fill="#005293"/>
    <polygon points="9,2.6 10.1,5.6 13.2,5.6 10.7,7.4 11.6,10.3 9,8.5 6.4,10.3 7.3,7.4 4.8,5.6 7.9,5.6" fill="#005293"/>
    <polygon points="27,13.6 28.1,16.6 31.2,16.6 28.7,18.4 29.6,21.3 27,19.5 24.4,21.3 25.3,18.4 22.8,16.6 25.9,16.6" fill="#d21034"/>
  </svg>`;

  const US_FLAG_SVG = `<svg class="lang-flag" width="24" height="16" viewBox="0 0 36 24" aria-hidden="true">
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

  const GERMANY_FLAG_SVG = `<svg class="lang-flag" width="24" height="16" viewBox="0 0 36 24" aria-hidden="true">
    <rect width="36" height="8" y="0" fill="#111827"/>
    <rect width="36" height="8" y="8" fill="#dd0000"/>
    <rect width="36" height="8" y="16" fill="#ffce00"/>
    <rect width="35.2" height="23.2" x="0.4" y="0.4" rx="2.2" fill="none" stroke="rgba(15,23,42,0.18)" stroke-width="0.8"/>
  </svg>`;

  const LANGUAGES = [
    { code: "en", htmlLang: "en", label: "English", sub: "", flagSvg: US_FLAG_SVG },
    { code: "es", htmlLang: "es-PA", label: "Español", sub: "Panamá", flagSvg: PANAMA_FLAG_SVG },
    { code: "de", htmlLang: "de", label: "Deutsch", sub: "", flagSvg: GERMANY_FLAG_SVG }
  ];

  function normalizeLang(lang) {
    if (lang === "es" || lang === "de") return lang;
    return "en";
  }

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "es" || saved === "de" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  function isEs() { return getLang() === "es"; }
  function isDe() { return getLang() === "de"; }

  function getUI(lang) {
    const code = normalizeLang(lang || getLang());
    return (PACKS[code] && PACKS[code].ui) || null;
  }

  function getLanguages() { return LANGUAGES.slice(); }

  function getFlagSvg(lang) {
    const code = normalizeLang(lang || getLang());
    const item = LANGUAGES.find(l => l.code === code);
    return item ? item.flagSvg : US_FLAG_SVG;
  }

  function registerPack(code, pack) {
    if (!code || !pack) return;
    PACKS[code] = pack;
  }

  function loadPack(lang) {
    const clean = normalizeLang(lang);
    if (clean === "en" || PACKS[clean]) return Promise.resolve(PACKS[clean] || null);
    if (PACK_PROMISES[clean]) return PACK_PROMISES[clean];
    const src = PACK_SCRIPTS[clean];
    if (!src) return Promise.resolve(null);
    PACK_PROMISES[clean] = new Promise(resolve => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve(PACKS[clean] || null);
      s.onerror = () => { delete PACK_PROMISES[clean]; resolve(null); };
      document.head.appendChild(s);
    });
    return PACK_PROMISES[clean];
  }

  function restoreOriginalDom() {
    if (originalDocTitle !== null) document.title = originalDocTitle;
    translatedHtmlEls.forEach(el => {
      if (ORIGINAL_HTML.has(el)) el.innerHTML = ORIGINAL_HTML.get(el);
    });
    translatedHtmlEls.clear();
    translatedPhEls.forEach(el => {
      if (ORIGINAL_PLACEHOLDER.has(el)) el.setAttribute("placeholder", ORIGINAL_PLACEHOLDER.get(el));
    });
    translatedPhEls.clear();
  }

  function applyStaticTranslations(lang) {
    const activePage = document.body.dataset.page || "";
    if (originalDocTitle === null) originalDocTitle = document.title;

    restoreOriginalDom();

    const pack = PACKS[lang];
    const spec = pack && pack.pages ? pack.pages[activePage] : null;
    const u = pack && pack.ui ? pack.ui : null;

    if (spec) {
      if (spec.docTitle) document.title = spec.docTitle;
      (spec.html || []).forEach(entry => {
        const el = entry.length === 3
          ? document.querySelectorAll(entry[0])[entry[1]]
          : document.querySelector(entry[0]);
        const localizedHtml = entry.length === 3 ? entry[2] : entry[1];
        if (!el) return;
        if (!ORIGINAL_HTML.has(el)) ORIGINAL_HTML.set(el, el.innerHTML);
        el.innerHTML = localizedHtml;
        translatedHtmlEls.add(el);
      });
      (spec.placeholders || []).forEach(([sel, localizedPh]) => {
        const el = document.querySelector(sel);
        if (!el) return;
        if (!ORIGINAL_PLACEHOLDER.has(el)) ORIGINAL_PLACEHOLDER.set(el, el.getAttribute("placeholder") || "");
        el.setAttribute("placeholder", localizedPh);
        translatedPhEls.add(el);
      });
    }

    const resetBtn = document.getElementById("resetBtn");
    if (resetBtn) {
      if (!ORIGINAL_HTML.has(resetBtn)) ORIGINAL_HTML.set(resetBtn, resetBtn.innerHTML);
      if (u && u.resetBtn) {
        resetBtn.textContent = u.resetBtn;
        translatedHtmlEls.add(resetBtn);
      }
    }
    const printBtn = document.querySelector(".top-bar .actions button.primary");
    if (printBtn) {
      if (!ORIGINAL_HTML.has(printBtn)) ORIGINAL_HTML.set(printBtn, printBtn.innerHTML);
      if (u && u.printBtn) {
        printBtn.textContent = u.printBtn;
        translatedHtmlEls.add(printBtn);
      }
    }
  }

  function applyLanguage(lang) {
    const clean = normalizeLang(lang);
    const meta = LANGUAGES.find(l => l.code === clean);
    document.documentElement.lang = meta ? meta.htmlLang : "en";
    document.documentElement.dataset.lang = clean;

    if (clean !== "en" && !PACKS[clean]) {
      loadPack(clean).then(() => {
        if (getLang() === clean) applyLanguage(clean);
      });
      return;
    }

    applyStaticTranslations(clean);

    if (window.CyberSite) {
      if (typeof window.CyberSite.renderNav === "function") window.CyberSite.renderNav();
      if (typeof window.CyberSite.applySecurityLevel === "function") {
        window.CyberSite.applySecurityLevel(window.CyberSite.getSecurityLevel());
      }
      if (typeof window.CyberSite.initGlossaryTips === "function") window.CyberSite.initGlossaryTips();
      else if (typeof window.CyberSite.initTooltips === "function") window.CyberSite.initTooltips();
      if (typeof window.CyberSite.initStepLinks === "function") window.CyberSite.initStepLinks();
    }

    if (typeof window._refreshWorksheetUI === "function") {
      try { window._refreshWorksheetUI(); } catch (e) {}
    }

    window.dispatchEvent(new CustomEvent("cyber:langchange", { detail: { lang: clean } }));
  }

  function setLang(lang) {
    const clean = normalizeLang(lang);
    try { localStorage.setItem(LANG_KEY, clean); } catch (e) {}
    applyLanguage(clean);
  }

  function toggleLang() {
    const order = ["en", "es", "de"];
    const nextIdx = (order.indexOf(getLang()) + 1) % order.length;
    setLang(order[nextIdx]);
  }

  window.CyberI18n = {
    getLang,
    setLang,
    toggleLang,
    isEs,
    isDe,
    getUI,
    getLanguages,
    getFlagSvg,
    registerPack,
    loadPack,
    applyLanguage,
    PANAMA_FLAG_SVG,
    US_FLAG_SVG,
    GERMANY_FLAG_SVG
  };
})();

// Shared left-sidebar navigation, mobile drawer, merge-safe storage, progress badges, level switcher, i18n, and tooltips
(function () {
  const ROUTER_SUB_IDS = ["isp-risks", "buying-router", "configure-router", "configure-isp"];
  const IDENTITY_SUB_IDS = ["boost-mobile", "yubikey-guide"];
  const LEVEL_KEY = "cyber_security_level_v1";
  const WELCOME_SEEN_KEY = "cyber_welcome_seen_v1";
  const LEVEL_RANK = { basic: 1, intermediate: 2, advanced: 3 };
  const LEVEL_META_EN = {
    basic: "Essential, beginner-friendly steps only",
    intermediate: "Adds stronger home network, privacy controls & Bridge Mode",
    advanced: "Full hardening: Firewalla, KeePassXC, MAC allow-list & label OPSEC"
  };

  function getLang() {
    return (window.CyberI18n && typeof window.CyberI18n.getLang === "function")
      ? window.CyberI18n.getLang()
      : "en";
  }

  function isEs() {
    return getLang() === "es";
  }

  function isDe() {
    return getLang() === "de";
  }

  function t3(en, es, de) {
    const l = getLang();
    if (l === "es") return es;
    if (l === "de") return de;
    return en;
  }

  function ui() {
    if (!window.CyberI18n) return null;
    if (typeof window.CyberI18n.getUI === "function") return window.CyberI18n.getUI();
    return isEs() ? (window.CyberI18n.UI_ES || null) : null;
  }

  function getSecurityLevel() {
    try {
      const saved = localStorage.getItem(LEVEL_KEY);
      if (saved && LEVEL_RANK[saved]) return saved;
    } catch (e) {}
    return "basic";
  }

  function setSecurityLevel(level, options) {
    if (!LEVEL_RANK[level]) level = "basic";
    const prev = getSecurityLevel();
    try {
      localStorage.setItem(LEVEL_KEY, level);
    } catch (e) {}
    applySecurityLevel(level);

    if (options && options.pulse && prev !== level) {
      const btn = document.querySelector(`#levelBar .level-btn[data-level="${level}"]`);
      if (btn) {
        btn.classList.remove("level-pulse");
        void btn.offsetWidth;
        btn.classList.add("level-pulse");
      }
    }
  }

  function applySecurityLevel(level) {
    const rank = LEVEL_RANK[level] || 1;
    document.documentElement.dataset.securityLevel = level;

    document.querySelectorAll("[data-min-level]").forEach(el => {
      const req = LEVEL_RANK[el.dataset.minLevel] || 1;
      if (rank >= req) {
        el.removeAttribute("data-level-hidden");
      } else {
        el.setAttribute("data-level-hidden", "true");
      }
    });

    document.querySelectorAll("[data-max-level]").forEach(el => {
      const max = LEVEL_RANK[el.dataset.maxLevel] || 3;
      if (rank <= max) {
        el.removeAttribute("data-level-hidden");
      } else {
        el.setAttribute("data-level-hidden", "true");
      }
    });

    const bar = document.getElementById("levelBar");
    if (bar) {
      bar.querySelectorAll(".level-btn").forEach(btn => {
        const isActive = btn.dataset.level === level;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      bar.querySelectorAll(".level-slot").forEach(slot => {
        slot.classList.toggle("active", slot.dataset.slot === level);
      });
      const hint = bar.querySelector("#levelHint");
      if (hint) {
        const u = ui();
        const meta = u && u.levelMeta ? u.levelMeta : LEVEL_META_EN;
        hint.textContent = meta[level] || "";
      }
    }

    if (typeof window._refreshWorksheetUI === "function") {
      window._refreshWorksheetUI();
    }
  }

  const GLOSSARY_EN = {
    ip: {
      title: "Router IP Address (e.g., 192.168.0.1)",
      body: "Think of this like your router's private house extension. Typing these numbers into Chrome, Safari, or Edge opens your router's settings right inside your home (it never goes out to the internet)."
    },
    rj45: {
      title: "RJ45 (Standard Ethernet Cable)",
      body: "The snap-in internet wall cable — it looks like a slightly wider old landline phone plug that clicks cleanly into your router."
    },
    ssid: {
      title: "SSID (Your Wi-Fi Name)",
      body: "Simply the technical word for your Wi-Fi network name — the name you tap when connecting your phone or tablet."
    },
    wpa3: {
      title: "WPA3 / WPA2 (Your Wi-Fi Front-Door Lock)",
      body: "The modern security lock that scrambles your Wi-Fi traffic so neighbors cannot read it. Always pick WPA3 or WPA2/WPA3 when offered."
    },
    wps: {
      title: "WPS (Push-Button Wi-Fi Shortcut)",
      body: "An older convenience shortcut for connecting devices without typing a password. Hackers can guess its PIN quickly — turning it OFF keeps strangers out."
    },
    upnp: {
      title: "UPnP (Automatic Port Opening)",
      body: "A convenience feature that lets apps open doors in your home firewall automatically. Turning it OFF stops malware from quietly opening hidden doors."
    },
    bridge: {
      title: "Bridge Mode (Strict Pass-Through)",
      body: "Turns off your ISP box's brains and Wi-Fi so it acts like a plain wall pipe feeding your own secure router."
    },
    dns: {
      title: "DNS (The Internet's Phonebook)",
      body: "Turns website names into network addresses. Switching to Quad9 or Cloudflare automatically blocks known phishing and malware sites before they load."
    },
    mac: {
      title: "MAC Address",
      body: "A built-in hardware ID inside every phone, computer, or TV's Wi-Fi chip — like a digital license plate for each device."
    },
    "2fa": {
      title: "2-Step Verification (2FA)",
      body: "A second lock on your account: even if someone steals your password, they still need a temporary 6-digit code from your phone to get in."
    },
    cgnat: {
      title: "CGNAT (Shared Residential IP)",
      body: "When an internet company shares one public street address among many homes at once — very common on residential Tigo and +Móvil lines."
    },
    tr069: {
      title: "TR-069 (ISP Remote Control Channel)",
      body: "The remote-management channel internet providers use to log into rented routers, push updates, or reset settings from their office."
    },
    simswap: {
      title: "SIM-Swapping (Phone Number Hijack)",
      body: "When a scammer tricks your cell phone company into transferring your phone number onto their SIM card so your bank text codes go to them instead of you."
    },
    creditfreeze: {
      title: "Credit Freeze (Security Freeze)",
      body: "A free lock on your credit report that stops lenders from opening new credit cards or loans in your name — without affecting your existing cards or credit score."
    }
  };

  function getGlossaryEntry(termKey) {
    const u = ui();
    if (u && u.glossary && u.glossary[termKey]) {
      return u.glossary[termKey];
    }
    return GLOSSARY_EN[termKey] || null;
  }

  function initGlossaryTips() {
    document.querySelectorAll(".jargon-tip[data-term]").forEach(el => {
      const key = el.dataset.term;
      const entry = getGlossaryEntry(key);
      if (!entry) return;

      el.classList.add("router-tip", "glossary-tip");
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
      if (!el.hasAttribute("role")) el.setAttribute("role", "button");
      if (!el.hasAttribute("aria-expanded")) el.setAttribute("aria-expanded", "false");

      // Preserve the visible label text on first enhancement
      if (!el.dataset.termLabel) {
        el.dataset.termLabel = el.textContent.trim();
      }
      const label = el.dataset.termLabel;

      el.innerHTML = `${label}<span class="info-dot glossary-dot" aria-hidden="true">?</span><span class="tooltip-card glossary-card" role="tooltip"><strong>${entry.title}</strong><span class="glossary-body">${entry.body}</span></span>`;
    });
    initTooltips();
  }

  const HELP_MODAL_EN = {
    eyebrow: "Real-World Benefits &bull; Zero Tech Jargon",
    title: "How Can This Help Me?",
    intro: "You don't have to do everything to get real protection. Even completing <strong>just 1 or 2 quick steps</strong> blocks the vast majority of everyday attacks.",
    partialHeading: "Even if you only try a few tips",
    partialItems: [
      ["Protect your whole home at once", "Replacing or locking down your ISP router shields every phone, laptop, and smart TV on your Wi-Fi in one move."],
      ["Stop domino-effect account takeovers", "Unique passwords + 2-step login on your email and bank mean a breach at a small store can never unlock your money."],
      ["Catch leaks and fake links early", "Free 2-minute checkups spot leaked emails, unknown Wi-Fi devices, and suspicious links before damage happens."]
    ],
    allHeading: "If you complete all 5 quick guides",
    allItems: [
      ["Stay calm during bank or utility outages", "A backup bank, offline records, and a 3–7 day home buffer turn a multi-day cyber outage into a minor inconvenience."],
      ["Less tech stress, zero bloated subscriptions", "Go at your own pace (Basic, Intermediate, or Advanced) using security-validated tools with no mandatory monthly fees."],
      ["100% private and easy to share with family", "Nothing you check or type leaves your browser, and you can print any guide to walk through calmly with loved ones."]
    ],
    closeBtn: "Got it — let's go!",
    overviewBtn: "Go to Plan Overview &rarr;"
  };

  function buildHelpButtonHtml() {
    const u = ui();
    const label = u && u.helpBtn ? u.helpBtn : "How can this help me?";
    return `<button type="button" class="help-trigger-btn" id="helpModalBtn" aria-haspopup="dialog" aria-controls="helpModal"><span class="help-trigger-icon" aria-hidden="true">?</span><span>${label}</span></button>`;
  }

  function ensureHelpModal() {
    let backdrop = document.getElementById("helpModalBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "helpModalBackdrop";
      backdrop.className = "help-modal-backdrop";
      backdrop.hidden = true;
      backdrop.innerHTML = `<div class="help-modal" id="helpModal" role="dialog" aria-modal="true" aria-labelledby="helpModalTitle" tabindex="-1"></div>`;
      document.body.appendChild(backdrop);

      backdrop.addEventListener("click", e => {
        if (e.target === backdrop) closeHelpModal();
      });

      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !backdrop.hidden) {
          closeHelpModal();
        }
      });
    }

    const modal = backdrop.querySelector("#helpModal");
    const u = ui();
    const copy = (u && u.helpModal) ? u.helpModal : HELP_MODAL_EN;
    const renderItems = list => list.map(([title, desc]) => `
      <li>
        <span class="help-check" aria-hidden="true">&#10003;</span>
        <div><strong>${title}:</strong> ${desc}</div>
      </li>
    `).join("");

    const activePage = document.body.dataset.page || "";
    const overviewLinkHtml = activePage === "overview"
      ? ""
      : `<a class="btn-link" href="overview.html">${copy.overviewBtn}</a>`;

    modal.innerHTML = `
      <div class="help-modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:3px;">${copy.eyebrow}</div>
          <h2 id="helpModalTitle">${copy.title}</h2>
        </div>
        <button type="button" class="help-modal-close" id="helpModalCloseX" aria-label="${t3("Close", "Cerrar", "Schließen")}">&times;</button>
      </div>
      <p class="help-modal-intro">${copy.intro}</p>
      <div class="help-modal-grid">
        <div class="help-modal-col partial">
          <h3>${copy.partialHeading}</h3>
          <ul>${renderItems(copy.partialItems)}</ul>
        </div>
        <div class="help-modal-col full">
          <h3>${copy.allHeading}</h3>
          <ul>${renderItems(copy.allItems)}</ul>
        </div>
      </div>
      <div class="help-modal-foot">
        ${overviewLinkHtml}
        <button type="button" class="primary" id="helpModalDoneBtn">${copy.closeBtn}</button>
      </div>
    `;

    modal.querySelector("#helpModalCloseX").addEventListener("click", closeHelpModal);
    modal.querySelector("#helpModalDoneBtn").addEventListener("click", closeHelpModal);
  }

  function openHelpModal() {
    ensureHelpModal();
    const backdrop = document.getElementById("helpModalBackdrop");
    if (!backdrop) return;
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    const modal = backdrop.querySelector("#helpModal");
    if (modal) modal.focus();
  }

  function closeHelpModal() {
    const backdrop = document.getElementById("helpModalBackdrop");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    const trigger = document.getElementById("helpModalBtn");
    if (trigger) trigger.focus();
  }

  function readStorageJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}");
    } catch (e) {
      return {};
    }
  }

  function countCheckedKeys(storageKey, keys) {
    const d = readStorageJson(storageKey);
    return keys.reduce((n, k) => n + (d[k] ? 1 : 0), 0);
  }

  const LEVEL_CHECKLISTS_EN = {
    basic: {
      eyebrow: "Basic Level &bull; Start Here",
      title: "5 core guides — work through one at a time",
      note: "Each row opens 1 guide with its own 4 short steps and saves your progress automatically.",
      items: [
        {
          text: "Secure Your Home Wi-Fi (Router Guide)",
          href: "index.html",
          progress: () => {
            const d = readStorageJson("cyber_worksheet_router_v1");
            const replaceConfigured = Boolean(d.step2 && d.step3 && d.step4);
            const replaceDone = replaceConfigured ? 4 : countCheckedKeys("cyber_worksheet_router_v1", ["step1", "step2", "step3", "step4"]);
            const ispDone = countCheckedKeys("cyber_worksheet_router_v1", ["b_step1", "b_step2", "b_step3", "b_step4"]);
            return { done: Math.max(replaceDone, ispDone), total: 4 };
          },
          done: () => {
            const d = readStorageJson("cyber_worksheet_router_v1");
            const replaceDone = (d.step2 && d.step3 && d.step4) ? 4 : countCheckedKeys("cyber_worksheet_router_v1", ["step1", "step2", "step3", "step4"]);
            const ispDone = countCheckedKeys("cyber_worksheet_router_v1", ["b_step1", "b_step2", "b_step3", "b_step4"]);
            return Math.max(replaceDone, ispDone) >= 4;
          }
        },
        {
          text: "Password Managers & 2-Step Login (2FA)",
          href: "passwords.html",
          progress: () => ({ done: countCheckedKeys("cyber_worksheet_passwords_v1", ["step1", "step2", "step3", "step4"]), total: 4 }),
          done: () => countCheckedKeys("cyber_worksheet_passwords_v1", ["step1", "step2", "step3", "step4"]) >= 4
        },
        {
          text: "Credit Freeze & Phone SIM Defense",
          href: "identity-defense.html",
          progress: () => ({ done: countCheckedKeys("cyber_worksheet_identity_v1", ["step1", "step2", "step3", "step4"]), total: 4 }),
          done: () => countCheckedKeys("cyber_worksheet_identity_v1", ["step1", "step2", "step3", "step4"]) >= 4
        },
        {
          text: "Security Scans & Monthly Checkup",
          href: "scans.html",
          progress: () => ({ done: countCheckedKeys("cyber_worksheet_scans_v1", ["step1", "step2", "step3", "step4"]), total: 4 }),
          done: () => countCheckedKeys("cyber_worksheet_scans_v1", ["step1", "step2", "step3", "step4"]) >= 4
        },
        {
          text: "Outage Preparedness (3-Day Offline Plan)",
          href: "preparedness.html",
          progress: () => ({ done: countCheckedKeys("cyber_worksheet_preparedness_v1", ["step1", "step2", "step3", "step4"]), total: 4 }),
          done: () => countCheckedKeys("cyber_worksheet_preparedness_v1", ["step1", "step2", "step3", "step4"]) >= 4
        }
      ]
    },
    intermediate: {
      eyebrow: "Intermediate Level &bull; Builds on Basic",
      title: "4 helpful upgrades when you're ready",
      note: "Includes everything in Basic, plus these stronger home & backup steps.",
      items: [
        {
          text: "Put your ISP box in Bridge Mode behind your own router",
          href: "configure-isp.html",
          done: () => Boolean(readStorageJson("cyber_worksheet_router_v1").step2)
        },
        {
          text: "Separate Guest/smart-home Wi-Fi & malware-blocking DNS",
          href: "configure-router.html#lockdownDrawer",
          done: () => {
            const d = readStorageJson("cyber_worksheet_router_v1");
            return Boolean(d.l2_guest && d.l2_dns);
          }
        },
        {
          text: "Print unlabeled emergency password backups (label printer)",
          href: "passwords.html#step-2",
          done: () => Boolean(readStorageJson("cyber_worksheet_passwords_v1").step2)
        },
        {
          text: "Check for open router ports & clean old app logins",
          href: "scans.html#step-2",
          done: () => Boolean(readStorageJson("cyber_worksheet_scans_v1").step2)
        }
      ]
    },
    advanced: {
      eyebrow: "Advanced Level &bull; Optional Pro Steps",
      title: "4 optional maximum-privacy defenses",
      note: "Totally optional — for folks who enjoy extra hardware & offline privacy.",
      items: [
        {
          text: "Add a dedicated Firewalla firewall with auto-quarantine",
          href: "buying-router.html",
          done: () => Boolean(readStorageJson("cyber_worksheet_router_v1").l2_alerts)
        },
        {
          text: "Use a 100% offline password vault (KeePassXC)",
          href: "passwords.html#step-1",
          done: () => {
            const d = readStorageJson("cyber_worksheet_passwords_v1");
            return Boolean(d.step1 && /keepass/i.test(d.pm_app || ""));
          }
        },
        {
          text: "Add physical hardware security keys (YubiKey)",
          href: "identity-defense.html#step-3",
          done: () => Boolean(readStorageJson("cyber_worksheet_identity_v1").step3)
        },
        {
          text: "Turn on Wi-Fi device allow-listing & label-ribbon OPSEC",
          href: "configure-router.html#lockdownDrawer",
          done: () => Boolean(readStorageJson("cyber_worksheet_router_v1").l2_mac)
        }
      ]
    }
  };

  let activeChecklistLevel = null;
  let lastChecklistTrigger = null;

  function ensureLevelChecklistModal() {
    let backdrop = document.getElementById("levelChecklistBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "levelChecklistBackdrop";
      backdrop.className = "help-modal-backdrop";
      backdrop.hidden = true;
      backdrop.innerHTML = `<div class="help-modal level-checklist-modal" id="levelChecklistModal" role="dialog" aria-modal="true" aria-labelledby="levelChecklistTitle" tabindex="-1"></div>`;
      document.body.appendChild(backdrop);

      backdrop.addEventListener("click", e => {
        if (e.target === backdrop) closeLevelChecklist();
      });

      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !backdrop.hidden) {
          closeLevelChecklist();
        }
      });
    }
    return backdrop;
  }

  function renderLevelChecklist(level) {
    const backdrop = ensureLevelChecklistModal();
    const modal = backdrop.querySelector("#levelChecklistModal");
    if (!modal) return;

    const cleanLvl = LEVEL_RANK[level] ? level : "basic";
    const u = ui();
    const enSpec = LEVEL_CHECKLISTS_EN[cleanLvl];
    const locSpec = u && u.levelChecklists ? u.levelChecklists[cleanLvl] : null;
    const eyebrow = locSpec ? locSpec.eyebrow : enSpec.eyebrow;
    const title = locSpec ? locSpec.title : enSpec.title;
    const note = locSpec ? locSpec.note : enSpec.note;

    let doneCount = 0;
    const rowsHtml = enSpec.items.map((item, idx) => {
      const prog = typeof item.progress === "function" ? item.progress() : null;
      const isDone = item.done();
      if (isDone) doneCount++;
      const labelText = (locSpec && locSpec.items && locSpec.items[idx]) ? locSpec.items[idx] : item.text;
      let stepBadgeHtml = "";
      if (prog && prog.total > 0) {
        const badgeCls = isDone
          ? "lc-step-badge is-complete"
          : (prog.done > 0 ? "lc-step-badge is-started" : "lc-step-badge");
        const stepWord = t3("steps", "pasos", "Schritte");
        stepBadgeHtml = `<span class="${badgeCls}">${prog.done}/${prog.total} ${stepWord}</span>`;
      }
      return `
        <li>
          <a class="lc-item${isDone ? " is-done" : ""}" href="${item.href}" data-lc-level="${cleanLvl}">
            <span class="lc-dot" aria-hidden="true">${isDone ? "&#10003;" : (idx + 1)}</span>
            <span class="lc-text">${labelText}</span>
            ${stepBadgeHtml}
            <span class="lc-go" aria-hidden="true">&rarr;</span>
          </a>
        </li>
      `;
    }).join("");

    const totalCount = enSpec.items.length;
    const curLevel = getSecurityLevel();
    const lvlName = u && u.levels ? u.levels[cleanLvl] : (cleanLvl.charAt(0).toUpperCase() + cleanLvl.slice(1));
    const progressText = cleanLvl === "basic"
      ? t3(
          `${doneCount} of ${totalCount} guides done`,
          `${doneCount} de ${totalCount} guías listas`,
          `${doneCount} von ${totalCount} Leitfäden erledigt`
        )
      : t3(
          `${doneCount} of ${totalCount} done`,
          `${doneCount} de ${totalCount} listos`,
          `${doneCount} von ${totalCount} erledigt`
        );
    const guidedBannerHtml = cleanLvl === "basic"
      ? `
      <div class="lc-guided-box" id="lcGuidedBox">
        <div class="lc-guided-copy">
          <strong>${t3("Want one gentle step at a time (no sub-steps)?", "¿Prefieres un paso tranquilo a la vez (sin subpasos)?", "Lieber einen ruhigen Schritt nach dem anderen (ohne Unterschritte)?")}</strong>
          <span>${t3("Try our single linear walkthrough — no jumping between guides.", "Usa nuestra guía lineal pantalla por pantalla, sin saltar entre páginas.", "Nutzen Sie unseren geführten Rundgang — ein Bildschirm pro Schritt.")}</span>
        </div>
        <a class="lc-guided-btn" href="guided-walkthrough.html">${t3("Start Guided Mode &rarr;", "Iniciar Modo Guiado &rarr;", "Geführten Modus starten &rarr;")}</a>
      </div>`
      : "";
    const switchBtnHtml = curLevel !== cleanLvl
      ? `<button type="button" class="primary lc-switch-btn" id="lcSwitchLevelBtn">${t3(`Switch to ${lvlName}`, `Cambiar a ${lvlName}`, `Zu ${lvlName} wechseln`)}</button>`
      : "";
    const closeLabel = curLevel === cleanLvl
      ? t3("Got it", "¡Entendido!", "Verstanden")
      : t3("Close", "Cerrar", "Schließen");

    modal.dataset.level = cleanLvl;
    modal.innerHTML = `
      <div class="help-modal-head">
        <div>
          <div class="eyebrow lc-eyebrow">${eyebrow}</div>
          <h2 id="levelChecklistTitle">${title}</h2>
        </div>
        <button type="button" class="help-modal-close" id="lcCloseX" aria-label="${t3("Close", "Cerrar", "Schließen")}">&times;</button>
      </div>
      <div class="lc-subrow">
        <p class="lc-note">${note}</p>
        <span class="lc-progress-pill${doneCount === totalCount ? " complete" : ""}">${progressText}</span>
      </div>
      ${guidedBannerHtml}
      <ol class="lc-list">${rowsHtml}</ol>
      <div class="help-modal-foot">
        <button type="button" id="lcCloseBtn" class="${curLevel === cleanLvl ? "primary" : ""}">${closeLabel}</button>
        ${switchBtnHtml}
      </div>
    `;

    modal.querySelector("#lcCloseX").addEventListener("click", closeLevelChecklist);
    modal.querySelector("#lcCloseBtn").addEventListener("click", closeLevelChecklist);

    const switchBtn = modal.querySelector("#lcSwitchLevelBtn");
    if (switchBtn) {
      switchBtn.addEventListener("click", () => {
        setSecurityLevel(cleanLvl, { pulse: true });
        closeLevelChecklist();
      });
    }

    modal.querySelectorAll(".lc-item").forEach(link => {
      link.addEventListener("click", () => {
        if ((LEVEL_RANK[cleanLvl] || 1) > (LEVEL_RANK[getSecurityLevel()] || 1)) {
          setSecurityLevel(cleanLvl, { pulse: true });
        }
        closeLevelChecklist(true);
      });
    });
  }

  function openLevelChecklist(level, triggerEl) {
    activeChecklistLevel = LEVEL_RANK[level] ? level : "basic";
    lastChecklistTrigger = triggerEl || null;
    renderLevelChecklist(activeChecklistLevel);
    const backdrop = document.getElementById("levelChecklistBackdrop");
    if (!backdrop) return;
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    document.querySelectorAll(".level-info-btn").forEach(b => {
      b.setAttribute("aria-expanded", String(b.dataset.levelInfo === activeChecklistLevel));
    });
    const modal = backdrop.querySelector("#levelChecklistModal");
    if (modal) modal.focus();
  }

  function closeLevelChecklist(skipFocus) {
    const backdrop = document.getElementById("levelChecklistBackdrop");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    activeChecklistLevel = null;
    document.body.classList.remove("modal-open");
    document.querySelectorAll(".level-info-btn").forEach(b => b.setAttribute("aria-expanded", "false"));
    if (!skipFocus && lastChecklistTrigger && document.body.contains(lastChecklistTrigger)) {
      lastChecklistTrigger.focus();
    }
  }

  const MAGNIFIER_SVG = `<svg class="search-mag-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
  const BRAND_BADGE_SVG = `<svg class="brand-badge-svg" width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M18 3.2 C15.2 5.4 11.4 6.6 6.8 7.2 V17.4 C6.8 24.6 11.4 30.2 18 32.8 C24.6 30.2 29.2 24.6 29.2 17.4 V7.2 C24.6 6.6 20.8 5.4 18 3.2 Z" fill="rgba(15,47,107,0.45)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
    <path d="M18 4.4 C15.4 6.4 11.9 7.5 8 8.1 V17.3 C8 23.8 12.1 28.9 18 31.3 Z" fill="rgba(255,255,255,0.22)"/>
    <path d="M18 6.4 C15.8 8 12.8 9 9.6 9.5 V17.2 C9.6 22.8 13.1 27.3 18 29.4 C22.9 27.3 26.4 22.8 26.4 17.2 V9.5 C23.2 9 20.2 8 18 6.4 Z" stroke="rgba(255,255,255,0.45)" stroke-width="1" stroke-linejoin="round"/>
    <path d="M13.2 18.2 L16.6 21.6 L23.2 14.6" stroke="#86efac" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  const MOBILE_BADGE_SVG = `<svg class="mobile-badge-svg" width="22" height="22" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M18 3.2 C15.2 5.4 11.4 6.6 6.8 7.2 V17.4 C6.8 24.6 11.4 30.2 18 32.8 C24.6 30.2 29.2 24.6 29.2 17.4 V7.2 C24.6 6.6 20.8 5.4 18 3.2 Z" fill="#1d4ed8" stroke="#0f2f6b" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M18 4.4 C15.4 6.4 11.9 7.5 8 8.1 V17.3 C8 23.8 12.1 28.9 18 31.3 Z" fill="rgba(255,255,255,0.16)"/>
    <path d="M13.2 18.2 L16.6 21.6 L23.2 14.6" stroke="#86efac" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  const QUICK_TOPICS = [
    { en: "Tigo / +Móvil / Starlink", es: "Tigo / +Móvil / Starlink", de: "Tigo / +Móvil / Starlink", href: "configure-isp.html" },
    { en: "Wi-Fi password", es: "Contraseña Wi-Fi", de: "WLAN-Passwort", href: "configure-router.html#step-2" },
    { en: "Password manager", es: "Gestor de contraseñas", de: "Passwort-Manager", href: "passwords.html#step-1" },
    { en: "Credit freeze / APC", es: "Congelar crédito / APC", de: "Kreditsperre / APC", href: "identity-defense.html#step-1" },
    { en: "Fake virus pop-up", es: "Aviso falso de virus", de: "Falsche Virus-Warnung", href: "hacked.html" },
    { en: "Email forwarding", es: "Reenvío de correo", de: "E-Mail-Weiterleitung", href: "identity-defense.html#step-4" }
  ];

  const SEARCH_ITEMS = [
    {
      href: "hacked.html",
      badgeEn: "Emergency • 5 Steps",
      badgeEs: "Emergencia • 5 Pasos",
      badgeDe: "Notfall • 5 Schritte",
      titleEn: "I Think I Was Hacked! (Emergency Triage)",
      titleEs: "¡Creo que Me Hackearon! (Lista de Emergencia)",
      titleDe: "Ich glaube, ich wurde gehackt! (Notfall-Checkliste)",
      descEn: "Calm 5-step checklist if you clicked a scam link, saw an unauthorized bank/Yappy/Zelle charge, or got a fake virus pop-up.",
      descEs: "Lista tranquila en 5 pasos si tocaste un enlace falso, viste un cargo extraño en el banco/Yappy/Zelle o salió un aviso falso de virus.",
      descDe: "Ruhige 5-Schritte-Checkliste, wenn Sie auf einen Betrugslink geklickt, eine fremde Abbuchung gesehen oder eine falsche Virus-Warnung erhalten haben.",
      keywords: "hacked scam phishing virus alert pop-up popup microsoft apple remote access stolen card fraud bank yappy zelle panic emergency estafa hackeado robaron fraude tarjeta gehackt betrug notfall warnung karte bank hilfe rettung"
    },
    {
      href: "identity-defense.html#step-4",
      badgeEn: "Guide 3 • Step 4",
      badgeEs: "Guía 3 • Paso 4",
      badgeDe: "Leitfaden 3 • Schritt 4",
      titleEn: "Check Email Auto-Forwarding & Hidden Rules",
      titleEs: "Revisar Reenvío Automático y Reglas de Correo",
      titleDe: "E-Mail-Weiterleitung & versteckte Regeln prüfen",
      descEn: "Step-by-step instructions for Gmail, Outlook/Hotmail, Yahoo Mail, and Apple iCloud to remove secret attacker forwarding rules.",
      descEs: "Instrucciones paso a paso para Gmail, Outlook/Hotmail, Yahoo Mail y Apple iCloud para borrar reglas ocultas de reenvío.",
      descDe: "Schritt-für-Schritt-Anleitung für Gmail, Outlook/Hotmail, Yahoo Mail und Apple iCloud, um versteckte Weiterleitungen zu entfernen.",
      keywords: "email autoforwarding auto forwarding gmail outlook hotmail yahoo icloud apple recovery filters rules backdoor correo reenvio reglas filtros recuperacion weiterleitung regeln filter wiederherstellung postfach"
    },
    {
      href: "identity-defense.html#step-1",
      badgeEn: "Guide 3 • Step 1",
      badgeEs: "Guía 3 • Paso 1",
      badgeDe: "Leitfaden 3 • Schritt 1",
      titleEn: "Freeze Your Credit (U.S.) & Panama APC Experian Alerts",
      titleEs: "Congelar Crédito (EE.UU.) y Alertas APC Experian (Panamá)",
      titleDe: "Kreditsperre (USA) & Panama APC Experian Warnungen",
      descEn: "Official 100% free credit freeze links & phone numbers for Equifax, Experian, TransUnion, plus Panama APC Experian alerts.",
      descEs: "Enlaces oficiales 100% gratis para Equifax, Experian y TransUnion, más alertas APC Experian en Panamá.",
      descDe: "Offizielle kostenlose Links & Telefonnummern für Equifax, Experian, TransUnion sowie APC Experian Warnungen in Panama.",
      keywords: "credit freeze equifax experian transunion apc panama identity theft loan ssn bureau congelar credito historial prestamo robo identidad kredit sperren kreditsperre schufa identitaetsdiebstahl"
    },
    {
      href: "identity-defense.html#step-2",
      badgeEn: "Guide 3 • Step 2",
      badgeEs: "Guía 3 • Paso 2",
      badgeDe: "Leitfaden 3 • Schritt 2",
      titleEn: "Lock Your Mobile Number Against SIM-Swapping",
      titleEs: "Proteger tu Celular Contra Robo de SIM (SIM-Swap)",
      titleDe: "Handynummer gegen SIM-Swapping schützen",
      descEn: "Set a carrier Port-Out / Number Lock PIN on Verizon, AT&T, T-Mobile, Boost Mobile, Tigo, or +Móvil plus a phone SIM PIN.",
      descEs: "Activa un PIN de portabilidad o restricción de cambio de SIM en Tigo, +Móvil, Boost Mobile, Verizon, AT&T o T-Mobile y PIN de chip.",
      descDe: "Richten Sie eine Rufnummern-Sperre / PIN bei Tigo, +Móvil, Boost Mobile, Verizon, AT&T oder T-Mobile sowie eine SIM-PIN am Handy ein.",
      keywords: "sim swap swapping cell phone number hijack port out pin verizon att tmobile boost mobile tigo movil chip celular portabilidad numero handynummer mobilfunk sim-pin sperre"
    },
    {
      href: "boost_mobile_number_lock_guide.html",
      badgeEn: "Guide 3 • Boost Mobile",
      badgeEs: "Guía 3 • Boost Mobile",
      badgeDe: "Leitfaden 3 • Boost Mobile",
      titleEn: "Boost Mobile: Lock Your Mobile Number & SIM PIN",
      titleEs: "Boost Mobile: Bloquea tu Número Celular y PIN de SIM",
      titleDe: "Boost Mobile: Handynummer & SIM-PIN sperren",
      descEn: "How Boost Mobile's built-in Port-Out protection, 4-digit Account Security PIN, and iPhone/Android SIM PIN work — plus PUK & carrier-switch recovery.",
      descEs: "Cómo funciona la protección de portabilidad de Boost Mobile, el PIN de seguridad de 4 dígitos y el PIN de SIM en iPhone/Android, con recuperación PUK.",
      descDe: "Wie der Portierungsschutz von Boost Mobile, die 4-stellige Konto-PIN und die iPhone/Android SIM-PIN funktionieren – inklusive PUK-Hilfe.",
      keywords: "boost mobile port out transfer pin account security pin sim pin puk 833-502-6678 611 rainbow esim iphone android pixel samsung number lock handynummer sperren"
    },
    {
      href: "identity-defense.html#step-3",
      badgeEn: "Guide 3 • Step 3",
      badgeEs: "Guía 3 • Paso 3",
      badgeDe: "Leitfaden 3 • Schritt 3",
      titleEn: "Move Off SMS Text Codes (Authenticator App & YubiKey)",
      titleEs: "Dejar Atrás Códigos SMS (App Autenticadora y YubiKey)",
      titleDe: "Weg von SMS-Codes (Authenticator-App & YubiKey)",
      descEn: "Switch your primary email, bank, and Apple/Google logins from text codes to an authenticator app, passkey, or YubiKey.",
      descEs: "Cambia tus cuentas principales de mensajes SMS a una app autenticadora, passkey o llave física YubiKey.",
      descDe: "Stellen Sie E-Mail, Bank und Apple/Google von SMS-Codes auf eine Authenticator-App, Passkey oder YubiKey um.",
      keywords: "sms text 2fa mfa authenticator app google authenticator passkey yubikey hardware security key codigo mensaje verificacion llave fisica zweifaktor sicherheitsschluessel"
    },
    {
      href: "yubikey-walkthrough.html",
      badgeEn: "Guide 3 • YubiKey Walkthrough",
      badgeEs: "Guía 3 • Guía YubiKey",
      badgeDe: "Leitfaden 3 • YubiKey-Guide",
      titleEn: "YubiKey Setup Walkthrough (Google, Yahoo & Microsoft)",
      titleEs: "Guía Paso a Paso de YubiKey (Google, Yahoo y Microsoft)",
      titleDe: "YubiKey-Einrichtung (Google, Yahoo & Microsoft)",
      descEn: "Calm, step-by-step visual walkthrough for registering primary & backup Yubico security keys on Google, Yahoo, and Microsoft with Two-Window testing.",
      descEs: "Recorrido visual paso a paso para registrar llaves físicas YubiKey (diaria y respaldo) en Google, Yahoo y Microsoft con pruebas en Dos Ventanas.",
      descDe: "Ruhige Schritt-für-Schritt-Anleitung für Haupt- und Ersatz-YubiKeys bei Google, Yahoo und Microsoft inkl. Zwei-Fenster-Test.",
      keywords: "yubikey yubico hardware security key fido2 passkey google gmail yahoo microsoft outlook onedrive app password account key pin backup two window llave fisica sicherheitsschluessel"
    },
    {
      href: "configure-isp.html",
      badgeEn: "Router • Visual Guides",
      badgeEs: "Router • Guías Visuales",
      badgeDe: "Router • Bildanleitungen",
      titleEn: "Tigo, +Móvil & Starlink Router Visual Guides",
      titleEs: "Guías Visuales de Routers: Tigo, +Móvil y Starlink",
      titleDe: "Bildanleitungen für Tigo-, +Móvil- & Starlink-Router",
      descEn: "Step-by-step screens for Arris, Huawei, ZTE, Technicolor, Sagemcom, Hitron, Sercomm, and Starlink Gen 3 / Gen 2 / Mini.",
      descEs: "Pantallas paso a paso para Arris, Huawei, ZTE, Technicolor, Sagemcom, Hitron, Sercomm y Starlink Gen 3 / Gen 2 / Mini.",
      descDe: "Schritt-für-Schritt-Ansichten für Arris, Huawei, ZTE, Technicolor, Sagemcom, Hitron, Sercomm und Starlink Gen 3 / Gen 2 / Mini.",
      keywords: "tigo movil cable wireless starlink gen 3 gen 2 mini arris huawei zte technicolor sagemcom hitron sercomm 192.168.0.1 192.168.1.1 192.168.100.1 admin ip sticker bypass bridge mode modo puente proveedor anbieter aufkleber wlan"
    },
    {
      href: "configure-isp.html",
      minLevel: "intermediate",
      badgeEn: "Intermediate • Router",
      badgeEs: "Intermedio • Router",
      badgeDe: "Fortgeschritten • Router",
      titleEn: "Put Your ISP Box Into Bridge Mode / Starlink Bypass Mode",
      titleEs: "Activar Modo Puente (Bridge) o Modo Bypass en Starlink",
      titleDe: "Anbieter-Box in Bridge-Modus / Starlink Bypass-Modus schalten",
      descEn: "Strip your ISP modem down to a plain pass-through pipe with Wi-Fi off behind your own UniFi or Firewalla router.",
      descEs: "Deja la caja del proveedor en modo puente estricto con Wi-Fi apagado detrás de tu propio router UniFi o Firewalla.",
      descDe: "Reduzieren Sie das Anbieter-Modem auf reine Durchleitung ohne WLAN hinter Ihrem eigenen UniFi- oder Firewalla-Router.",
      keywords: "bridge mode modo puente pass through passthrough bypass mode starlink coax fiber ont modem tigo movil brueckenmodus durchleitung"
    },
    {
      href: "index.html",
      badgeEn: "Router • Step 1",
      badgeEs: "Router • Paso 1",
      badgeDe: "Router • Schritt 1",
      titleEn: "Why ISP Routers Carry Hidden Risks (TR-069 Backdoor)",
      titleEs: "Por Qué el Router del Proveedor Tiene Riesgos (TR-069)",
      titleDe: "Warum Anbieter-Router Risiken bergen (TR-069 Fernzugriff)",
      descEn: "Understand remote ISP management access and choose whether to replace your ISP box or lock it down.",
      descEs: "Entiende el acceso remoto del proveedor y elige si reemplazar la caja del proveedor o asegurarla.",
      descDe: "Verstehen Sie den Fernzugriff des Internetanbieters und wählen Sie zwischen eigenem Router oder Absichern.",
      keywords: "isp router risks backdoor tr-069 tr069 remote access tigo movil replace keep riesgos proveedor puerta trasera risiken fernzugriff hintertuer anbieter ersetzen"
    },
    {
      href: "buying-router.html",
      badgeEn: "Router • Step 2",
      badgeEs: "Router • Paso 2",
      badgeDe: "Router • Schritt 2",
      titleEn: "Buying Your Own Secure Router (Ubiquiti UniFi & Firewalla)",
      titleEs: "Comprar tu Propio Router Seguro (Ubiquiti UniFi y Firewalla)",
      titleDe: "Einen eigenen sicheren Router kaufen (Ubiquiti UniFi & Firewalla)",
      descEn: "Zero-subscription security-validated picks: UniFi Express 7, Dream Router 7, and Firewalla Purple/Gold.",
      descEs: "Equipos confiables sin cuotas mensuales: UniFi Express 7, Dream Router 7 y Firewalla Purple/Gold.",
      descDe: "Geprüfte Empfehlungen ohne monatliche Gebühren: UniFi Express 7, Dream Router 7 und Firewalla Purple/Gold.",
      keywords: "buy router ubiquiti unifi express 7 dream router firewalla purple gold ap7 firewall comprar equipo kaufen eigener"
    },
    {
      href: "configure-router.html#step-2",
      badgeEn: "Router • Setup & Videos",
      badgeEs: "Router • Configuración",
      badgeDe: "Router • Einrichtung & Videos",
      titleEn: "Set Up Your New Router, Wi-Fi Name & WPA3 Password",
      titleEs: "Configurar tu Router Nuevo, Nombre Wi-Fi y Clave WPA3",
      titleDe: "Neuen Router, WLAN-Namen & WPA3-Passwort einrichten",
      descEn: "Plug in your new router, set WPA3 security, enable automatic updates, and watch vetted UniFi & Firewalla setup videos.",
      descEs: "Conecta tu router nuevo, activa seguridad WPA3, actualizaciones automáticas y mira guías verificadas de UniFi y Firewalla.",
      descDe: "Schließen Sie Ihren neuen Router an, richten Sie WPA3 und automatische Updates ein und nutzen Sie geprüfte Videos.",
      keywords: "wifi wi-fi password ssid wpa3 setup configure unifi crosstalk firewalla automatic updates remote management rj45 ethernet video youtube clave red wlan passwort einrichten"
    },
    {
      href: "configure-router.html#lockdownDrawer",
      minLevel: "intermediate",
      badgeEn: "Intermediate • Wi-Fi Lockdown",
      badgeEs: "Intermedio • Blindaje Wi-Fi",
      badgeDe: "Fortgeschritten • WLAN-Schutz",
      titleEn: "Extra Router Lockdown: Guest/IoT Wi-Fi, Quad9 DNS, UPnP & WPS",
      titleEs: "Blindaje Extra: Wi-Fi Invitados/IoT, DNS Quad9, UPnP y WPS",
      titleDe: "Extra Router-Schutz: Gäste-/IoT-WLAN, Quad9 DNS, UPnP & WPS",
      descEn: "Isolate smart TVs & cameras, switch DNS to Quad9 (9.9.9.9) or Cloudflare (1.1.1.2), turn off UPnP/WPS, and set alerts.",
      descEs: "Separa televisores y cámaras, cambia DNS a Quad9 (9.9.9.9) o Cloudflare (1.1.1.2), apaga UPnP/WPS y activa alertas.",
      descDe: "Trennen Sie Smart-TVs & Kameras im Gäste-WLAN, nutzen Sie Quad9/Cloudflare DNS und schalten Sie UPnP/WPS aus.",
      keywords: "guest wifi iot smart home tv camera dns quad9 9.9.9.9 cloudflare 1.1.1.2 upnp wps mac address whitelist allowlist quarantine invitados camaras gaeste wlan kamera"
    },
    {
      href: "dns-hijacking.html",
      badgeEn: "1-Page Visual • DNS Security",
      badgeEs: "Visual 1 Página • Seguridad DNS",
      badgeDe: "1-Seiten-Grafik • DNS-Sicherheit",
      titleEn: 'Why "amazon.com" Doesn\'t Exist — DNS Hijacking Explained',
      titleEs: 'Por Qué "amazon.com" No Existe — Secuestro DNS Explicado',
      titleDe: 'Warum "amazon.com" nicht existiert — DNS-Hijacking erklärt',
      descEn: "1-page printable infographic showing how domain names are lookup keys for IP addresses, how hacking an ISP swaps your DNS translator, and 4 ways to stop it.",
      descEs: "Infografía imprimible de 1 página: los dominios son claves de búsqueda para direcciones IP, cómo un hackeo al ISP secuestra el DNS y 4 formas de frenarlo.",
      descDe: "Druckbare 1-Seiten-Infografik: Domainnamen sind nur Nachschlageschlüssel für IP-Adressen, wie ein ISP-Hack DNS-Hijacking ermöglicht und 4 Schutzmaßnahmen.",
      keywords: "dns hijacking amazon.com ip address lookup key translator isp hacked doh dns over https quad9 cloudflare certificate warning infographic persistence locked out reboot factory reset firmware backdoor secuestro dns direccion ip traductor proveedor hijacking uebersetzer"
    },
    {
      href: "firewall-behind-isp.html",
      badgeEn: "1-Page Visual • Home Network",
      badgeEs: "Visual 1 Página • Red en Casa",
      badgeDe: "1-Seiten-Grafik • Heimnetz",
      titleEn: "Can I Put My Own Firewall Behind My ISP Router? (Pros & Cons)",
      titleEs: "¿Puedo Poner Mi Propio Firewall Detrás del Router del Proveedor?",
      titleDe: "Eigene Firewall hinter dem Anbieter-Router — Vor- & Nachteile",
      descEn: "Plain-English 1-page visual guide comparing Pass-Through (Bridge Mode), Two Doors (Double NAT), and full router replacement — pros, cons, and 3 simple wiring rules.",
      descEs: "Guía visual de 1 página en lenguaje claro: Modo Puente, Doble NAT y reemplazo total — pros, contras y 3 reglas sencillas para conectarlo bien.",
      descDe: "Verständliche 1-Seiten-Grafik: Bridge-Modus, Doppel-NAT und kompletter Router-Tausch im Vergleich — Vor-, Nachteile und 3 einfache Anschlussregeln.",
      keywords: "firewall behind isp router bridge mode ip passthrough double nat two doors replace router pros cons unifi firewalla opnsense wifi off bypass trap firewall detras router proveedor modo puente doble nat ventajas desventajas firewall hinter anbieter router bridge modus doppel nat vor nachteile"
    },
    {
      href: "passwords.html#passwordBreachReassurance",
      badgeEn: "Guide 2 • Password Safety",
      badgeEs: "Guía 2 • Seguridad de Claves",
      badgeDe: "Leitfaden 2 • Passwort-Sicherheit",
      titleEn: "Are Password Managers Safe After a Breach? (Zero-Knowledge & Video)",
      titleEs: "¿Son Seguros los Gestores de Contraseñas Tras una Filtración? (Video)",
      titleDe: "Sind Passwort-Manager nach einem Vorfall sicher? (Video & Erklärung)",
      descEn: "Why you shouldn't delete your password manager after breach headlines — zero-knowledge encryption, strong 4–6 word master passphrases, and Cyber Alex's 7-min explainer.",
      descEs: "Por qué no debes borrar tu gestor tras noticias de filtraciones — cifrado de conocimiento cero, frases maestras de 4–6 palabras y video de 7 min de Cyber Alex.",
      descDe: "Warum Sie Ihren Passwort-Manager trotz Schlagzeilen behalten sollten — Zero-Knowledge-Verschlüsselung, starke 4–6-Wörter-Passphrasen und 7-Min.-Video.",
      keywords: "password safety hacked breach delete password manager zero knowledge encryption brute force credential stuffing cyber alex youtube video 6 words seguridad contraseñas hackeado filtracion borrar passwort sicherheit gehackt datenleck"
    },
    {
      href: "passwords.html#step-1",
      badgeEn: "Guide 2 • Step 1",
      badgeEs: "Guía 2 • Paso 1",
      badgeDe: "Leitfaden 2 • Schritt 1",
      titleEn: "Pick a Trusted Password Manager (Bitwarden, 1Password, Proton Pass)",
      titleEs: "Elegir un Gestor de Contraseñas (Bitwarden, 1Password, Proton Pass)",
      titleDe: "Geprüften Passwort-Manager wählen (Bitwarden, 1Password, Proton Pass)",
      descEn: "Stop reusing passwords with an independently audited vault—includes vetted beginner setup videos for Bitwarden & 1Password.",
      descEs: "Deja de repetir claves con una bóveda auditada—incluye videos verificados para configurar Bitwarden y 1Password.",
      descDe: "Schluss mit doppelten Passwörtern dank geprüftem Tresor – inklusive Einsteiger-Videos für Bitwarden & 1Password.",
      keywords: "password manager vault bitwarden 1password proton pass keepassxc offline local autofill lastpass gestor contraseñas boveda passwort passwortmanager tresor"
    },
    {
      href: "passwords.html#step-2",
      badgeEn: "Guide 2 • Step 2",
      badgeEs: "Guía 2 • Paso 2",
      badgeDe: "Leitfaden 2 • Schritt 2",
      titleEn: "Master Passphrase & Offline Backup Labels (Brother P-Touch)",
      titleEs: "Frase Maestra y Etiquetas de Respaldo (Brother P-Touch)",
      titleDe: "Master-Passphrase & Offline-Notfall-Etiketten (Brother P-Touch)",
      descEn: "Create a 4–6 word passphrase and keep redundant unlabeled offline copies (with optional air-gapped label printer & ribbon tips).",
      descEs: "Crea una frase de 4–6 palabras y guarda copias sin rotular en 2+ sitios seguros (con consejos de etiquetadora y cinta).",
      descDe: "Erstellen Sie eine 4–6-Wörter-Passphrase und bewahren Sie unbeschriftete Offline-Kopien sicher an 2+ Orten auf.",
      keywords: "master password passphrase backup emergency kit label printer brother p-touch ptd220 ribbon memory safe wallet frase maestra respaldo etiquetadora cinta masterpasswort notfall kopie etikettendrucker"
    },
    {
      href: "passwords.html#step-3",
      badgeEn: "Guide 2 • Step 3",
      badgeEs: "Guía 2 • Paso 3",
      badgeDe: "Leitfaden 2 • Schritt 3",
      titleEn: "Protect Your Big 3 Accounts + Set Up an Authenticator App (2FA)",
      titleEs: "Asegurar tus 3 Cuentas Clave + App Autenticadora (2FA)",
      titleDe: "Ihre 3 wichtigsten Konten schützen + Authenticator-App (2FA)",
      descEn: "Upgrade your Primary Email, Bank, and Apple/Google logins first and turn on 2-Step Verification with a 3-minute video guide.",
      descEs: "Cambia primero tu Correo, Banco y cuenta Apple/Google y activa Verificación en 2 Pasos con guía en video de 3 minutos.",
      descDe: "Sichern Sie zuerst Haupt-E-Mail, Bank und Apple/Google mit starken Passwörtern und 2-Faktor-Schutz (2FA).",
      keywords: "big 3 email bank apple google 2fa two factor authentication authenticator app qr code verificacion dos pasos konten zweifaktor anmeldung"
    },
    {
      href: "passwords.html#step-4",
      badgeEn: "Guide 2 • Step 4",
      badgeEs: "Guía 2 • Paso 4",
      badgeDe: "Leitfaden 2 • Schritt 4",
      titleEn: "Turn Off Chrome, Safari & Edge Built-In Password Saving",
      titleEs: "Apagar el Guardado de Contraseñas del Navegador",
      titleDe: "Passwort-Speichern in Chrome, Safari & Edge ausschalten",
      descEn: "Disable browser password pop-ups so every new login saves cleanly into your encrypted password manager.",
      descEs: "Desactiva el aviso del navegador para que todas tus claves nuevas entren directo a tu bóveda cifrada.",
      descDe: "Schalten Sie die Browser-Abfrage aus, damit alle neuen Zugangsdaten sauber in Ihrem verschlüsselten Tresor landen.",
      keywords: "chrome safari edge browser password saving disable turn off navegador guardar contraseñas speichern ausschalten"
    },
    {
      href: "scans.html#step-1",
      badgeEn: "Guide 4 • Step 1",
      badgeEs: "Guía 4 • Paso 1",
      badgeDe: "Leitfaden 4 • Schritt 1",
      titleEn: "Check If Your Email Was in a Data Breach (Have I Been Pwned)",
      titleEs: "Revisar Filtraciones de Correo (Have I Been Pwned)",
      titleDe: "E-Mail auf Datenlecks prüfen (Have I Been Pwned)",
      descEn: "Free 1-minute check at haveibeenpwned.com with breach alerts and a 4-minute walkthrough video.",
      descEs: "Revisión gratis de 1 minuto en haveibeenpwned.com con alertas y demostración en video de 4 minutos.",
      descDe: "Kostenloser 1-Minuten-Check auf haveibeenpwned.com mit Warnmeldungen und 4-Minuten-Video.",
      keywords: "have i been pwned hibp breach leak email leaked password check filtracion correo filtrado datenleck pruefen"
    },
    {
      href: "scans.html#step-2",
      badgeEn: "Guide 4 • Step 2",
      badgeEs: "Guía 4 • Paso 2",
      badgeDe: "Leitfaden 4 • Schritt 2",
      titleEn: "Audit Home Wi-Fi Devices (Fing) & Open Router Ports (ShieldsUP!)",
      titleEs: "Revisar Equipos en tu Wi-Fi (Fing) y Puertos (ShieldsUP!)",
      titleDe: "WLAN-Geräte prüfen (Fing) & offene Router-Ports (ShieldsUP!)",
      descEn: "Spot unknown devices on your home Wi-Fi and optionally test router ports for Stealth status.",
      descEs: "Detecta equipos desconocidos en tu Wi-Fi y prueba si tu router tiene puertos abiertos.",
      descDe: "Erkennen Sie unbekannte Geräte in Ihrem WLAN und prüfen Sie optional Ihren Router auf offene Ports.",
      keywords: "fing unknown devices wifi scan grc shieldsup open ports stealth cgnat dispositivos desconocidos puertos geraete unbekannt wlan pruefen"
    },
    {
      href: "scans.html#step-3",
      badgeEn: "Guide 4 • Step 3",
      badgeEs: "Guía 4 • Paso 3",
      badgeDe: "Leitfaden 4 • Schritt 3",
      titleEn: "Run a Clean Malware Scan & Check System Updates",
      titleEs: "Hacer un Escaneo Limpio de Malware y Actualizaciones",
      titleDe: "Sauberen Malware-Scan & System-Updates ausführen",
      descEn: "Use built-in Windows Security (Defender) or Apple updates plus free on-demand Malwarebytes Free or ESET scans.",
      descEs: "Usa Seguridad de Windows (Defender) o actualizaciones de Apple más escaneos gratis con Malwarebytes Free o ESET.",
      descDe: "Nutzen Sie Windows-Sicherheit (Defender) oder Apple-Updates plus kostenlose Zweitmeinung mit Malwarebytes Free oder ESET.",
      keywords: "malware virus scan antivirus windows defender security malwarebytes eset mac updates escaneo limpieza actualizaciones virenscan virenpruefung"
    },
    {
      href: "scans.html#step-4",
      badgeEn: "Guide 4 • Step 4",
      badgeEs: "Guía 4 • Paso 4",
      badgeDe: "Leitfaden 4 • Schritt 4",
      titleEn: "Check Suspicious Links & Downloads Safely (VirusTotal)",
      titleEs: "Revisar Enlaces y Archivos Sospechosos (VirusTotal)",
      titleDe: "Verdächtige Links & Downloads sicher prüfen (VirusTotal)",
      descEn: "Scan unknown URLs or attachments across 70+ engines—and never upload private bank or ID documents.",
      descEs: "Analiza enlaces o adjuntos desconocidos en más de 70 motores—y nunca subas documentos privados o bancarios.",
      descDe: "Prüfen Sie unbekannte Links oder Anhänge mit über 70 Scannern – laden Sie niemals private Dokumente hoch.",
      keywords: "virustotal suspicious link attachment download pdf privacy rule enlace sospechoso archivo descarga verdaechtig anhang datei"
    },
    {
      href: "preparedness.html#step-1",
      badgeEn: "Guide 5 • Outage Resilience",
      badgeEs: "Guía 5 • Preparación Offline",
      badgeDe: "Leitfaden 5 • Ausfall-Vorsorge",
      titleEn: "Cyber Outage Preparedness (2nd Bank, Offline Records & 3–7 Day Buffer)",
      titleEs: "Preparación ante Apagones (2.º Banco, Copias Offline y Reserva 3–7 Días)",
      titleDe: "Vorsorge für Cyber-Ausfälle (2. Bank, Offline-Unterlagen & 3–7 Tage Vorrat)",
      descEn: "Stay calm if a bank, retirement platform, or utility goes offline for days—backup bank, discreet cash, water/food, and scam defense.",
      descEs: "Mantén la calma si un banco o servicio público se cae por días—segundo banco, efectivo discreto, agua/comida y defensa contra estafas.",
      descDe: "Bleiben Sie ruhig bei Bank- oder Versorgungsausfällen – Zweitbank, diskretes Bargeld, Wasser/Vorräte und Betrugsschutz.",
      keywords: "outage preparedness cyber attack bank down cash water food medicine power bank offline statements pdf principal financial urgency trap qr code apagon efectivo agua comida medicamentos respaldo ausfall stromausfall bargeld vorsorge notvorrat"
    },
    {
      href: "bank-protection.html",
      badgeEn: "Awareness • Bank Protections",
      badgeEs: "Conciencia • Seguro Bancario",
      badgeDe: "Wissen • Bankschutz",
      titleEn: "Bank Insurance vs. Fraud Protection (U.S. FDIC / Reg E, Canada CDIC & Panama)",
      titleEs: "Seguro Bancario vs. Protección contra Fraude (EE.UU. FDIC/Reg E, Canadá CDIC y Panamá)",
      titleDe: "Bankversicherung vs. Betrugsschutz (USA FDIC/Reg E, Kanada CDIC & Panama)",
      descEn: "FDIC & CDIC cover bank insolvency (even from a cyberattack); U.S. Regulation E & Canadian Bank Security Guarantees govern individual account theft.",
      descEs: "FDIC y CDIC cubren quiebra del banco (incluso por ciberataque); Regulación E (EE.UU.) y las Garantías Bancarias (Canadá) rigen el robo individual.",
      descDe: "FDIC & CDIC schützen bei Bankinsolvenz (auch durch Cyberangriff); US Regulation E & kanadische Sicherheitsgarantien regeln Kontodiebstahl.",
      keywords: "bank insurance deposit insurance fdic cdic regulation e reg e 1005.6 fraud reimbursement void mfa password reuse canada usa panama insolvency seguro bancario depositos fraude einlagensicherung"
    },
    {
      href: "you-can-do-this.html",
      badgeEn: "Getting Started • Calm Reset",
      badgeEs: "Para Empezar • Pausa Tranquila",
      badgeDe: "Erste Schritte • Kurze Pause",
      titleEn: "You Can Do This! (1-Minute Breathing & Anti-Anxiety Guide)",
      titleEs: "¡Tú Puedes Hacerlo! (Respiración de 1 Minuto y Apoyo)",
      titleDe: "Sie schaffen das! (1-Minuten-Atempause & Beruhigung)",
      descEn: "Guided 4-4-4-4 box breathing circle and reassuring truths if cybersecurity feels intimidating or stressful.",
      descEs: "Círculo guiado de respiración cuadrada 4-4-4-4 y verdades tranquilizadoras si la tecnología te genera estrés.",
      descDe: "Geführte 4-4-4-4-Atemübung und beruhigende Tipps, wenn sich Technik oder Cybersicherheit stressig anfühlen.",
      keywords: "calm anxiety overwhelmed nervous stress breathe breathing timer encouragement senior beginner tranquilo estres respiracion ansiedad ruhe atmen pause nervositaet senioren"
    },
    {
      href: "overview.html#videosHeading",
      badgeEn: "Watch & Learn",
      badgeEs: "Aprende Viendo",
      badgeDe: "Ansehen & Lernen",
      titleEn: "Trusted YouTube Help Channels (CISA, Cyber-Seniors, All Things Secured)",
      titleEs: "Canales Confiables en YouTube (CISA, Cyber-Seniors, All Things Secured)",
      titleDe: "Vertrauenswürdige YouTube-Kanäle (CISA, Cyber-Seniors, All Things Secured)",
      descEn: "Plain-English video libraries for seniors and everyday people—external links only with zero tracking cookies.",
      descEs: "Canales educativos claros y sin cookies de rastreo para adultos mayores y personas comunes.",
      descDe: "Klare Lernvideos für Einsteiger und Senioren (Englisch mit Untertiteln) – reine Links ohne Tracking-Cookies.",
      keywords: "youtube videos cisa cyber-seniors cyber seniors all things secured watch learn tutoriales canales anleitungen"
    },
    {
      href: "configure-router.html#rollbackDrawer",
      badgeEn: "Safety Net • Router Undo",
      badgeEs: "Red de Seguridad • Router",
      badgeDe: "Sicherheitsnetz • Router Rückgängig",
      titleEn: "Undo, Roll Back, or Factory-Reset Your Router",
      titleEs: "Deshacer, Revertir o Reiniciar de Fábrica tu Router",
      titleDe: "Router-Änderungen rückgängig machen oder zurücksetzen",
      descEn: "Swap back to your old ISP box, revert a single Wi-Fi/DNS/MAC setting, or use the 10-second pinhole reset.",
      descEs: "Vuelve a tu router anterior, revierte un ajuste de Wi-Fi/DNS/MAC o usa el reinicio de fábrica de 10 segundos.",
      descDe: "Alten Anbieter-Router wieder anschließen, einzelne WLAN-/DNS-/MAC-Einstellungen zurücknehmen oder 10-Sekunden-Reset.",
      keywords: "undo rollback revert mistake factory reset pinhole locked out router dns mac guest wifi deshacer revertir error reiniciar fabrica rueckgaengig zuruecksetzen fehler werkszustand"
    },
    {
      href: "configure-isp.html#rollbackDrawer",
      badgeEn: "Safety Net • ISP Undo",
      badgeEs: "Red de Seguridad • Proveedor",
      badgeDe: "Sicherheitsnetz • Anbieter-Router",
      titleEn: "Undo Bridge / Bypass Mode or Factory-Reset ISP Router",
      titleEs: "Deshacer Modo Puente / Bypass o Reiniciar Router del Proveedor",
      titleDe: "Bridge-/Bypass-Modus beenden oder Anbieter-Router zurücksetzen",
      descEn: "Return a Tigo, +Móvil, or Starlink router to normal Wi-Fi or restore factory sticker defaults.",
      descEs: "Devuelve el Wi-Fi normal a tu router Tigo, +Móvil o Starlink o restaura la etiqueta de fábrica.",
      descDe: "Tigo-, +Móvil- oder Starlink-Router zurück ins normale WLAN setzen oder Aufkleber-Werkseinstellungen herstellen.",
      keywords: "undo rollback bridge mode bypass mode starlink tigo mas movil factory reset pinhole sticker default modo router deshacer modo puente reiniciar rueckgaengig zuruecksetzen"
    },
    {
      href: "passwords.html#rollbackDrawer",
      badgeEn: "Safety Net • Passwords & 2FA Undo",
      badgeEs: "Red de Seguridad • Contraseñas y 2FA",
      badgeDe: "Sicherheitsnetz • Passwörter & 2FA",
      titleEn: "Undo a Password, 2FA, or Emergency Label Mistake",
      titleEs: "Deshacer un Error de Contraseña, 2FA o Etiqueta",
      titleDe: "Passwort-, 2FA- oder Etiketten-Fehler rückgängig machen",
      descEn: "Use the Two-Window Rule, Password History, backup codes, or safely delete wrong entries, labels, and CSV exports.",
      descEs: "Usa la Regla de Dos Ventanas, Historial de Contraseñas, códigos de respaldo o borra entradas, etiquetas y CSV erróneos.",
      descDe: "Zwei-Fenster-Regel, Passwort-Verlauf, Wiederherstellungscodes nutzen oder falsche Einträge und CSV-Dateien sicher löschen.",
      keywords: "undo rollback mistake password history 2fa backup codes delete duplicate csv export shred trash vault deshacer historial borrar etiqueta rueckgaengig loeschen fehler"
    },
    {
      href: "identity-defense.html#rollbackDrawer",
      badgeEn: "Safety Net • Credit & SIM Undo",
      badgeEs: "Red de Seguridad • Crédito y SIM",
      badgeDe: "Sicherheitsnetz • Kredit & SIM",
      titleEn: "Unfreeze Credit, Unlock SIM PIN, or Undo Email Rule Deletion",
      titleEs: "Descongelar Crédito, Quitar PIN SIM o Deshacer Reglas de Correo",
      titleDe: "Kreditsperre aufheben, SIM-PIN entfernen oder E-Mail-Regeln wiederherstellen",
      descEn: "Temporarily thaw a free U.S. credit freeze, turn off APC alerts, unlock a carrier PIN, or recreate email filters.",
      descEs: "Levanta temporalmente un congelamiento en EE.UU., apaga alertas APC, desbloquea tu PIN celular o recrea filtros.",
      descDe: "US-Kreditsperre kostenlos pausieren, APC-Warnungen ausschalten, Anbieter-PIN lösen oder E-Mail-Filter neu anlegen.",
      keywords: "unfreeze thaw lift credit freeze equifax experian transunion apc unlock sim pin puk email filter forwarding rule undo deshacer descongelar entsperren aufheben rueckgaengig"
    },
    {
      href: "hacked.html#rollbackDrawer",
      badgeEn: "Safety Net • False Alarm / Undo",
      badgeEs: "Red de Seguridad • Falsa Alarma",
      badgeDe: "Sicherheitsnetz • Fehlalarm / Rückgängig",
      titleEn: "False Alarm or Undo Emergency Hacked Steps",
      titleEs: "¿Falsa Alarma? Qué Se Puede Deshacer en Emergencia",
      titleDe: "Fehlalarm? Welche Notfall-Schritte sich rückgängig machen lassen",
      descEn: "Reconnect Wi-Fi safely, unlock a temporarily frozen card, restore quarantined files, and avoid deleting evidence.",
      descEs: "Reconecta el Wi-Fi, desbloquea una tarjeta congelada, restaura archivos en cuarentena y guarda capturas antes de borrar.",
      descDe: "WLAN sicher wieder verbinden, temporäre Kartensperre aufheben, Quarantäne-Dateien wiederherstellen und Beweise sichern.",
      keywords: "false alarm reconnect wifi unlock card freeze sign out devices quarantine restore undo hacked mistake falsa alarma reconectar desbloquear cuarentena fehlalarm rueckgaengig wiederherstellen"
    },
    {
      href: "guided-walkthrough.html",
      badgeEn: "Guided Mode • Calm & Visual",
      badgeEs: "Modo Guiado • Tranquilo y Visual",
      badgeDe: "Geführter Modus • Ruhig & Visuell",
      titleEn: "Guide Me Step-by-Step (Friendly Illustrated Walkthrough)",
      titleEs: "Guíame Paso a Paso (Recorrido Visual Tranquilo)",
      titleDe: "Schritt-für-Schritt begleiten (Ruhiger Bild-Rundgang)",
      descEn: "One gentle screen at a time with friendly router & browser drawings, 'What is a router?' explainers, an inline 1-minute breather, and undo steps.",
      descEs: "Una pantalla tranquila a la vez con dibujos amigables de router y navegador, explicaciones claras, pausa de respiración y cómo deshacer.",
      descDe: "Ein ruhiger Bildschirm nach dem anderen mit freundlichen Zeichnungen, klaren Erklärungen, 1-Minuten-Atempause und Rückgängig-Schritten.",
      keywords: "guide me walkthrough step by step what is a router drawing visual anxiety overwhelmed beginner senior login ip address guiame recorrido tranquilo que es un router ansiedad schritt fuer schritt begleiten rundgang anfaenger"
    },
    {
      href: "#welcomeModal",
      badgeEn: "Start Here • Welcome",
      badgeEs: "Empieza Aquí • Bienvenida",
      badgeDe: "Start • Willkommen",
      titleEn: "Welcome Summary (4 Plain-English Pillars)",
      titleEs: "Resumen de Bienvenida (4 Pilares Claros)",
      titleDe: "Willkommens-Übersicht (4 verständliche Säulen)",
      descEn: "Reopen the calm 4-pillar overview: home internet, passwords, important accounts, and credit protection.",
      descEs: "Vuelve a abrir el resumen tranquilo de 4 pilares: internet de casa, contraseñas, cuentas clave y crédito.",
      descDe: "Öffnen Sie erneut die ruhige 4-Säulen-Übersicht: Heim-Internet, Passwörter, wichtige Konten und Kreditschutz.",
      keywords: "welcome start here intro overview summary beginners seniors bienvenidos resumen inicio portada willkommen uebersicht start"
    },
    {
      href: "disclaimer.html",
      badgeEn: "Legal & Privacy",
      badgeEs: "Legal y Privacidad",
      badgeDe: "Rechtliches & Datenschutz",
      titleEn: "Terms of Service, Privacy Promise & Disclaimer",
      titleEs: "Términos de Servicio, Privacidad y Aviso Legal",
      titleDe: "Nutzungsbedingungen, Datenschutz & Haftungsausschluss",
      descEn: "How this free educational guide works, why nothing leaves your browser, and zero affiliate commissions.",
      descEs: "Cómo funciona esta guía gratuita, por qué nada sale de tu navegador y cero comisiones de afiliados.",
      descDe: "Wie dieser kostenlose Ratgeber funktioniert, warum nichts Ihren Browser verlässt und null Provisionen.",
      keywords: "terms of service disclaimer legal privacy localStorage cookies tracking aviso legal terminos privacidad nutzungsbedingungen datenschutz haftungsausschluss impressum"
    }
  ];

  let searchGlobalBound = false;
  let lastSearchTrigger = null;
  let searchActiveIndex = -1;

  function normSearch(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ß/g, "ss")
      .trim();
  }

  function scoreSearchItem(item, tokens) {
    const titleEn = normSearch(item.titleEn);
    const titleEs = normSearch(item.titleEs);
    const titleDe = normSearch(item.titleDe);
    const descEn = normSearch(item.descEn);
    const descEs = normSearch(item.descEs);
    const descDe = normSearch(item.descDe);
    const kw = normSearch(item.keywords);
    const badge = normSearch(item.badgeEn + " " + item.badgeEs + " " + item.badgeDe);
    const all = `${titleEn} ${titleEs} ${titleDe} ${descEn} ${descEs} ${descDe} ${kw} ${badge}`;

    let score = 0;
    for (const tok of tokens) {
      if (!all.includes(tok)) return 0;
      if (titleEn.includes(tok) || titleEs.includes(tok) || titleDe.includes(tok)) score += 12;
      else if (kw.includes(tok)) score += 7;
      else if (badge.includes(tok)) score += 5;
      else score += 3;
    }
    return score;
  }

  function ensureSearchModal() {
    let backdrop = document.getElementById("searchModalBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "searchModalBackdrop";
      backdrop.className = "help-modal-backdrop search-modal-backdrop";
      backdrop.hidden = true;
      backdrop.innerHTML = `<div class="help-modal search-modal" id="searchModal" role="dialog" aria-modal="true" aria-labelledby="searchModalLabel" tabindex="-1"></div>`;
      document.body.appendChild(backdrop);

      backdrop.addEventListener("click", e => {
        if (e.target === backdrop) closeSearchModal();
      });
    }

    if (!searchGlobalBound) {
      searchGlobalBound = true;
      document.addEventListener("keydown", e => {
        const bd = document.getElementById("searchModalBackdrop");
        if (e.key === "Escape" && bd && !bd.hidden) {
          closeSearchModal();
          return;
        }
        if (e.key === "/" && (!bd || bd.hidden)) {
          const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
          const editable = document.activeElement && document.activeElement.isContentEditable;
          if (tag === "input" || tag === "textarea" || tag === "select" || editable) return;
          e.preventDefault();
          openSearchModal(document.getElementById("sidebarSearchBtn") || document.getElementById("mobileSearchBtn"));
        }
      });
    }
    return backdrop;
  }

  function renderSearchResults(query) {
    const body = document.getElementById("searchResultsBody");
    const clearBtn = document.getElementById("searchClearBtn");
    if (!body) return;

    const lang = getLang();
    const raw = (query || "").trim();
    if (clearBtn) clearBtn.hidden = !raw;
    searchActiveIndex = -1;

    if (!raw) {
      const chipsHtml = QUICK_TOPICS.map(t => `
        <a class="search-topic-chip" href="${t.href}">${t[lang] || t.en} &rarr;</a>
      `).join("");
      body.innerHTML = `
        <div class="search-section-label">${t3("Quick topics (tap any)", "Temas rápidos (toca cualquiera)", "Schnellthemen (antippen)")}</div>
        <div class="search-topics-grid">${chipsHtml}</div>
      `;
      body.querySelectorAll(".search-topic-chip").forEach(a => {
        a.addEventListener("click", () => closeSearchModal(true));
      });
      return;
    }

    const tokens = normSearch(raw).split(/\s+/).filter(Boolean);
    const ranked = SEARCH_ITEMS
      .map(item => ({ item, score: scoreSearchItem(item, tokens) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

    if (!ranked.length) {
      body.innerHTML = `
        <div class="search-empty">
          <strong>${t3("No exact matches found", "No encontramos coincidencias exactas", "Keine genauen Treffer gefunden")}</strong>
          <p>${t3(
            'Try everyday words like <em>Wi-Fi</em>, <em>Tigo</em>, <em>Starlink</em>, <em>credit</em>, <em>scam</em>, <em>Gmail</em>, or <em>Bitwarden</em>.',
            'Prueba palabras sencillas como <em>Tigo</em>, <em>Starlink</em>, <em>Wi-Fi</em>, <em>correo</em>, <em>estafa</em>, <em>crédito</em> o <em>Bitwarden</em>.',
            'Versuchen Sie einfache Wörter wie <em>WLAN</em>, <em>Tigo</em>, <em>Starlink</em>, <em>Passwort</em>, <em>Betrug</em>, <em>Kredit</em> oder <em>Bitwarden</em>.'
          )}</p>
        </div>
      `;
      return;
    }

    const resultsLabel = t3(
      `${ranked.length} ${ranked.length === 1 ? "match" : "matches"}`,
      `${ranked.length} ${ranked.length === 1 ? "resultado" : "resultados"}`,
      `${ranked.length} ${ranked.length === 1 ? "Treffer" : "Treffer"}`
    );

    const listHtml = ranked.map(({ item }, idx) => {
      const badge = lang === "es" ? item.badgeEs : lang === "de" ? item.badgeDe : item.badgeEn;
      const title = lang === "es" ? item.titleEs : lang === "de" ? item.titleDe : item.titleEn;
      const desc = lang === "es" ? item.descEs : lang === "de" ? item.descDe : item.descEn;
      const lvlAttr = item.minLevel ? ` data-search-min-level="${item.minLevel}"` : "";
      return `
        <li>
          <a class="search-result-item" href="${item.href}" data-result-idx="${idx}"${lvlAttr}>
            <div class="search-result-top">
              <span class="search-result-badge">${badge}</span>
              <span class="search-result-arrow" aria-hidden="true">&rarr;</span>
            </div>
            <div class="search-result-title">${title}</div>
            <div class="search-result-desc">${desc}</div>
          </a>
        </li>
      `;
    }).join("");

    body.innerHTML = `
      <div class="search-section-label">${resultsLabel}</div>
      <ul class="search-result-list">${listHtml}</ul>
    `;

    body.querySelectorAll(".search-result-item").forEach(link => {
      link.addEventListener("click", (e) => {
        const reqLvl = link.dataset.searchMinLevel;
        if (reqLvl && (LEVEL_RANK[reqLvl] || 1) > (LEVEL_RANK[getSecurityLevel()] || 1)) {
          setSecurityLevel(reqLvl, { pulse: true });
        }
        closeSearchModal(true);
        const href = link.getAttribute("href") || "";
        if (href === "#welcomeModal") {
          e.preventDefault();
          openWelcomeModal();
          return;
        }
        const hashIdx = href.indexOf("#");
        if (hashIdx !== -1) {
          const targetId = href.slice(hashIdx + 1);
          const sameEl = document.getElementById(targetId);
          if (sameEl && sameEl.tagName === "DETAILS") {
            sameEl.open = true;
            setTimeout(() => sameEl.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
          }
        }
      });
    });
  }

  function openSearchModal(triggerEl) {
    lastSearchTrigger = triggerEl || null;
    if (window._toggleMobileDrawer) window._toggleMobileDrawer(false);
    const backdrop = ensureSearchModal();
    const modal = backdrop.querySelector("#searchModal");
    if (!modal) return;

    const placeholder = t3(
      "Search anything (e.g., Wi-Fi, Tigo, Starlink, scam, Gmail...)",
      "Busca un tema (ej., Wi-Fi, Tigo, Starlink, estafa, correo...)",
      "Thema suchen (z. B. WLAN, Tigo, Starlink, Betrug, Passwort...)"
    );

    modal.innerHTML = `
      <div class="search-input-row">
        <span class="search-input-icon" aria-hidden="true">${MAGNIFIER_SVG}</span>
        <label id="searchModalLabel" for="siteSearchInput" class="sr-only">${t3("Search Personal Cybersecurity Plan", "Buscar en el Plan Personal de Ciberseguridad", "Persönlichen Cybersicherheitsplan durchsuchen")}</label>
        <input id="siteSearchInput" class="search-input" type="search" autocomplete="off" spellcheck="false" placeholder="${placeholder}" />
        <button type="button" class="search-clear-btn" id="searchClearBtn" hidden>${t3("Clear", "Borrar", "Leeren")}</button>
        <button type="button" class="help-modal-close search-close-btn" id="searchCloseBtn" aria-label="${t3("Close search", "Cerrar búsqueda", "Suche schließen")}" title="${t3("Close (Esc)", "Cerrar (Esc)", "Schließen (Esc)")}">&times;</button>
      </div>
      <div class="search-results-body" id="searchResultsBody"></div>
      <div class="search-modal-foot">
        <span>${t3("100% private — searches locally inside your browser.", "100% privado — busca localmente en tu navegador.", "100% privat — sucht nur lokal in Ihrem Browser.")}</span>
      </div>
    `;

    backdrop.hidden = false;
    document.body.classList.add("modal-open");

    const input = modal.querySelector("#siteSearchInput");
    const clearBtn = modal.querySelector("#searchClearBtn");
    const closeBtn = modal.querySelector("#searchCloseBtn");

    renderSearchResults("");

    input.addEventListener("input", () => renderSearchResults(input.value));
    input.addEventListener("keydown", e => {
      const items = modal.querySelectorAll(".search-result-item");
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        searchActiveIndex = (searchActiveIndex + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle("is-selected", i === searchActiveIndex));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        searchActiveIndex = (searchActiveIndex - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("is-selected", i === searchActiveIndex));
      } else if (e.key === "Enter" && searchActiveIndex >= 0 && items[searchActiveIndex]) {
        e.preventDefault();
        items[searchActiveIndex].click();
      }
    });

    clearBtn.addEventListener("click", () => {
      input.value = "";
      renderSearchResults("");
      input.focus();
    });

    closeBtn.addEventListener("click", () => closeSearchModal());
    setTimeout(() => input.focus(), 10);
  }

  function closeSearchModal(skipFocus) {
    const backdrop = document.getElementById("searchModalBackdrop");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (!skipFocus && lastSearchTrigger && document.body.contains(lastSearchTrigger)) {
      lastSearchTrigger.focus();
    }
  }

  let langMenuGlobalBound = false;

  function closeAllLangMenus() {
    document.querySelectorAll(".lang-picker").forEach(picker => {
      const btn = picker.querySelector('[aria-haspopup="menu"]');
      const menu = picker.querySelector(".lang-menu");
      if (btn) btn.setAttribute("aria-expanded", "false");
      if (menu) menu.hidden = true;
    });
  }

  function buildLangPickerHtml(options) {
    const opts = options || {};
    const btnId = opts.btnId || "langToggleBtn";
    const menuId = opts.menuId || "langMenu";
    const btnClass = opts.btnClass || "lang-toggle-btn";
    const curLang = getLang();
    const langs = (window.CyberI18n && typeof window.CyberI18n.getLanguages === "function")
      ? window.CyberI18n.getLanguages()
      : [{ code: "en", htmlLang: "en", label: "English", sub: "", flagSvg: "" }];
    const active = langs.find(l => l.code === curLang) || langs[0];
    const ariaLabel = t3(
      `Language: ${active.label} — choose language`,
      `Idioma: ${active.label} — elegir idioma`,
      `Sprache: ${active.label} — Sprache wählen`
    );

    const itemsHtml = langs.map(l => {
      const isAct = l.code === curLang;
      const subHtml = l.sub ? `<span class="lang-option-sub">${l.sub}</span>` : "";
      return `
        <button type="button" class="lang-option${isAct ? " active" : ""}" role="menuitemradio" aria-checked="${isAct}" data-lang="${l.code}" lang="${l.htmlLang}">
          ${l.flagSvg}
          <span class="lang-option-text"><span>${l.label}</span>${subHtml}</span>
          <span class="lang-option-check" aria-hidden="true">${isAct ? "&#10003;" : ""}</span>
        </button>
      `;
    }).join("");

    return `
      <div class="lang-picker" data-lang-picker="${btnId}">
        <button type="button" class="${btnClass}" id="${btnId}" lang="${active.htmlLang}" title="${ariaLabel}" aria-label="${ariaLabel}" aria-haspopup="menu" aria-expanded="false" aria-controls="${menuId}">
          ${active.flagSvg}<span>${active.label}</span><span class="lang-caret" aria-hidden="true">&#9662;</span>
        </button>
        <div class="lang-menu" id="${menuId}" role="menu" aria-label="${t3("Choose language", "Elegir idioma", "Sprache wählen")}" hidden>
          ${itemsHtml}
        </div>
      </div>
    `;
  }

  function bindLangPicker(container, onSelect) {
    if (!container) return;
    const picker = container.querySelector(".lang-picker");
    if (!picker) return;
    const btn = picker.querySelector('[aria-haspopup="menu"]');
    const menu = picker.querySelector(".lang-menu");
    if (!btn || !menu) return;

    function openMenu(focusFirst) {
      closeAllLangMenus();
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      if (focusFirst) {
        const target = menu.querySelector('.lang-option.active') || menu.querySelector('.lang-option');
        if (target) target.focus();
      }
    }

    function closeMenu(returnFocus) {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      if (returnFocus) btn.focus();
    }

    btn.addEventListener("click", e => {
      e.stopPropagation();
      if (menu.hidden) openMenu(false);
      else closeMenu(false);
    });

    btn.addEventListener("keydown", e => {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        openMenu(true);
      } else if (e.key === "Escape") {
        closeMenu(true);
      }
    });

    menu.addEventListener("keydown", e => {
      const items = Array.from(menu.querySelectorAll(".lang-option"));
      const curIdx = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = items[(curIdx + 1) % items.length];
        if (next) next.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = items[(curIdx - 1 + items.length) % items.length];
        if (prev) prev.focus();
      } else if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeMenu(true);
      }
    });

    menu.querySelectorAll(".lang-option").forEach(opt => {
      opt.addEventListener("click", e => {
        e.stopPropagation();
        const nextLang = opt.dataset.lang;
        closeMenu(false);
        if (window.CyberI18n && typeof window.CyberI18n.setLang === "function") {
          window.CyberI18n.setLang(nextLang);
        }
        if (typeof onSelect === "function") onSelect(nextLang);
      });
    });

    if (!langMenuGlobalBound) {
      langMenuGlobalBound = true;
      document.addEventListener("click", () => closeAllLangMenus());
      document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeAllLangMenus();
      });
    }
  }

  function ensureLevelBar(activePage) {
    const main = document.querySelector("main.sheet");
    if (!main) return;

    const u = ui();
    const langOnly = activePage === "calm" || activePage === "disclaimer" || activePage === "hacked" || activePage === "boost-mobile" || activePage === "yubikey-guide" || activePage === "bank-protection";

    let bar = document.getElementById("levelBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "levelBar";
      bar.setAttribute("role", "region");
      main.insertBefore(bar, main.firstChild);
    }

    bar.className = langOnly ? "level-bar lang-only" : "level-bar";
    bar.setAttribute("aria-label", t3("Choose cybersecurity level and language", "Nivel de seguridad e idioma", "Sicherheitsstufe und Sprache wählen"));

    if (langOnly) {
      bar.innerHTML = `<div class="top-utility-btns">${buildHelpButtonHtml()}${buildLangPickerHtml()}</div>`;
    } else {
      const lBasic = u && u.levels ? u.levels.basic : "Basic";
      const lInt = u && u.levels ? u.levels.intermediate : "Intermediate";
      const lAdv = u && u.levels ? u.levels.advanced : "Advanced";
      const curLevel = getSecurityLevel();
      const meta = u && u.levelMeta ? u.levelMeta : LEVEL_META_EN;

      const infoBasic = t3("Click to see Basic quick checklist", "Haz clic para ver la lista rápida de Básico", "Klicken für die Kurz-Checkliste: Basis");
      const infoInt = t3("Click to see Intermediate quick checklist", "Haz clic para ver la lista rápida de Intermedio", "Klicken für die Kurz-Checkliste: Fortgeschritten");
      const infoAdv = t3("Click to see Advanced quick checklist", "Haz clic para ver la lista rápida de Avanzado", "Klicken für die Kurz-Checkliste: Experte");

      bar.innerHTML = `
        <div class="level-bar-left">
          <span class="level-hint" id="levelHint">${meta[curLevel] || ""}</span>
          <div class="level-segmented" role="group" aria-label="${t3("Cybersecurity measure level", "Nivel de medidas de ciberseguridad", "Stufe der Sicherheitsmaßnahmen")}">
            <span class="level-slot${curLevel === "basic" ? " active" : ""}" data-slot="basic">
              <button type="button" class="level-btn${curLevel === "basic" ? " active" : ""}" data-level="basic" aria-pressed="${curLevel === "basic"}">${lBasic}</button>
              <button type="button" class="level-info-btn" data-level-info="basic" title="${infoBasic}" aria-label="${infoBasic}" aria-haspopup="dialog" aria-controls="levelChecklistModal" aria-expanded="false">?</button>
            </span>
            <span class="level-slot${curLevel === "intermediate" ? " active" : ""}" data-slot="intermediate">
              <button type="button" class="level-btn${curLevel === "intermediate" ? " active" : ""}" data-level="intermediate" aria-pressed="${curLevel === "intermediate"}">${lInt}</button>
              <button type="button" class="level-info-btn" data-level-info="intermediate" title="${infoInt}" aria-label="${infoInt}" aria-haspopup="dialog" aria-controls="levelChecklistModal" aria-expanded="false">?</button>
            </span>
            <span class="level-slot${curLevel === "advanced" ? " active" : ""}" data-slot="advanced">
              <button type="button" class="level-btn${curLevel === "advanced" ? " active" : ""}" data-level="advanced" aria-pressed="${curLevel === "advanced"}">${lAdv}</button>
              <button type="button" class="level-info-btn" data-level-info="advanced" title="${infoAdv}" aria-label="${infoAdv}" aria-haspopup="dialog" aria-controls="levelChecklistModal" aria-expanded="false">?</button>
            </span>
          </div>
        </div>
        <div class="top-utility-btns">
          ${buildHelpButtonHtml()}
          ${buildLangPickerHtml()}
        </div>
      `;

      bar.querySelectorAll(".level-btn").forEach(btn => {
        btn.addEventListener("click", () => setSecurityLevel(btn.dataset.level));
      });

      bar.querySelectorAll(".level-info-btn").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          openLevelChecklist(btn.dataset.levelInfo, btn);
        });
      });

      if (activeChecklistLevel) {
        renderLevelChecklist(activeChecklistLevel);
      }
    }

    ensureHelpModal();

    const helpBtn = bar.querySelector("#helpModalBtn");
    if (helpBtn) {
      helpBtn.addEventListener("click", openHelpModal);
    }

    bindLangPicker(bar);
  }

  const PAGES = [
    { id: "overview", label: "Plan Overview", href: "overview.html", storageKey: null, total: 0, group: "start" },
    { id: "calm", label: "You Can Do This!", href: "you-can-do-this.html", storageKey: null, total: 0, group: "start" },
    {
      id: "hacked",
      label: "I Think I Was Hacked!",
      href: "hacked.html",
      storageKey: "cyber_emergency_hacked_v1",
      total: 0,
      group: "start",
      steps: [
        { hash: "step-1", saveKey: "e_step1", label: "Disconnect & Switch Device" },
        { hash: "step-2", saveKey: "e_step2", label: "Call Back of Bank Card" },
        { hash: "step-3", saveKey: "e_step3", label: "Change Email & Passwords" },
        { hash: "step-4", saveKey: "e_step4", label: "Check Hidden Backdoors" },
        { hash: "step-5", saveKey: "e_step5", label: "Scan, Freeze & Warn Family" }
      ]
    },
    {
      id: "router",
      label: "Secure Your Router",
      href: "index.html",
      storageKey: "cyber_worksheet_router_v1",
      total: 4,
      group: "guides",
      children: [
        { id: "isp-risks", label: "ISP Router Risks", href: "index.html" },
        { id: "buying-router", label: "Buying Your Own Router", href: "buying-router.html" },
        {
          id: "configure-router",
          label: "Configuring Your Router",
          href: "configure-router.html",
          steps: [
            { hash: "step-1", saveKey: "step2", label: "Remove ISP Router" },
            { hash: "step-2", saveKey: "step3", label: "Set Up New Router" },
            { hash: "step-3", saveKey: "step4", label: "Auto-Updates & Remote Off" }
          ]
        },
        {
          id: "configure-isp",
          label: "Configuring ISP Router",
          href: "configure-isp.html",
          steps: [
            { hash: "step-1", saveKey: "b_step1", label: "Replace Admin Password" },
            { hash: "step-2", saveKey: "b_step2", label: "Set Wi-Fi Name & Password" },
            { hash: "step-3", saveKey: "b_step3", label: "Turn Off Remote, WPS & UPnP" },
            { hash: "step-4", saveKey: "b_step4", label: "Monthly Reboot Reminder" }
          ]
        }
      ]
    },
    {
      id: "passwords",
      label: "Password Managers",
      href: "passwords.html",
      storageKey: "cyber_worksheet_passwords_v1",
      total: 4,
      group: "guides",
      steps: [
        { hash: "step-1", saveKey: "step1", label: "Pick a Password Manager" },
        { hash: "step-2", saveKey: "step2", label: "Master Passphrase & Backups" },
        { hash: "step-3", saveKey: "step3", label: 'Upgrade "Big 3" Accounts' },
        { hash: "step-4", saveKey: "step4", label: "Turn Off Browser Saving" }
      ]
    },
    {
      id: "identity-defense",
      label: "Credit Freeze & SIM Defense",
      href: "identity-defense.html",
      storageKey: "cyber_worksheet_identity_v1",
      total: 4,
      group: "guides",
      steps: [
        { hash: "step-1", saveKey: "step1", label: "Freeze Credit / APC Alerts" },
        {
          hash: "step-2",
          saveKey: "step2",
          label: "Set Carrier Port-Out / SIM PIN",
          children: [
            { id: "boost-mobile", label: "Boost Mobile Guide", href: "boost_mobile_number_lock_guide.html" }
          ]
        },
        {
          hash: "step-3",
          saveKey: "step3",
          label: "Move Off SMS Text Codes",
          children: [
            { id: "yubikey-guide", label: "YubiKey Setup Walkthrough", href: "yubikey-walkthrough.html" }
          ]
        },
        { hash: "step-4", saveKey: "step4", label: "Audit Email Forwarding" }
      ]
    },
    {
      id: "scans",
      label: "Security Scans",
      href: "scans.html",
      storageKey: "cyber_worksheet_scans_v1",
      total: 4,
      group: "guides",
      steps: [
        { hash: "step-1", saveKey: "step1", label: "Scan Email for Breaches" },
        { hash: "step-2", saveKey: "step2", label: "Scan Home Wi-Fi & Router" },
        { hash: "step-3", saveKey: "step3", label: "Run Malware & OS Scan" },
        { hash: "step-4", saveKey: "step4", label: "Bookmark VirusTotal" }
      ]
    },
    {
      id: "preparedness",
      label: "Outage Preparedness",
      href: "preparedness.html",
      storageKey: "cyber_worksheet_preparedness_v1",
      total: 4,
      group: "guides",
      steps: [
        { hash: "step-1", saveKey: "step1", label: "Financial Redundancy" },
        { hash: "step-2", saveKey: "step2", label: "Save Offline Records" },
        { hash: "step-3", saveKey: "step3", label: "3-to-7-Day Home Buffer" },
        { hash: "step-4", saveKey: "step4", label: "Ignore Outage Scam Links" }
      ]
    },
    {
      id: "bank-protection",
      label: "Bank Insurance & Fraud",
      href: "bank-protection.html",
      storageKey: null,
      total: 0,
      group: "guides"
    },
    {
      id: "dns-hijacking",
      label: "DNS Hijacking (1-Page Visual)",
      href: "dns-hijacking.html",
      storageKey: null,
      total: 0,
      group: "resources"
    },
    {
      id: "firewall-behind-isp",
      label: "Firewall Behind ISP Box (1-Page)",
      href: "firewall-behind-isp.html",
      storageKey: null,
      total: 0,
      group: "resources"
    },
    {
      id: "video-help",
      label: "YouTube Help",
      href: "overview.html#videosHeading",
      storageKey: null,
      total: 0,
      group: "resources",
      externalLinks: [
        { id: "vid-cisa", label: "CISA — Secure Our World", href: "https://www.youtube.com/@CISAgov" },
        { id: "vid-cyberseniors", label: "Cyber-Seniors", href: "https://www.youtube.com/@cyberseniorscorner" },
        { id: "vid-ats", label: "All Things Secured", href: "https://www.youtube.com/@AllThingsSecured" }
      ]
    }
  ];

  function stepLabel(pageId, idx, fallback) {
    const u = ui();
    if (u && u.steps && u.steps[pageId] && u.steps[pageId][idx]) {
      return u.steps[pageId][idx];
    }
    return fallback;
  }

  function isStepDone(storageKey, saveKey) {
    if (!storageKey || !saveKey) return false;
    try {
      const data = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return Boolean(data[saveKey]);
    } catch (e) {
      return false;
    }
  }

  const GROUPS = [
    { id: "start", title: "Start Here" },
    { id: "guides", title: "Protection Guides" },
    { id: "resources", title: "Resources" }
  ];

  function pageLabel(id, fallback) {
    const u = ui();
    if (u && u.pages && u.pages[id]) return u.pages[id];
    return fallback;
  }

  function groupTitle(id, fallback) {
    const u = ui();
    if (u && u.groups && u.groups[id]) return u.groups[id];
    return fallback;
  }

  function getWorksheetProgress(page) {
    if (!page.storageKey) return { done: 0, total: 0 };
    try {
      const data = JSON.parse(localStorage.getItem(page.storageKey) || "{}");
      if (page.id === "router") {
        const ownConfigured = Boolean(data.step2 && data.step3 && data.step4);
        const ownKeys = ["step1", "step2", "step3", "step4"];
        const ispKeys = ["b_step1", "b_step2", "b_step3", "b_step4"];
        const ownDone = ownConfigured ? 4 : ownKeys.filter(k => Boolean(data[k])).length;
        const ispDone = ispKeys.filter(k => Boolean(data[k])).length;
        return { done: Math.max(ownDone, ispDone), total: 4 };
      }
      const keys = ["step1", "step2", "step3", "step4"];
      const done = keys.filter(k => Boolean(data[k])).length;
      return { done, total: keys.length };
    } catch (e) {
      return { done: 0, total: page.total };
    }
  }

  function ensureMobileChrome() {
    const u = ui();
    let header = document.getElementById("mobileHeader");
    let backdrop = document.getElementById("navBackdrop");

    if (!header) {
      header = document.createElement("div");
      header.id = "mobileHeader";
      header.className = "mobile-header";

      backdrop = document.createElement("div");
      backdrop.id = "navBackdrop";
      backdrop.className = "nav-backdrop";

      document.body.insertBefore(header, document.body.firstChild);
      document.body.appendChild(backdrop);

      function toggleDrawer(open) {
        const navWrap = document.getElementById("siteNav");
        const btn = document.getElementById("mobileMenuBtn");
        if (!navWrap) return;
        const shouldOpen = typeof open === "boolean" ? open : !navWrap.classList.contains("open");
        navWrap.classList.toggle("open", shouldOpen);
        backdrop.classList.toggle("open", shouldOpen);
        if (btn) btn.setAttribute("aria-expanded", String(shouldOpen));
      }

      backdrop.addEventListener("click", () => toggleDrawer(false));
      document.addEventListener("keydown", e => {
        if (e.key === "Escape") toggleDrawer(false);
      });

      window._toggleMobileDrawer = toggleDrawer;
    }

    const brandTxt = u && u.mobileBrand ? u.mobileBrand : "Personal Cyber Plan";
    const menuTxt = u && u.menuBtn ? u.menuBtn : "Menu";
    const searchAria = t3("Search guides", "Buscar guías", "Ratgeber durchsuchen");
    header.innerHTML = `
      <a class="mobile-brand" href="overview.html">
        ${MOBILE_BADGE_SVG}
        <span>${brandTxt}</span>
      </a>
      <div class="mobile-header-actions">
        <button type="button" class="mobile-search-btn" id="mobileSearchBtn" aria-haspopup="dialog" aria-controls="searchModal" aria-label="${searchAria}" title="${searchAria}">
          ${MAGNIFIER_SVG}
        </button>
        <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-expanded="false" aria-controls="siteNav">
          <span aria-hidden="true">&#9776;</span> ${menuTxt}
        </button>
      </div>
    `;
    header.querySelector("#mobileSearchBtn").addEventListener("click", e => {
      openSearchModal(e.currentTarget);
    });
    header.querySelector("#mobileMenuBtn").addEventListener("click", () => {
      if (window._toggleMobileDrawer) window._toggleMobileDrawer();
    });
  }

  function getOverallProgress() {
    const tracked = PAGES.filter(p => p.storageKey && p.total > 0);
    let areasDone = 0;
    let totalChecks = 0;
    let totalDone = 0;
    tracked.forEach(p => {
      const prog = getWorksheetProgress(p);
      totalChecks += prog.total;
      totalDone += Math.min(prog.done, prog.total);
      if (prog.total > 0 && prog.done >= prog.total) areasDone++;
    });
    const pct = totalChecks ? Math.round((totalDone / totalChecks) * 100) : 0;
    return { areasDone, areasTotal: tracked.length, pct };
  }

  function ensureCalmEntry(activePage) {
    if (activePage === "calm" || activePage === "guided" || activePage === "yubikey-guide" || activePage === "bank-protection") return;
    const u = ui();
    const actions = document.querySelector(".top-bar .actions");
    if (actions) {
      let pill = actions.querySelector('[data-calm-link="true"]');
      if (!pill) {
        pill = document.createElement("a");
        pill.className = "calm-inline-pill";
        pill.href = "you-can-do-this.html";
        pill.setAttribute("data-calm-link", "true");
        actions.insertBefore(pill, actions.firstChild);
      }
      pill.setAttribute("title", u && u.calmPillTitle ? u.calmPillTitle : "Feeling nervous? Try 1-minute calming techniques");
      pill.innerHTML = `<span aria-hidden="true">&#127807;</span> ${u && u.calmPill ? u.calmPill : "Calm Reset"}`;
      return;
    }

    const main = document.querySelector("main.sheet");
    if (!main) return;
    let ribbon = main.querySelector(".calm-ribbon");
    if (!ribbon) {
      ribbon = document.createElement("div");
      ribbon.className = "calm-ribbon";
      ribbon.setAttribute("role", "region");
      const levelBar = document.getElementById("levelBar");
      if (levelBar && levelBar.parentNode === main) {
        levelBar.insertAdjacentElement("afterend", ribbon);
      } else {
        main.insertBefore(ribbon, main.firstChild);
      }
    }
    ribbon.setAttribute("aria-label", t3("Encouragement and calming techniques", "Ánimo y técnicas de calma", "Ermutigung und Beruhigungstechniken"));
    ribbon.innerHTML = u && u.calmRibbonHtml
      ? u.calmRibbonHtml
      : `<span><strong>You can do this!</strong> Feeling a little nervous or overwhelmed by tech steps?</span>
         <a class="calm-ribbon-link" href="you-can-do-this.html" data-calm-link="true">Try quick calming techniques &rarr;</a>`;
  }

  function ensureLegalFooter(activePage) {
    const main = document.querySelector("main.sheet");
    if (!main) return;
    const u = ui();
    let footer = main.querySelector(".site-footer");
    if (!footer) {
      footer = document.createElement("footer");
      footer.className = "site-footer";
      main.appendChild(footer);
    }
    footer.setAttribute("aria-label", t3("Site disclaimer and legal links", "Aviso legal y enlaces del sitio", "Haftungsausschluss und rechtliche Hinweise"));
    const legalTxt = u && u.legalLink ? u.legalLink : "Terms of Service &amp; Disclaimer";
    const discTxt = u && u.footerDisclaimer
      ? u.footerDisclaimer
      : `Educational guide only &mdash; provided &ldquo;as is&rdquo; with no warranty. Progress saves privately in your browser.`;
    const linkHtml = activePage === "disclaimer"
      ? `<span>${legalTxt}</span>`
      : `<a href="disclaimer.html" data-legal-link="true">${legalTxt}</a>`;
    footer.innerHTML = `
      <span>${discTxt}</span>
      <span class="site-footer-sep" aria-hidden="true">&bull;</span>
      ${linkHtml}
    `;
  }

  // Keep all 3 left-sidebar section groups collapsed on every new page load / reload;
  // only remember expanded groups in memory for in-page re-renders (e.g., language switch).
  let openGroupsState = {};
  try { sessionStorage.removeItem("cyber_nav_open_groups_v1"); } catch (e) {}

  function readOpenGroups() {
    return openGroupsState;
  }

  function writeOpenGroups(map) {
    openGroupsState = map && typeof map === "object" ? map : {};
  }

  function renderNav() {
    const mount = document.getElementById("siteNav");
    if (!mount) return;
    const activePage = document.body.dataset.page || "isp-risks";
    const isRouterSection = activePage === "router" || ROUTER_SUB_IDS.includes(activePage);
    const isIdentitySection = activePage === "identity-defense" || IDENTITY_SUB_IDS.includes(activePage);
    const overviewIsCurrent = activePage === "overview";
    const u = ui();

    ensureMobileChrome();
    ensureLevelBar(activePage);
    ensureCalmEntry(activePage);
    ensureLegalFooter(activePage);
    const overall = getOverallProgress();
    const openGroups = readOpenGroups();

    const completedLbl = t3("Completed", "Completado", "Abgeschlossen");
    const stepDoneLbl = t3("Step completed", "Paso completado", "Schritt abgeschlossen");

    const groupsHtml = GROUPS.map(group => {
      const items = PAGES.filter(p => p.group === group.id);
      const isGroupOpen = Boolean(openGroups[group.id]);
      const linksHtml = items.map(p => {
        const isCurrent = p.id === activePage || (p.id === "router" && isRouterSection) || (p.id === "identity-defense" && isIdentitySection);
        const prog = getWorksheetProgress(p);
        const badge = prog.total > 0 && prog.done >= prog.total
          ? `<span class="nav-done-badge" title="${completedLbl}" aria-label="${completedLbl}">&#10003;</span>`
          : "";
        const extraCls = p.id === "calm" ? " calm-nav" : p.id === "hacked" ? " emergency-nav" : p.id === "bank-protection" ? " sidebar-bank-link" : "";
        const lbl = pageLabel(p.id, p.label);

        function buildStepLinksHtml(targetPageId, hrefBase, storageKey, steps, isNested) {
          const curIdx = typeof window._activeStepIdx === "number" ? window._activeStepIdx : 0;
          const itemsHtml = steps.map((st, idx) => {
            const done = isStepDone(storageKey, st.saveKey);
            const isStepActive = activePage === targetPageId && curIdx === idx;
            const sLbl = stepLabel(targetPageId, idx, st.label);
            const mark = done
              ? `<span class="nav-step-check" aria-label="${stepDoneLbl}">&#10003;</span>`
              : `<span class="nav-step-dot" aria-hidden="true"></span>`;
            const stepLinkHtml = `<a class="nav-steplink${isStepActive ? " active" : ""}${done ? " done" : ""}" href="${hrefBase}#${st.hash}" data-step-page="${targetPageId}" data-step-index="${idx}">${mark}<span>${sLbl}</span></a>`;

            if (st.children && st.children.length) {
              const childLinksHtml = st.children.map(c => {
                const cActive = activePage === c.id;
                const cLbl = pageLabel(c.id, c.label);
                return `<a class="nav-step-childlink${cActive ? " active" : ""}" href="${c.href}"${cActive ? ' aria-current="page"' : ""} data-subnav="${c.id}">${cLbl}</a>`;
              }).join("");
              return `
                <div class="nav-sub-wrap nav-step-children" data-sub-parent="${targetPageId}-${st.hash}">
                  <div class="nav-parent-row">
                    ${stepLinkHtml}
                    <button type="button" class="nav-step-toggle" aria-expanded="true" aria-label="Toggle ${sLbl} submenu">&#9662;</button>
                  </div>
                  <div class="nav-steplist nested">${childLinksHtml}</div>
                </div>
              `;
            }

            return stepLinkHtml;
          }).join("");
          return `<div class="nav-steplist${isNested ? " nested" : ""}">${itemsHtml}</div>`;
        }

        if (p.children && p.children.length) {
          const subLinksHtml = p.children.map(c => {
            const subActive = activePage === c.id;
            const cLbl = pageLabel(c.id, c.label);
            if (c.steps && c.steps.length) {
              const collapsedCls = subActive ? "" : " collapsed";
              return `
                <div class="nav-sub-wrap nav-nested-steps${collapsedCls}" data-sub-parent="${c.id}">
                  <div class="nav-parent-row">
                    <a class="nav-sublink${subActive ? " active" : ""}" href="${c.href}"${subActive ? ' aria-current="page"' : ""} data-subnav="${c.id}">${cLbl}</a>
                    <button type="button" class="nav-step-toggle" aria-expanded="${subActive}" aria-label="Toggle ${cLbl} steps">&#9662;</button>
                  </div>
                  ${buildStepLinksHtml(c.id, c.href, p.storageKey, c.steps, true)}
                </div>
              `;
            }
            return `<a class="nav-sublink${subActive ? " active" : ""}" href="${c.href}"${subActive ? ' aria-current="page"' : ""} data-subnav="${c.id}">${cLbl}</a>`;
          }).join("");

          return `
            <div class="nav-sub-wrap${isCurrent ? "" : " collapsed"}" data-sub-parent="${p.id}">
              <div class="nav-parent-row">
                <a class="nav-link${extraCls}${isCurrent ? " active" : ""}" href="${p.href}" data-nav="${p.id}"><span>${lbl}</span>${badge}</a>
                <button type="button" class="nav-sub-toggle" aria-expanded="${isCurrent}" aria-label="Toggle ${lbl} submenu">&#9662;</button>
              </div>
              <div class="nav-sublist">${subLinksHtml}</div>
            </div>
          `;
        }

        if (p.steps && p.steps.length) {
          return `
            <div class="nav-sub-wrap${isCurrent ? "" : " collapsed"}" data-sub-parent="${p.id}">
              <div class="nav-parent-row">
                <a class="nav-link${extraCls}${isCurrent ? " active" : ""}" href="${p.href}"${isCurrent ? ' aria-current="page"' : ""} data-nav="${p.id}"><span>${lbl}</span>${badge}</a>
                <button type="button" class="nav-sub-toggle" aria-expanded="${isCurrent}" aria-label="Toggle ${lbl} steps">&#9662;</button>
              </div>
              ${buildStepLinksHtml(p.id, p.href, p.storageKey, p.steps, false)}
            </div>
          `;
        }

        if (p.externalLinks && p.externalLinks.length) {
          const extHtml = p.externalLinks.map(item =>
            `<a class="nav-extlink" href="${item.href}" target="_blank" rel="noopener noreferrer" data-extnav="${item.id}"><span>${item.label}</span><span class="nav-ext-arrow" aria-hidden="true">&#8599;</span></a>`
          ).join("");
          return `
            <div class="nav-sub-wrap collapsed" data-sub-parent="${p.id}">
              <div class="nav-parent-row">
                <a class="nav-link${extraCls}" href="${p.href}" data-nav="${p.id}"><span>${lbl}</span></a>
                <button type="button" class="nav-sub-toggle" aria-expanded="false" aria-label="Toggle ${lbl} submenu">&#9662;</button>
              </div>
              <div class="nav-steplist">${extHtml}</div>
            </div>
          `;
        }

        return `<a class="nav-link${extraCls}${isCurrent ? " active" : ""}" href="${p.href}"${isCurrent ? ' aria-current="page"' : ""} data-nav="${p.id}"><span>${lbl}</span>${badge}</a>`;
      }).join("");

      const extraResourcesHtml = group.id === "resources"
        ? `<button type="button" class="nav-link sidebar-welcome-btn" id="sidebarWelcomeBtn" aria-haspopup="dialog" aria-controls="welcomeModal"><span>${t3("Welcome Summary", "Resumen de Bienvenida", "Willkommens-Übersicht")}</span></button>`
        : "";

      return `
        <div class="nav-group${isGroupOpen ? "" : " collapsed"}" data-group-id="${group.id}">
          <button type="button" class="nav-group-toggle" aria-expanded="${isGroupOpen}">
            <span>${groupTitle(group.id, group.title)}</span>
            <span class="nav-group-caret" aria-hidden="true">&#9662;</span>
          </button>
          <div class="nav-group-items">${linksHtml}${extraResourcesHtml}</div>
        </div>
      `;
    }).join("");

    const brandTitle = u && u.brandTitle ? u.brandTitle : "Personal Cyber Plan";
    const brandSub = u && u.brandSub ? u.brandSub : "Calm, plain-English steps for home &amp; accounts";
    const closeLbl = u && u.closeBtn ? u.closeBtn : "Close";
    const footerTxt = u && u.sidebarFooter ? u.sidebarFooter : "Progress saves privately in your browser &mdash; nothing is sent to a server.";
    const legalLbl = u && u.legalLink ? u.legalLink : "Terms of Service &amp; Disclaimer";

    mount.innerHTML = `
      <nav class="site-nav" aria-label="${t3("Cybersecurity Plan Sections", "Secciones del Plan de Ciberseguridad", "Bereiche des Cybersicherheitsplans")}">
        <div class="sidebar-close-row">
          <button type="button" class="sidebar-close-btn" id="sidebarCloseBtn">&times; ${closeLbl}</button>
        </div>

        <a class="sidebar-banner" href="overview.html">
          <div class="sidebar-banner-icon" aria-hidden="true">${BRAND_BADGE_SVG}</div>
          <div class="sidebar-banner-title">${brandTitle}</div>
          <div class="sidebar-banner-sub">${brandSub}</div>
        </a>

        <button type="button" class="sidebar-search-btn" id="sidebarSearchBtn" aria-haspopup="dialog" aria-controls="searchModal" aria-label="${t3("Search guides", "Buscar guías", "Ratgeber durchsuchen")}">
          <span class="search-btn-left">
            ${MAGNIFIER_SVG}
            <span>${t3("Search guides...", "Buscar guías...", "Ratgeber suchen...")}</span>
          </span>
          <kbd class="search-kbd" aria-hidden="true">/</kbd>
        </button>

        <a class="sidebar-guided-link nav-link${activePage === "guided" ? " active" : ""}" href="guided-walkthrough.html"${activePage === "guided" ? ' aria-current="page"' : ""} data-nav="guided">
          <svg class="sidebar-guided-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
          <span>${t3("Guide Me Step-by-Step", "Guíame Paso a Paso", "Schritt-für-Schritt begleiten")}</span>
        </a>

        ${groupsHtml}

        <div class="sidebar-footer">
          ${footerTxt}
          <a class="sidebar-legal-link${activePage === "disclaimer" ? " active" : ""}" href="disclaimer.html" data-nav="disclaimer"${activePage === "disclaimer" ? ' aria-current="page"' : ""}>${legalLbl}</a>
        </div>
      </nav>
    `;

    mount.querySelector("#sidebarWelcomeBtn")?.addEventListener("click", () => {
      if (window._toggleMobileDrawer) window._toggleMobileDrawer(false);
      openWelcomeModal();
    });

    mount.querySelectorAll(".nav-group-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const groupEl = btn.closest(".nav-group");
        if (!groupEl) return;
        const collapsed = groupEl.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!collapsed));
        const gid = groupEl.dataset.groupId;
        if (gid) {
          const map = readOpenGroups();
          map[gid] = !collapsed;
          writeOpenGroups(map);
        }
      });
    });

    mount.querySelectorAll(".nav-sub-toggle, .nav-step-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".nav-sub-wrap");
        if (!wrap) return;
        const collapsed = wrap.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!collapsed));
      });
    });

    mount.querySelectorAll(".nav-steplink").forEach(link => {
      link.addEventListener("click", e => {
        const targetPage = link.dataset.stepPage;
        const stepIdx = Number(link.dataset.stepIndex);
        if (targetPage === activePage && typeof window._jumpToStep === "function" && !Number.isNaN(stepIdx)) {
          e.preventDefault();
          window._jumpToStep(stepIdx);
          if (window._toggleMobileDrawer) window._toggleMobileDrawer(false);
        }
      });
    });

    const closeBtn = mount.querySelector("#sidebarCloseBtn");
    if (closeBtn && window._toggleMobileDrawer) {
      closeBtn.addEventListener("click", () => window._toggleMobileDrawer(false));
    }

    mount.querySelectorAll(".nav-step-childlink").forEach(a => {
      a.addEventListener("click", () => {
        if (window._toggleMobileDrawer) window._toggleMobileDrawer(false);
        const href = a.getAttribute("href") || "";
        const hashIdx = href.indexOf("#");
        if (hashIdx >= 0) {
          const targetId = href.slice(hashIdx + 1);
          const target = document.getElementById(targetId);
          if (target && target.tagName === "DETAILS") {
            target.open = true;
            setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
          }
        }
      });
    });

    const sidebarSearchBtn = mount.querySelector("#sidebarSearchBtn");
    if (sidebarSearchBtn) {
      sidebarSearchBtn.addEventListener("click", () => openSearchModal(sidebarSearchBtn));
    }
    ensureSearchModal();
  }

  let tooltipsGlobalBound = false;

  function initTooltips() {
    const tips = document.querySelectorAll(".router-tip");
    if (!tips.length) return;

    function closeAllTips(except, dismiss) {
      document.querySelectorAll(".router-tip").forEach(t => {
        if (t !== except) {
          t.classList.remove("open");
          t.setAttribute("aria-expanded", "false");
          if (dismiss) t.classList.add("dismissed");
        }
      });
    }

    function clampTooltip(tip) {
      const card = tip.querySelector(".tooltip-card");
      if (!card) return;
      const tipRect = tip.getBoundingClientRect();
      const pad = 12;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Never overlap the visible desktop left sidebar column
      const sidebar = document.getElementById("siteNav");
      let minLeft = pad;
      if (sidebar && vw > 860) {
        const sbRect = sidebar.getBoundingClientRect();
        if (sbRect.right > 0 && sbRect.left >= -2) {
          minLeft = Math.max(pad, Math.ceil(sbRect.right) + pad);
        }
      }
      const maxRight = vw - pad;
      const availW = Math.max(200, maxRight - minLeft);
      const cardW = Math.min(345, availW);
      card.style.width = cardW + "px";

      // Measure natural height & containing-block origin even if an ancestor has transform
      const prevDisplay = card.style.display;
      const prevVis = card.style.visibility;
      if (window.getComputedStyle(card).display === "none") {
        card.style.visibility = "hidden";
        card.style.display = "block";
      }
      card.style.left = "0px";
      card.style.top = "0px";
      const origin = card.getBoundingClientRect();
      const cardH = card.offsetHeight || 120;
      card.style.display = prevDisplay;
      card.style.visibility = prevVis;

      // Never go underneath the sticky top level bar or top of viewport
      let topLimit = pad;
      const levelBar = document.getElementById("levelBar");
      if (levelBar && window.getComputedStyle(levelBar).position === "sticky") {
        const lbRect = levelBar.getBoundingClientRect();
        if (lbRect.bottom > 0) {
          topLimit = Math.max(pad, Math.ceil(lbRect.bottom) + 8);
        }
      }

      const gap = 12;
      let top = tipRect.top - cardH - gap;
      let flipBelow = false;
      if (top < topLimit) {
        const belowTop = tipRect.bottom + gap;
        if (belowTop + cardH <= vh - pad || (vh - belowTop) > (tipRect.top - topLimit)) {
          top = belowTop;
          flipBelow = true;
        }
      }
      const maxTop = Math.max(topLimit, vh - cardH - pad);
      top = Math.max(topLimit, Math.min(top, maxTop));

      const triggerCenterX = tipRect.left + tipRect.width / 2;
      let left = triggerCenterX - cardW / 2;
      left = Math.max(minLeft, Math.min(left, maxRight - cardW));

      const arrowX = Math.max(18, Math.min(cardW - 18, triggerCenterX - left));
      card.classList.toggle("flip-below", flipBelow);
      card.style.left = Math.round(left - origin.left) + "px";
      card.style.top = Math.round(top - origin.top) + "px";
      card.style.setProperty("--arrow-left", Math.round(arrowX) + "px");
    }

    function repositionOpenTips() {
      document.querySelectorAll(".router-tip.open").forEach(t => {
        const r = t.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) {
          t.classList.remove("open");
          t.setAttribute("aria-expanded", "false");
        } else {
          clampTooltip(t);
        }
      });
    }

    tips.forEach(tip => {
      if (tip.dataset.tipBound === "true") return;
      tip.dataset.tipBound = "true";
      tip.addEventListener("mouseenter", () => {
        tip.classList.remove("dismissed");
        clampTooltip(tip);
      });
      tip.addEventListener("mouseleave", () => {
        tip.classList.remove("dismissed");
      });
      tip.addEventListener("focus", () => clampTooltip(tip));
      tip.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = tip.classList.toggle("open");
        tip.setAttribute("aria-expanded", String(isOpen));
        tip.classList.toggle("dismissed", !isOpen);
        closeAllTips(tip, false);
        if (isOpen) clampTooltip(tip);
      });
      tip.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          const isOpen = tip.classList.toggle("open");
          tip.setAttribute("aria-expanded", String(isOpen));
          tip.classList.toggle("dismissed", !isOpen);
          closeAllTips(tip, false);
          if (isOpen) clampTooltip(tip);
        } else if (e.key === "Escape") {
          closeAllTips(null, true);
          tip.blur();
        }
      });
    });

    if (!tooltipsGlobalBound) {
      tooltipsGlobalBound = true;
      document.addEventListener("click", () => closeAllTips(null, true));
      document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeAllTips(null, true);
      });
      window.addEventListener("scroll", repositionOpenTips, { passive: true });
      window.addEventListener("resize", repositionOpenTips, { passive: true });
    }
  }

  let levelTriggersBound = false;

  function initLevelUpgradeTriggers() {
    if (levelTriggersBound) return;
    levelTriggersBound = true;
    document.addEventListener("click", e => {
      const trigger = e.target.closest("[data-select-level]");
      if (!trigger) return;
      e.preventDefault();
      e.stopPropagation();

      const targetLevel = trigger.dataset.selectLevel;
      const drawerSel = trigger.dataset.openDrawer;
      const scrollSel = trigger.dataset.scrollTo;

      setSecurityLevel(targetLevel, { pulse: true });

      if (drawerSel) {
        const drawer = document.querySelector(drawerSel);
        if (drawer && drawer.tagName === "DETAILS") {
          drawer.open = true;
          drawer.dispatchEvent(new Event("toggle"));
        }
      }

      if (scrollSel) {
        const target = document.querySelector(scrollSel);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  }

  function initStepLinks() {
    document.querySelectorAll(".step a").forEach(link => {
      if (link.dataset.linkBound === "true") return;
      link.dataset.linkBound = "true";
      link.addEventListener("click", e => {
        e.stopPropagation();
      });
    });
  }

  // Numbered circle stepper wizard (1 - 2 - 3 - 4) for multi-step .steps lists
  function initStepWizard(onSyncReady) {
    const stepsList = document.querySelector("ul.steps");
    if (!stepsList) return null;
    const items = Array.from(stepsList.children).filter(el => el.tagName === "LI");
    if (items.length <= 1) return null;

    let currentIdx = 0;
    let showAll = false;

    const shell = document.createElement("div");
    shell.className = "stepper-shell";

    const bar = document.createElement("div");
    bar.className = "stepper-bar";
    bar.setAttribute("role", "navigation");
    bar.setAttribute("aria-label", "Fix steps");

    const track = document.createElement("div");
    track.className = "stepper-track";

    const circles = [];
    const lines = [];

    const stepNums = [];

    items.forEach((li, idx) => {
      const titleEl = li.querySelector(".step-title");
      const titleText = titleEl ? titleEl.textContent.trim() : `Step ${idx + 1}`;
      const numMatch = titleText.match(/(?:Step|Paso|Schritt)\s+(\d+)/i);
      const displayNum = numMatch ? numMatch[1] : String(idx + 1);
      stepNums.push(displayNum);
      if (!li.id) li.id = `step-${displayNum}`;

      const node = document.createElement("div");
      node.className = "stepper-node";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stepper-circle";
      btn.dataset.stepIndex = String(idx);
      btn.dataset.stepNum = displayNum;
      btn.textContent = displayNum;
      btn.setAttribute("title", titleText);
      btn.setAttribute("aria-label", titleText);

      btn.addEventListener("click", () => {
        showAll = false;
        currentIdx = idx;
        render();
      });

      node.appendChild(btn);
      circles.push(btn);

      if (idx < items.length - 1) {
        const line = document.createElement("div");
        line.className = "stepper-line";
        node.appendChild(line);
        lines.push(line);
      }

      track.appendChild(node);
    });

    const modeBtn = document.createElement("button");
    modeBtn.type = "button";
    modeBtn.className = "stepper-mode-btn";
    modeBtn.id = "stepperModeBtn";
    modeBtn.addEventListener("click", () => {
      showAll = !showAll;
      render();
    });

    bar.appendChild(track);
    bar.appendChild(modeBtn);

    const nav = document.createElement("div");
    nav.className = "stepper-nav";
    nav.innerHTML = `
      <button type="button" id="stepperPrevBtn">&larr; Previous Step</button>
      <span class="stepper-indicator" id="stepperIndicator"></span>
      <button type="button" class="primary" id="stepperNextBtn">Next Step &rarr;</button>
    `;

    const prevBtn = nav.querySelector("#stepperPrevBtn");
    const nextBtn = nav.querySelector("#stepperNextBtn");
    const indicator = nav.querySelector("#stepperIndicator");

    prevBtn.addEventListener("click", () => {
      if (currentIdx > 0) {
        currentIdx--;
        render();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (currentIdx < items.length - 1) {
        currentIdx++;
        render();
      } else {
        const quickCheck = document.querySelector(".bottom-grid");
        if (quickCheck) quickCheck.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    document.addEventListener("keydown", e => {
      if (showAll) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight" && currentIdx < items.length - 1) {
        currentIdx++;
        render();
      } else if (e.key === "ArrowLeft" && currentIdx > 0) {
        currentIdx--;
        render();
      }
    });

    stepsList.parentNode.insertBefore(shell, stepsList);
    shell.appendChild(bar);
    shell.appendChild(stepsList);
    shell.appendChild(nav);

    function syncSidebarStepActive() {
      const activePage = document.body.dataset.page || "";
      window._activeStepIdx = currentIdx;
      document.querySelectorAll(`.nav-steplink[data-step-page="${activePage}"]`).forEach(link => {
        const idx = Number(link.dataset.stepIndex);
        link.classList.toggle("active", !showAll && idx === currentIdx);
      });
    }

    function applyHashStep(shouldScroll) {
      const m = (window.location.hash || "").match(/^#step-(\d+)$/i);
      if (!m) return false;
      const idx = stepNums.indexOf(m[1]);
      if (idx === -1) return false;
      showAll = false;
      currentIdx = idx;
      render();
      if (shouldScroll) {
        shell.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return true;
    }

    window._jumpToStep = function (idx) {
      if (idx < 0 || idx >= items.length) return;
      showAll = false;
      currentIdx = idx;
      render();
      const targetNum = stepNums[idx];
      if (targetNum && history && history.replaceState) {
        history.replaceState(null, "", `#step-${targetNum}`);
      }
      shell.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    window.addEventListener("hashchange", () => applyHashStep(true));

    function render() {
      const u = ui();
      stepsList.classList.toggle("wizard-active", !showAll);
      modeBtn.textContent = showAll
        ? (u && u.stepperOneAtATime ? u.stepperOneAtATime : "One step at a time")
        : (u && u.stepperShowAll ? u.stepperShowAll : "Show all steps");
      nav.hidden = showAll;

      items.forEach((li, idx) => {
        const cb = li.querySelector('input[type="checkbox"]');
        const isDone = Boolean(cb && cb.checked);
        const isCurrent = !showAll && idx === currentIdx;

        li.classList.toggle("step-hidden", !showAll && idx !== currentIdx);

        const circle = circles[idx];
        circle.classList.toggle("active", isCurrent);
        circle.classList.toggle("completed", isDone);
        if (isCurrent) circle.setAttribute("aria-current", "step");
        else circle.removeAttribute("aria-current");

        if (lines[idx]) {
          lines[idx].classList.toggle("completed", isDone);
        }
      });

      prevBtn.disabled = currentIdx === 0;
      prevBtn.textContent = u && u.stepperPrev ? u.stepperPrev : "\u2190 Previous Step";
      indicator.innerHTML = u && u.stepperOf
        ? u.stepperOf(currentIdx + 1, items.length)
        : `Step ${currentIdx + 1} of ${items.length}<span class="stepper-kbd-hint">(&larr;/&rarr;)</span>`;
      if (currentIdx < items.length - 1) {
        nextBtn.textContent = u && u.stepperNext ? u.stepperNext : "Next Step \u2192";
      } else {
        nextBtn.textContent = u && u.stepperQuickCheck ? u.stepperQuickCheck : "Go to Quick Check \u2193";
      }
      syncSidebarStepActive();
    }

    if (!applyHashStep(false)) {
      render();
    }
    if (typeof onSyncReady === "function") onSyncReady(render);
    return { render };
  }

  // Merge-safe worksheet state controller (works for both standalone and multi-page shared keys)
  function initSimpleWorksheet(storageKey, options) {
    const opts = options || {};
    const inputs = document.querySelectorAll("[data-save]");
    const checkboxes = document.querySelectorAll('input[type="checkbox"][data-save]');
    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");
    const bonusCount = document.getElementById("bonusCount");
    const lockdownDrawer = document.getElementById("lockdownDrawer");
    const resetBtn = document.getElementById("resetBtn");

    let wizard = null;

    const NEXT_BY_PAGE = {
      "configure-router": { label: "Next: Password Managers \u2192", href: "passwords.html" },
      "configure-isp": { label: "Next: Password Managers \u2192", href: "passwords.html" },
      "passwords": { label: "Next: Credit Freeze & SIM Defense \u2192", href: "identity-defense.html" },
      "identity-defense": { label: "Next: Security Scans \u2192", href: "scans.html" },
      "scans": { label: "Next: Outage Preparedness \u2192", href: "preparedness.html" },
      "preparedness": { label: "View Plan Overview \u2192", href: "overview.html" },
      "hacked": { label: "Go to Credit Freeze & SIM Defense \u2192", href: "identity-defense.html" }
    };
    const activePage = document.body.dataset.page || "";
    const nextTarget = NEXT_BY_PAGE[activePage];
    let completionBanner = null;
    if (progressText && nextTarget) {
      completionBanner = document.createElement("div");
      completionBanner.className = "completion-banner";
      completionBanner.id = "completionBanner";
      completionBanner.hidden = true;
      completionBanner.setAttribute("role", "status");
      const main = document.querySelector("main.sheet");
      const pager = main && main.querySelector(".page-pager");
      const footer = main && main.querySelector(".site-footer");
      if (main && pager) main.insertBefore(completionBanner, pager);
      else if (main && footer) main.insertBefore(completionBanner, footer);
      else if (main) main.appendChild(completionBanner);
    }

    function syncCompletionBannerCopy() {
      if (!completionBanner || !nextTarget) return;
      const u = ui();
      const title = u && u.completionTitle ? u.completionTitle : "Guide complete &mdash; nicely done!";
      const sub = u && u.completionSub ? u.completionSub : "Your progress is saved and your home is meaningfully safer today.";
      const cta = u && u.nextByPage && u.nextByPage[activePage] ? u.nextByPage[activePage] : nextTarget.label;
      completionBanner.innerHTML = `
        <div class="completion-banner-left">
          <span class="completion-icon" aria-hidden="true">&#10003;</span>
          <div>
            <div class="completion-title">${title}</div>
            <div class="completion-sub">${sub}</div>
          </div>
        </div>
        <a class="btn-link primary" href="${nextTarget.href}">${cta}</a>
      `;
    }

    function readStore() {
      try {
        return JSON.parse(localStorage.getItem(storageKey) || "{}");
      } catch (e) {
        return {};
      }
    }

    function writeStore(data) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(data));
      } catch (e) {}
    }

    function updateUI() {
      const u = ui();
      let done = 0;
      let total = 0;
      let bonusDone = 0;
      let bonusTotal = 0;

      checkboxes.forEach(cb => {
        const parent = cb.closest(".step, .mini-check, .lockdown-item");
        if (cb.checked) {
          parent && parent.classList.add("done");
        } else {
          parent && parent.classList.remove("done");
        }
        if (cb.dataset.group === "bonus") {
          const itemLi = cb.closest("li");
          if (itemLi && itemLi.getAttribute("data-level-hidden") === "true") return;
          bonusTotal++;
          if (cb.checked) bonusDone++;
        } else if (!cb.closest(".mini-check")) {
          total++;
          if (cb.checked) done++;
        }
      });

      const pct = total ? Math.round((done / total) * 100) : 0;
      if (progressFill) progressFill.style.width = pct + "%";
      if (progressText) {
        progressText.textContent = u && u.progressComplete
          ? u.progressComplete(done, total)
          : `${done} of ${total} ${total === 1 ? "step" : "steps"} complete`;
      }

      if (bonusCount) {
        bonusCount.textContent = u && u.bonusCount ? u.bonusCount(bonusDone, bonusTotal) : `${bonusDone} of ${bonusTotal} bonus`;
        bonusCount.classList.toggle("has-progress", bonusDone > 0);
      }

      if (completionBanner) {
        syncCompletionBannerCopy();
        completionBanner.hidden = !(total > 0 && done >= total);
      }

      if (wizard) wizard.render();
      renderNav();
    }

    function saveState() {
      const data = opts.merge ? readStore() : {};
      if (lockdownDrawer) {
        data._lockdownOpen = lockdownDrawer.open;
      }
      inputs.forEach(el => {
        data[el.dataset.save] = el.type === "checkbox" ? el.checked : el.value;
      });
      writeStore(data);
    }

    function loadState() {
      const data = readStore();
      if (lockdownDrawer && typeof data._lockdownOpen === "boolean") {
        lockdownDrawer.open = data._lockdownOpen;
      }
      inputs.forEach(el => {
        if (!(el.dataset.save in data)) return;
        if (el.type === "checkbox") el.checked = Boolean(data[el.dataset.save]);
        else el.value = data[el.dataset.save];
      });
      updateUI();
    }

    wizard = initStepWizard();
    window._refreshWorksheetUI = updateUI;

    if (lockdownDrawer) {
      lockdownDrawer.addEventListener("toggle", () => saveState());
    }

    inputs.forEach(el => {
      el.addEventListener("input", () => { saveState(); updateUI(); });
      el.addEventListener("change", () => { saveState(); updateUI(); });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const data = opts.merge ? readStore() : {};
        inputs.forEach(el => {
          if (el.type === "checkbox") el.checked = false;
          else el.value = "";
          delete data[el.dataset.save];
        });
        if (lockdownDrawer) {
          delete data._lockdownOpen;
        }
        if (opts.merge) writeStore(data);
        else {
          try { localStorage.removeItem(storageKey); } catch (e) {}
        }
        updateUI();
      });
    }

    loadState();
  }

  // Delegated 1-click copy for browser settings shortcut pills (chrome://, edge://, brave://, about:)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy-shortcut]");
    if (!btn) return;
    const val = btn.getAttribute("data-copy-shortcut");
    if (!val) return;
    const origHtml = btn.dataset.origHtml || btn.innerHTML;
    btn.dataset.origHtml = origHtml;
    const markCopied = () => {
      btn.classList.add("copied");
      btn.textContent = t3("✓ Copied! Paste in top bar", "✓ ¡Copiado! Pega arriba", "✓ Kopiert! Oben einfügen");
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.classList.remove("copied");
        btn.innerHTML = btn.dataset.origHtml || origHtml;
      }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(markCopied).catch(() => {
        try {
          const ta = document.createElement("textarea");
          ta.value = val;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          markCopied();
        } catch (err) {}
      });
    } else {
      try {
        const ta = document.createElement("textarea");
        ta.value = val;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        markCopied();
      } catch (err) {}
    }
  });

  window.CyberSite = {
    PAGES,
    getWorksheetProgress,
    getSecurityLevel,
    setSecurityLevel,
    applySecurityLevel,
    renderNav,
    initTooltips,
    initGlossaryTips,
    initStepLinks,
    initSimpleWorksheet,
    openWelcomeModal
  };

  function openHashTargetDrawer(shouldScroll) {
    const hash = window.location.hash || "";
    if (!hash || hash.length < 2) return;
    let target = null;
    try {
      target = document.getElementById(hash.slice(1));
    } catch (e) {}
    if (target && target.tagName === "DETAILS") {
      target.open = true;
      if (shouldScroll) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    }
  }

  // Calm First-Visit Welcome Modal (shown once on entry pages: overview & index)
  let welcomeGlobalBound = false;

  function hasSeenWelcome() {
    try {
      return localStorage.getItem(WELCOME_SEEN_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function markWelcomeSeen() {
    try {
      localStorage.setItem(WELCOME_SEEN_KEY, "1");
    } catch (e) {}
  }

  function closeWelcomeModal() {
    markWelcomeSeen();
    const bd = document.getElementById("welcomeModalBackdrop");
    if (bd) bd.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function renderWelcomeModalContent() {
    const modal = document.getElementById("welcomeModal");
    if (!modal) return;
    const lang = getLang();

    const ICONS = {
      wifi: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
      lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
      shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
      card: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`
    };

    const items = lang === "es"
      ? [
          { icon: ICONS.wifi, tone: "blue", title: "Proteger el internet de tu casa", desc: "Cierra la puerta principal para todos los celulares, televisores y computadoras de tu hogar." },
          { icon: ICONS.lock, tone: "purple", title: "Proteger tus contraseñas", desc: "Memoriza solo una clave mientras cada sitio web recibe su propia cerradura fuerte y única." },
          { icon: ICONS.shield, tone: "green", title: "Proteger tus cuentas en línea más importantes", desc: "Blinda tu correo principal, tu banco y tus cuentas de Apple o Google contra intrusos." },
          { icon: ICONS.card, tone: "amber", title: "Proteger tu crédito y tranquilidad", desc: "Frena préstamos falsos, evita el robo de tu número celular y mantente listo ante apagones." }
        ]
      : lang === "de"
        ? [
            { icon: ICONS.wifi, tone: "blue", title: "Ihr Heim-Internet absichern", desc: "Schützen Sie die digitale Haustür für jedes Handy, jeden Fernseher und jeden Computer im Haus." },
            { icon: ICONS.lock, tone: "purple", title: "Ihre Passwörter schützen", desc: "Merken Sie sich nur ein einziges Master-Passwort – jede Website bekommt ihr eigenes starkes Schloss." },
            { icon: ICONS.shield, tone: "green", title: "Ihre wichtigsten Online-Konten schützen", desc: "Sichern Sie Ihr Haupt-E-Mail-Konto, Online-Banking sowie Apple- oder Google-Konten vor Übernahmen." },
            { icon: ICONS.card, tone: "amber", title: "Kredit, Handynummer & Gelassenheit schützen", desc: "Blockieren Sie falsche Kredite, verhindern Sie SIM-Diebstahl und bleiben Sie bei Ausfällen entspannt." }
          ]
        : [
            { icon: ICONS.wifi, tone: "blue", title: "Securing your home internet", desc: "Lock the front door for every phone, TV, and computer in your house." },
            { icon: ICONS.lock, tone: "purple", title: "Protecting your passwords", desc: "Memorize just one passphrase while every site gets its own strong, unique lock." },
            { icon: ICONS.shield, tone: "green", title: "Protecting your most important online accounts", desc: "Guard your primary email, banking, and Apple or Google logins against takeovers." },
            { icon: ICONS.card, tone: "amber", title: "Protecting your credit & peace of mind", desc: "Block fake loans, stop phone-number theft, and stay calm through outages." }
          ];

    const listHtml = items.map(it => `
      <li class="welcome-pillar">
        <span class="welcome-pillar-icon ${it.tone}">${it.icon}</span>
        <div class="welcome-pillar-text">
          <strong>${it.title}</strong>
          <span>${it.desc}</span>
        </div>
      </li>
    `).join("");

    modal.innerHTML = `
      <div class="welcome-modal-top">
        <span class="welcome-pill">${t3("Welcome &bull; 100% Free &amp; Private", "Bienvenidos &bull; 100% Gratis y Privado", "Willkommen &bull; 100% Kostenlos &amp; Privat")}</span>
        <div class="welcome-top-controls">
          ${buildLangPickerHtml({ btnId: "welcomeLangBtn", menuId: "welcomeLangMenu", btnClass: "welcome-lang-btn" })}
          <button type="button" class="help-modal-close" id="welcomeCloseX" aria-label="${t3("Close welcome", "Cerrar bienvenida", "Willkommen schließen")}">&times;</button>
        </div>
      </div>

      <h2 id="welcomeModalTitle" class="welcome-title">${t3(
        "Protecting yourself in today&rsquo;s digital world is possible.",
        "Protegerte en el mundo digital de hoy sí es posible.",
        "Sich in der heutigen digitalen Welt zu schützen ist machbar."
      )}</h2>
      <p class="welcome-sub">${t3(
        "No tech background needed. Take one calm, plain-English step at a time &mdash; every procedure includes clear undo steps if you make a mistake.",
        "No necesitas ser técnico. Avanza un paso sencillo y claro a tu ritmo &mdash; cada cambio se puede deshacer si cometes un error.",
        "Kein Technikwissen nötig. Gehen Sie in Ruhe Schritt für Schritt vor &mdash; jede Anleitung enthält klare Schritte zum Rückgängigmachen."
      )}</p>

      <ul class="welcome-pillars">${listHtml}</ul>

      <div class="welcome-actions">
        <a href="guided-walkthrough.html" class="welcome-cta-btn" id="welcomeGuideBtn" data-welcome-nav="1">${t3("Guide Me Step-by-Step &rarr;", "Guíame Paso a Paso &rarr;", "Schritt-für-Schritt begleiten &rarr;")}</a>
        <button type="button" class="welcome-secondary-btn" id="welcomeStartBtn">${t3("Browse All Guides Myself", "Explorar las Guías por Mi Cuenta", "Alle Ratgeber selbst erkunden")}</button>
      </div>

      <div class="welcome-secondary-links">
        <a href="you-can-do-this.html" class="welcome-link" data-welcome-nav="1">${t3("&#127807; Feeling nervous? Take a 1-minute calm reset", "&#127807; ¿Nervioso? Toma 1 minuto de calma", "&#127807; Nervös? Nehmen Sie sich 1 Minute Atempause")}</a>
        <span class="welcome-link-sep" aria-hidden="true">&bull;</span>
        <a href="hacked.html" class="welcome-link urgent" data-welcome-nav="1">${t3("Emergency? I think I was hacked", "¿Emergencia? Creo que me hackearon", "Notfall? Ich glaube, ich wurde gehackt")}</a>
      </div>

      <p class="welcome-privacy">${t3(
        "Zero accounts, zero ads, zero tracking &mdash; your progress stays privately in your own browser.",
        "Cero cuentas, cero anuncios y cero rastreo &mdash; tu progreso se guarda solo en tu propio navegador.",
        "Keine Konten, keine Werbung, kein Tracking &mdash; Ihr Fortschritt bleibt privat in Ihrem eigenen Browser."
      )}</p>
    `;

    modal.querySelector("#welcomeCloseX")?.addEventListener("click", closeWelcomeModal);
    modal.querySelector("#welcomeStartBtn")?.addEventListener("click", closeWelcomeModal);
    modal.querySelectorAll("[data-welcome-nav]").forEach(a => {
      a.addEventListener("click", () => markWelcomeSeen());
    });
    bindLangPicker(modal, () => renderWelcomeModalContent());
  }

  function openWelcomeModal() {
    let backdrop = document.getElementById("welcomeModalBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "welcomeModalBackdrop";
      backdrop.className = "help-modal-backdrop welcome-modal-backdrop";
      backdrop.hidden = true;
      backdrop.innerHTML = `<div class="help-modal welcome-modal" id="welcomeModal" role="dialog" aria-modal="true" aria-labelledby="welcomeModalTitle" tabindex="-1"></div>`;
      document.body.appendChild(backdrop);

      backdrop.addEventListener("click", e => {
        if (e.target === backdrop) closeWelcomeModal();
      });
    }

    if (!welcomeGlobalBound) {
      welcomeGlobalBound = true;
      document.addEventListener("keydown", e => {
        const bd = document.getElementById("welcomeModalBackdrop");
        if (e.key === "Escape" && bd && !bd.hidden) {
          e.preventDefault();
          closeWelcomeModal();
        }
      });
    }

    renderWelcomeModalContent();
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    const modal = backdrop.querySelector("#welcomeModal");
    if (modal) modal.focus();
  }

  function maybeShowFirstVisitWelcome() {
    const activePage = document.body.dataset.page || "";
    const isEntryPage = activePage === "overview" || activePage === "isp-risks";
    if (!isEntryPage) return;
    if (window.location.hash && window.location.hash.length > 1) return;
    if (hasSeenWelcome()) return;
    openWelcomeModal();
  }

  renderNav();
  applySecurityLevel(getSecurityLevel());
  initGlossaryTips();
  initStepLinks();
  initLevelUpgradeTriggers();
  openHashTargetDrawer(true);
  window.addEventListener("hashchange", () => openHashTargetDrawer(true));

  if (window.CyberI18n && typeof window.CyberI18n.getLang === "function") {
    const savedLang = window.CyberI18n.getLang();
    if (savedLang !== "en") {
      window.CyberI18n.applyLanguage(savedLang);
    }
  }

  maybeShowFirstVisitWelcome();
})();
