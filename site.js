// Shared navigation, progress badges, and accessible tooltips for Personal Cybersecurity Plan
(function () {
  const PAGES = [
    { id: "overview", label: "Plan Overview", href: "overview.html", storageKey: null, total: 0 },
    { id: "router", label: "1. Router", href: "index.html", storageKey: "cyber_worksheet_router_v1", total: 7 },
    { id: "passwords", label: "2. Password Managers", href: "passwords.html", storageKey: "cyber_worksheet_passwords_v1", total: 7 },
    { id: "scans", label: "3. Security Scans", href: "scans.html", storageKey: "cyber_worksheet_scans_v1", total: 7 }
  ];

  function getWorksheetProgress(page) {
    if (!page.storageKey) return { done: 0, total: 0 };
    try {
      const data = JSON.parse(localStorage.getItem(page.storageKey) || "{}");
      if (page.id === "router") {
        const active = data._activePath === "keep-isp" ? "keep-isp" : "replace";
        const keys = active === "keep-isp"
          ? ["b_step1", "b_step2", "b_step3", "b_step4", "b_check1", "b_check2", "b_check3"]
          : ["step1", "step2", "step3", "step4", "check1", "check2", "check3"];
        const done = keys.filter(k => Boolean(data[k])).length;
        return { done, total: keys.length };
      }
      const keys = ["step1", "step2", "step3", "step4", "check1", "check2", "check3"];
      const done = keys.filter(k => Boolean(data[k])).length;
      return { done, total: keys.length };
    } catch (e) {
      return { done: 0, total: page.total };
    }
  }

  function renderNav() {
    const mount = document.getElementById("siteNav");
    if (!mount) return;
    const activePage = document.body.dataset.page || "router";

    const linksHtml = PAGES.map(p => {
      const isCurrent = p.id === activePage;
      const prog = getWorksheetProgress(p);
      const badge = prog.total > 0 && prog.done >= prog.total
        ? `<span class="nav-done-badge" title="Completed" aria-label="Completed">&#10003;</span>`
        : "";
      return `<a class="nav-link${isCurrent ? " active" : ""}" href="${p.href}"${isCurrent ? ' aria-current="page"' : ""} data-nav="${p.id}">${p.label}${badge}</a>`;
    }).join("");

    const showCalmRibbon = activePage !== "calm";
    const ribbonHtml = showCalmRibbon
      ? `
      <div class="calm-ribbon" role="region" aria-label="Encouragement and calming techniques">
        <span><strong>You can do this!</strong> Feeling a little nervous or overwhelmed by tech steps?</span>
        <a class="calm-ribbon-link" href="you-can-do-this.html" data-calm-link="true">Try quick calming techniques &rarr;</a>
      </div>`
      : "";

    mount.innerHTML = `
      <nav class="site-nav" aria-label="Cybersecurity Plan Sections">
        <a class="nav-brand" href="overview.html"><span class="nav-brand-dot" aria-hidden="true"></span>Personal Cybersecurity Plan</a>
        <div class="nav-links">${linksHtml}</div>
      </nav>${ribbonHtml}
    `;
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

    tips.forEach(tip => {
      tip.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = tip.classList.toggle("open");
        tip.setAttribute("aria-expanded", String(isOpen));
        closeAllTips(tip);
      });
      tip.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          const isOpen = tip.classList.toggle("open");
          tip.setAttribute("aria-expanded", String(isOpen));
          closeAllTips(tip);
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

  // Prevent clicking external links inside <label class="step"> from toggling the checkbox
  function initStepLinks() {
    document.querySelectorAll(".step a").forEach(link => {
      link.addEventListener("click", e => {
        e.stopPropagation();
      });
    });
  }

  // Standard worksheet controller for single-path worksheets (Passwords, Security Scans)
  function initSimpleWorksheet(storageKey) {
    const inputs = document.querySelectorAll("[data-save]");
    const checkboxes = document.querySelectorAll('input[type="checkbox"][data-save]');
    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");
    const resetBtn = document.getElementById("resetBtn");

    function updateUI() {
      let done = 0;
      let total = 0;
      checkboxes.forEach(cb => {
        const parent = cb.closest(".step, .mini-check");
        if (cb.checked) {
          parent && parent.classList.add("done");
        } else {
          parent && parent.classList.remove("done");
        }
        total++;
        if (cb.checked) done++;
      });
      const pct = total ? Math.round((done / total) * 100) : 0;
      if (progressFill) progressFill.style.width = pct + "%";
      if (progressText) progressText.textContent = `${done} of ${total} complete`;
      renderNav();
    }

    function saveState() {
      const data = {};
      inputs.forEach(el => {
        data[el.dataset.save] = el.type === "checkbox" ? el.checked : el.value;
      });
      try {
        localStorage.setItem(storageKey, JSON.stringify(data));
      } catch (e) {}
    }

    function loadState() {
      try {
        const data = JSON.parse(localStorage.getItem(storageKey) || "{}");
        inputs.forEach(el => {
          if (!(el.dataset.save in data)) return;
          if (el.type === "checkbox") el.checked = Boolean(data[el.dataset.save]);
          else el.value = data[el.dataset.save];
        });
      } catch (e) {}
      updateUI();
    }

    inputs.forEach(el => {
      el.addEventListener("input", () => { saveState(); updateUI(); });
      el.addEventListener("change", () => { saveState(); updateUI(); });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        inputs.forEach(el => {
          if (el.type === "checkbox") el.checked = false;
          else el.value = "";
        });
        try { localStorage.removeItem(storageKey); } catch (e) {}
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
