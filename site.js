// Shared left-sidebar navigation, mobile drawer, merge-safe storage, progress badges, and tooltips
(function () {
  const ROUTER_SUB_IDS = ["isp-risks", "buying-router", "configure-router", "configure-isp"];
  const LEVEL_KEY = "cyber_security_level_v1";
  const LEVEL_RANK = { basic: 1, intermediate: 2, advanced: 3 };
  const LEVEL_META = {
    basic: "Essential, beginner-friendly steps only",
    intermediate: "Adds stronger home network & privacy controls",
    advanced: "Full hardening: Firewalla, KeePassXC, MAC allow-list & label OPSEC"
  };

  function getSecurityLevel() {
    try {
      const saved = localStorage.getItem(LEVEL_KEY);
      if (saved && LEVEL_RANK[saved]) return saved;
    } catch (e) {}
    return "basic";
  }

  function setSecurityLevel(level) {
    if (!LEVEL_RANK[level]) level = "basic";
    try {
      localStorage.setItem(LEVEL_KEY, level);
    } catch (e) {}
    applySecurityLevel(level);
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
      const hint = bar.querySelector("#levelHint");
      if (hint) hint.textContent = LEVEL_META[level] || "";
    }

    if (typeof window._refreshWorksheetUI === "function") {
      window._refreshWorksheetUI();
    }
  }

  function ensureLevelBar(activePage) {
    if (activePage === "calm" || activePage === "disclaimer") return;
    const main = document.querySelector("main.sheet");
    if (!main || document.getElementById("levelBar")) return;

    const bar = document.createElement("div");
    bar.id = "levelBar";
    bar.className = "level-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Choose cybersecurity level");
    bar.innerHTML = `
      <div class="level-bar-left">
        <span class="level-bar-label">Level</span>
        <div class="level-segmented" role="group" aria-label="Cybersecurity measure level">
          <button type="button" class="level-btn" data-level="basic" aria-pressed="false">Basic</button>
          <button type="button" class="level-btn" data-level="intermediate" aria-pressed="false">Intermediate</button>
          <button type="button" class="level-btn" data-level="advanced" aria-pressed="false">Advanced</button>
        </div>
      </div>
      <span class="level-hint" id="levelHint"></span>
    `;

    main.insertBefore(bar, main.firstChild);

    bar.querySelectorAll(".level-btn").forEach(btn => {
      btn.addEventListener("click", () => setSecurityLevel(btn.dataset.level));
    });
  }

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

  function getOverallProgress() {
    const tracked = PAGES.filter(p => p.storageKey);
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
    // Keep worksheets clean above the fold: place a quiet "Calm Reset" pill inside .actions
    // instead of repeating a heavy banner across every single page.
    if (activePage === "calm") return;
    const actions = document.querySelector(".top-bar .actions");
    if (actions) {
      if (!actions.querySelector('[data-calm-link="true"]')) {
        const pill = document.createElement("a");
        pill.className = "calm-inline-pill";
        pill.href = "you-can-do-this.html";
        pill.setAttribute("data-calm-link", "true");
        pill.setAttribute("title", "Feeling nervous? Try 1-minute calming techniques");
        pill.innerHTML = `<span aria-hidden="true">&#127807;</span> Calm Reset`;
        actions.insertBefore(pill, actions.firstChild);
      }
      return;
    }

    // On pages without an .actions bar (like overview.html), show the friendly ribbon cleanly
    const main = document.querySelector("main.sheet");
    if (!main || main.querySelector(".calm-ribbon")) return;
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

  function ensureLegalFooter(activePage) {
    const main = document.querySelector("main.sheet");
    if (!main || main.querySelector(".site-footer")) return;
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.setAttribute("aria-label", "Site disclaimer and legal links");
    const linkHtml = activePage === "disclaimer"
      ? `<span>Terms of Service &amp; Disclaimer</span>`
      : `<a href="disclaimer.html" data-legal-link="true">Terms of Service &amp; Disclaimer</a>`;
    footer.innerHTML = `
      <span>Educational guide only &mdash; provided &ldquo;as is&rdquo; with no warranty. Progress saves privately in your browser.</span>
      <span class="site-footer-sep" aria-hidden="true">&bull;</span>
      ${linkHtml}
    `;
    main.appendChild(footer);
  }

  function renderNav() {
    const mount = document.getElementById("siteNav");
    if (!mount) return;
    const activePage = document.body.dataset.page || "isp-risks";
    const isRouterSection = activePage === "router" || ROUTER_SUB_IDS.includes(activePage);
    const overviewIsCurrent = activePage === "overview";

    ensureMobileChrome();
    ensureLevelBar(activePage);
    ensureCalmEntry(activePage);
    ensureLegalFooter(activePage);
    const overall = getOverallProgress();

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

        <div class="sidebar-progress" aria-label="Overall cybersecurity plan progress">
          <div class="sidebar-progress-top">
            <span>${overall.areasDone} of ${overall.areasTotal} areas done</span>
            <span class="sidebar-progress-pct">${overall.pct}%</span>
          </div>
          <div class="sidebar-progress-bar">
            <div class="sidebar-progress-fill" style="width:${overall.pct}%"></div>
          </div>
        </div>

        <a class="sidebar-overview-link nav-link${overviewIsCurrent ? " active" : ""}" href="overview.html"${overviewIsCurrent ? ' aria-current="page"' : ""} data-nav="overview">
          <span>&#129517; Plan Overview</span>
        </a>

        ${groupsHtml}

        <div class="sidebar-footer">
          Progress saves privately in your browser &mdash; nothing is sent to a server.
          <a class="sidebar-legal-link${activePage === "disclaimer" ? " active" : ""}" href="disclaimer.html" data-nav="disclaimer"${activePage === "disclaimer" ? ' aria-current="page"' : ""}>Terms of Service &amp; Disclaimer</a>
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

    items.forEach((li, idx) => {
      const titleEl = li.querySelector(".step-title");
      const titleText = titleEl ? titleEl.textContent.trim() : `Step ${idx + 1}`;
      const numMatch = titleText.match(/Step\s+(\d+)/i);
      const displayNum = numMatch ? numMatch[1] : String(idx + 1);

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

    // Support left/right keyboard arrow keys between steps (when not typing in a field)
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

    function render() {
      stepsList.classList.toggle("wizard-active", !showAll);
      modeBtn.textContent = showAll ? "One step at a time" : "Show all steps";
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
      indicator.innerHTML = `Step ${currentIdx + 1} of ${items.length}<span class="stepper-kbd-hint">(&larr;/&rarr;)</span>`;
      if (currentIdx < items.length - 1) {
        nextBtn.textContent = "Next Step \u2192";
      } else {
        nextBtn.textContent = "Go to Quick Check \u2193";
      }
    }

    render();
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

    // Quiet celebratory banner revealed automatically when all page steps are complete
    const NEXT_BY_PAGE = {
      "configure-router": { label: "Next: Password Managers \u2192", href: "passwords.html" },
      "configure-isp": { label: "Next: Password Managers \u2192", href: "passwords.html" },
      "passwords": { label: "Next: Security Scans \u2192", href: "scans.html" },
      "scans": { label: "Next: Outage Preparedness \u2192", href: "preparedness.html" },
      "preparedness": { label: "View Plan Overview \u2192", href: "overview.html" }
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
      completionBanner.innerHTML = `
        <div class="completion-banner-left">
          <span class="completion-icon" aria-hidden="true">&#10003;</span>
          <div>
            <div class="completion-title">Worksheet complete &mdash; nicely done!</div>
            <div class="completion-sub">Your progress is saved and your home is meaningfully safer today.</div>
          </div>
        </div>
        <a class="btn-link primary" href="${nextTarget.href}">${nextTarget.label}</a>
      `;
      const main = document.querySelector("main.sheet");
      const pager = main && main.querySelector(".page-pager");
      if (main && pager) main.insertBefore(completionBanner, pager);
      else if (main) main.appendChild(completionBanner);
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

      if (completionBanner) {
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

  window.CyberSite = {
    PAGES,
    getWorksheetProgress,
    getSecurityLevel,
    setSecurityLevel,
    renderNav,
    initTooltips,
    initSimpleWorksheet
  };

  renderNav();
  applySecurityLevel(getSecurityLevel());
  initTooltips();
  initStepLinks();
})();
