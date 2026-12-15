// Shared left-sidebar navigation, mobile drawer, merge-safe storage, progress badges, and tooltips
(function () {
  const ROUTER_SUB_IDS = ["isp-risks", "buying-router", "configure-router", "configure-isp"];

  const PAGES = [
    { id: "overview", label: "Plan Overview", href: "overview.html", storageKey: null, total: 0 },
    { id: "calm", label: "You Can Do This!", href: "you-can-do-this.html", storageKey: null, total: 0, group: "start" },
    {
      id: "router",
      label: "Secure Your Router",
      href: "index.html",
      storageKey: "cyber_worksheet_router_v1",
      total: 7,
      group: "internal",
      children: [
        { id: "isp-risks", label: "ISP Router Risks", href: "index.html" },
        { id: "buying-router", label: "Buying Your Own Router", href: "buying-router.html" },
        { id: "configure-router", label: "Configuring Your Router", href: "configure-router.html" },
        { id: "configure-isp", label: "Configuring ISP Router", href: "configure-isp.html" }
      ]
    },
    { id: "passwords", label: "Password Managers", href: "passwords.html", storageKey: "cyber_worksheet_passwords_v1", total: 7, group: "external" },
    { id: "scans", label: "Security Scans", href: "scans.html", storageKey: "cyber_worksheet_scans_v1", total: 7, group: "checkup" },
    { id: "preparedness", label: "Outage Preparedness", href: "preparedness.html", storageKey: "cyber_worksheet_preparedness_v1", total: 7, group: "checkup" }
  ];

  const GROUPS = [
    { id: "start", title: "Getting Started" },
    { id: "internal", title: "Internal (Home Network)" },
    { id: "external", title: "External (Accounts)" },
    { id: "checkup", title: "Checkup & Resilience" }
  ];

  function getWorksheetProgress(page) {
    if (!page.storageKey) return { done: 0, total: 0 };
    try {
      const data = JSON.parse(localStorage.getItem(page.storageKey) || "{}");
      if (page.id === "router") {
        const ownKeys = ["step1", "step2", "step3", "step4", "check1", "check2", "check3"];
        const ispKeys = ["b_step1", "b_step2", "b_step3", "b_step4", "b_check1", "b_check2", "b_check3"];
        const ownDone = ownKeys.filter(k => Boolean(data[k])).length;
        const ispDone = ispKeys.filter(k => Boolean(data[k])).length;
        return { done: Math.max(ownDone, ispDone), total: 7 };
      }
      const keys = ["step1", "step2", "step3", "step4", "check1", "check2", "check3"];
      const done = keys.filter(k => Boolean(data[k])).length;
      return { done, total: keys.length };
    } catch (e) {
      return { done: 0, total: page.total };
    }
  }

  function ensureMobileChrome() {
    if (document.getElementById("mobileHeader")) return;

    const header = document.createElement("div");
    header.id = "mobileHeader";
    header.className = "mobile-header";
    header.innerHTML = `
      <a class="mobile-brand" href="overview.html">
        <span aria-hidden="true">&#128737;</span>
        <span>Personal Cyber Plan</span>
      </a>
      <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-expanded="false" aria-controls="siteNav">
        <span aria-hidden="true">&#9776;</span> Menu
      </button>
    `;

    const backdrop = document.createElement("div");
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

    header.querySelector("#mobileMenuBtn").addEventListener("click", () => toggleDrawer());
    backdrop.addEventListener("click", () => toggleDrawer(false));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") toggleDrawer(false);
    });

    window._toggleMobileDrawer = toggleDrawer;
  }

  function ensureCalmRibbon(activePage) {
    const main = document.querySelector("main.sheet");
    if (!main) return;
    const existing = main.querySelector(".calm-ribbon");
    if (activePage === "calm") {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;

    const ribbon = document.createElement("div");
    ribbon.className = "calm-ribbon";
    ribbon.setAttribute("role", "region");
    ribbon.setAttribute("aria-label", "Encouragement and calming techniques");
    ribbon.innerHTML = `
      <span><strong>You can do this!</strong> Feeling a little nervous or overwhelmed by tech steps?</span>
      <a class="calm-ribbon-link" href="you-can-do-this.html" data-calm-link="true">Try quick calming techniques &rarr;</a>
    `;
    main.insertBefore(ribbon, main.firstChild);
  }

  function renderNav() {
    const mount = document.getElementById("siteNav");
    if (!mount) return;
    const activePage = document.body.dataset.page || "isp-risks";
    const isRouterSection = activePage === "router" || ROUTER_SUB_IDS.includes(activePage);
    const overviewIsCurrent = activePage === "overview";

    ensureMobileChrome();
    ensureCalmRibbon(activePage);

    const groupsHtml = GROUPS.map(group => {
      const items = PAGES.filter(p => p.group === group.id);
      const linksHtml = items.map(p => {
        const isCurrent = p.id === activePage || (p.id === "router" && isRouterSection);
        const prog = getWorksheetProgress(p);
        const badge = prog.total > 0 && prog.done >= prog.total
          ? `<span class="nav-done-badge" title="Completed" aria-label="Completed">&#10003;</span>`
          : "";
        const extraCls = p.id === "calm" ? " calm-nav" : "";

        if (p.children && p.children.length) {
          const subLinksHtml = p.children.map(c => {
            const subActive = activePage === c.id;
            return `<a class="nav-sublink${subActive ? " active" : ""}" href="${c.href}"${subActive ? ' aria-current="page"' : ""} data-subnav="${c.id}">${c.label}</a>`;
          }).join("");

          return `
            <div class="nav-sub-wrap" data-sub-parent="${p.id}">
              <div class="nav-parent-row">
                <a class="nav-link${extraCls}${isCurrent ? " active" : ""}" href="${p.href}" data-nav="${p.id}"><span>${p.label}</span>${badge}</a>
                <button type="button" class="nav-sub-toggle" aria-expanded="true" aria-label="Toggle ${p.label} submenu">&#9662;</button>
              </div>
              <div class="nav-sublist">${subLinksHtml}</div>
            </div>
          `;
        }

        return `<a class="nav-link${extraCls}${isCurrent ? " active" : ""}" href="${p.href}"${isCurrent ? ' aria-current="page"' : ""} data-nav="${p.id}"><span>${p.label}</span>${badge}</a>`;
      }).join("");

      return `
        <div class="nav-group" data-group-id="${group.id}">
          <button type="button" class="nav-group-toggle" aria-expanded="true">
            <span>${group.title}</span>
            <span class="nav-group-caret" aria-hidden="true">&#9662;</span>
          </button>
          <div class="nav-group-items">${linksHtml}</div>
        </div>
      `;
    }).join("");

    mount.innerHTML = `
      <nav class="site-nav" aria-label="Cybersecurity Plan Sections">
        <div class="sidebar-close-row">
          <button type="button" class="sidebar-close-btn" id="sidebarCloseBtn">&times; Close</button>
        </div>

        <a class="sidebar-banner" href="overview.html">
          <div class="sidebar-banner-icon" aria-hidden="true">&#128737;</div>
          <div class="sidebar-banner-title">Personal Cyber Plan</div>
          <div class="sidebar-banner-sub">Calm, plain-English steps for home &amp; accounts</div>
        </a>

        <a class="sidebar-overview-link nav-link${overviewIsCurrent ? " active" : ""}" href="overview.html"${overviewIsCurrent ? ' aria-current="page"' : ""} data-nav="overview">
          <span>&#129517; Plan Overview</span>
        </a>

        ${groupsHtml}

        <div class="sidebar-footer">
          Progress saves privately in your browser &mdash; nothing is sent to a server.
        </div>
      </nav>
    `;

    mount.querySelectorAll(".nav-group-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const groupEl = btn.closest(".nav-group");
        if (!groupEl) return;
        const collapsed = groupEl.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!collapsed));
      });
    });

    mount.querySelectorAll(".nav-sub-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".nav-sub-wrap");
        if (!wrap) return;
        const collapsed = wrap.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!collapsed));
      });
    });

    const closeBtn = mount.querySelector("#sidebarCloseBtn");
    if (closeBtn && window._toggleMobileDrawer) {
      closeBtn.addEventListener("click", () => window._toggleMobileDrawer(false));
    }
  }

  function initTooltips() {
    const tips = document.querySelectorAll(".router-tip");
    if (!tips.length) return;

    function closeAllTips(except) {
      tips.forEach(t => {
        if (t !== except) {
          t.classList.remove("open");
          t.setAttribute("aria-expanded", "false");
        }
      });
    }

    function clampTooltip(tip) {
      const card = tip.querySelector(".tooltip-card");
      if (!card || window.innerWidth <= 640) return;
      card.style.left = "50%";
      card.style.transform = "translateX(-50%)";
      const rect = card.getBoundingClientRect();
      const pad = 12;
      if (rect.right > window.innerWidth - pad) {
        const shift = rect.right - (window.innerWidth - pad);
        card.style.transform = `translateX(calc(-50% - ${Math.ceil(shift)}px))`;
      } else if (rect.left < pad) {
        const shift = pad - rect.left;
        card.style.transform = `translateX(calc(-50% + ${Math.ceil(shift)}px))`;
      }
    }

    tips.forEach(tip => {
      tip.addEventListener("mouseenter", () => clampTooltip(tip));
      tip.addEventListener("focus", () => clampTooltip(tip));
      tip.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = tip.classList.toggle("open");
        tip.setAttribute("aria-expanded", String(isOpen));
        closeAllTips(tip);
        if (isOpen) clampTooltip(tip);
      });
      tip.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          const isOpen = tip.classList.toggle("open");
          tip.setAttribute("aria-expanded", String(isOpen));
          closeAllTips(tip);
          if (isOpen) clampTooltip(tip);
        } else if (e.key === "Escape") {
          closeAllTips();
          tip.blur();
        }
      });
    });

    document.addEventListener("click", () => closeAllTips());
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeAllTips();
    });
  }

  function initStepLinks() {
    document.querySelectorAll(".step a").forEach(link => {
      link.addEventListener("click", e => {
        e.stopPropagation();
      });
    });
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
          bonusTotal++;
          if (cb.checked) bonusDone++;
        } else {
          total++;
          if (cb.checked) done++;
        }
      });

      const pct = total ? Math.round((done / total) * 100) : 0;
      if (progressFill) progressFill.style.width = pct + "%";
      if (progressText) progressText.textContent = `${done} of ${total} complete`;

      if (bonusCount) {
        bonusCount.textContent = `${bonusDone} of ${bonusTotal} bonus`;
        bonusCount.classList.toggle("has-progress", bonusDone > 0);
      }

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

  window.CyberSite = {
    PAGES,
    getWorksheetProgress,
    renderNav,
    initTooltips,
    initSimpleWorksheet
  };

  renderNav();
  initTooltips();
  initStepLinks();
})();
