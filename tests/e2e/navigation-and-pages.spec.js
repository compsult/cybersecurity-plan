// @ts-check
const { test, expect } = require("@playwright/test");

async function openNavGroup(page, groupId) {
  const mobileBtn = page.locator("#mobileMenuBtn");
  if (await mobileBtn.isVisible()) {
    const navWrap = page.locator("#siteNav");
    if (!(await navWrap.evaluate(el => el.classList.contains("open")))) {
      await mobileBtn.click();
    }
  }
  const group = page.locator(`.nav-group[data-group-id="${groupId}"]`);
  if (await group.count() && await group.evaluate(el => el.classList.contains("collapsed"))) {
    await group.locator(".nav-group-toggle").click();
  }
}

async function selectLang(page, code) {
  await page.locator("#langToggleBtn").click();
  await page.locator(`#langMenu .lang-option[data-lang="${code}"]`).click();
}

async function selectWelcomeLang(page, code) {
  await page.locator("#welcomeLangBtn").click();
  await page.locator(`#welcomeLangMenu .lang-option[data-lang="${code}"]`).click();
}

async function clickNav(page, navId) {
  const mobileBtn = page.locator("#mobileMenuBtn");
  if (await mobileBtn.isVisible()) {
    const navWrap = page.locator("#siteNav");
    if (!(await navWrap.evaluate(el => el.classList.contains("open")))) {
      await mobileBtn.click();
    }
  }
  const link = page.locator(`.nav-link[data-nav="${navId}"]`);
  const group = link.locator("xpath=ancestor::div[@data-group-id]");
  if (await group.count() && await group.evaluate(el => el.classList.contains("collapsed"))) {
    await group.locator(".nav-group-toggle").click();
  }
  await link.click();
}

test.describe("Multi-page Navigation, Passwords & Security Scans", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem("cyber_welcome_seen_v1", "1"); } catch (e) {}
    });
  });

  test("navigates smoothly across all left-sidebar pages with zero errors or horizontal overflow", async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    page.on("console", msg => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", err => pageErrors.push(err.message));
    page.on("requestfailed", req => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

    await page.goto("/");
    await expect(page.locator('.nav-link[data-nav="router"]')).toHaveClass(/\bactive\b/);

    // Navigate -> Plan Overview
    await clickNav(page, "overview");
    await expect(page).toHaveURL(/overview\.html$/);
    await expect(page.getByRole("heading", { name: /Personal Cybersecurity Plan/i })).toBeVisible();
    await expect(page.locator('.nav-link[data-nav="overview"]')).toHaveClass(/\bactive\b/);

    // Navigate -> Password Managers
    await clickNav(page, "passwords");
    await expect(page).toHaveURL(/passwords\.html$/);
    await expect(page.getByRole("heading", { name: /Guide 2: Password Managers/i })).toBeVisible();
    await expect(page.locator('.nav-link[data-nav="passwords"]')).toHaveClass(/\bactive\b/);

    // Navigate -> Security Scans
    await clickNav(page, "scans");
    await expect(page).toHaveURL(/scans\.html$/);
    await expect(page.getByRole("heading", { name: /Guide 4: Security Scans/i })).toBeVisible();
    await expect(page.locator('.nav-link[data-nav="scans"]')).toHaveClass(/\bactive\b/);

    // Navigate -> Outage Preparedness
    await clickNav(page, "preparedness");
    await expect(page).toHaveURL(/preparedness\.html$/);
    await expect(page.getByRole("heading", { name: /Guide 5: Cyber Outage Preparedness/i })).toBeVisible();
    await expect(page.locator('.nav-link[data-nav="preparedness"]')).toHaveClass(/\bactive\b/);

    // Verify no horizontal overflow on all pages
    for (const url of ["/", "/overview.html", "/passwords.html", "/scans.html", "/preparedness.html"]) {
      await page.goto(url);
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${url} should not scroll horizontally`).toBeLessThanOrEqual(1);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });

  test("Password Managers worksheet enforces tool guardrails, stepper circles, tooltips, progress, and overview sync", async ({ page }) => {
    await page.goto("/passwords.html");

    // Numbered stepper defaults to Step 1 of 4 with circles 1, 2, 3, 4
    const circles = page.locator(".stepper-circle");
    await expect(circles).toHaveCount(4);
    expect(await circles.allInnerTexts()).toEqual(["1", "2", "3", "4"]);
    await expect(page.locator('input[data-save="step1"]')).toBeVisible();
    await expect(page.locator('input[data-save="step2"]')).toBeHidden();

    // Tooltip click opens Bitwarden card without toggling Step 1 checkbox
    const step1 = page.locator('input[data-save="step1"]');
    const bitwardenTip = page.locator(".router-tip:not(.adv-tip)", { hasText: "Bitwarden" });
    await bitwardenTip.click();
    await expect(bitwardenTip).toHaveClass(/\bopen\b/);
    await expect(bitwardenTip.locator(".tooltip-card")).toContainText("Best Value");
    await expect(step1).not.toBeChecked();

    // KeePassXC is hidden on Basic, revealed on Advanced
    const keepassTip = page.locator(".router-tip:not(.adv-tip)", { hasText: "KeePassXC" });
    const advTip = page.locator(".router-tip.adv-tip", { hasText: "Advanced" });
    await expect(keepassTip).toBeHidden();

    await page.locator('.level-btn[data-level="advanced"]').click();
    await expect(keepassTip).toBeVisible();
    await keepassTip.click();
    await expect(keepassTip).toHaveClass(/\bopen\b/);
    await expect(keepassTip.locator(".tooltip-card")).toContainText("100% Local / Offline Vault");
    await expect(step1).not.toBeChecked();

    await advTip.click();
    await expect(advTip).toHaveClass(/\bopen\b/);
    await expect(keepassTip).not.toHaveClass(/\bopen\b/);
    await expect(advTip.locator(".tooltip-card")).toContainText("You own the backups");
    await expect(advTip.locator(".tooltip-card")).toContainText("Manual phone sync");
    await expect(step1).not.toBeChecked();
    await page.keyboard.press("Escape");

    // Toggle "Show all steps" to check all guardrails across steps
    await page.locator("#stepperModeBtn").click();
    await expect(page.locator('input[data-save="step2"]')).toBeVisible();
    const text = await page.locator("main.sheet").innerText();
    expect(text).toContain("Bitwarden");
    expect(text).toContain("1Password");
    expect(text).toContain("Proton Pass");
    expect(text).toContain("KeePassXC");
    expect(text).toContain("Brother P-Touch PTD220");
    expect(text).toContain("Never label what it is");
    expect(text).toContain("Leave one piece strictly in your head");
    expect(text).toContain("redundancy");
    expect(text).toContain("this clears temporary memory");
    expect(text).toContain("destroy the ribbon cartridge");
    expect(text).toContain("authenticator app or passkey");
    expect(text).not.toContain("LastPass");

    // Complete all 7 items -> all 4 stepper circles shade green, sidebar shows green badge, overview syncs
    for (const key of ["step1", "step2", "step3", "step4", "check1", "check2", "check3"]) {
      await page.locator(`input[data-save="${key}"]`).check();
    }
    for (let i = 0; i < 4; i++) {
      await expect(circles.nth(i)).toHaveClass(/\bcompleted\b/);
    }
    await expect(page.locator("#progressText")).toHaveText("4 of 4 steps complete");
    await openNavGroup(page, "guides");
    await expect(page.locator('.nav-link[data-nav="passwords"] .nav-done-badge')).toBeVisible();

    await clickNav(page, "overview");
    await expect(page.locator('[data-status-for="passwords"]')).toContainText("Complete (4/4)");
  });

  test("Security Scans worksheet includes validated free tools, tooltip, and persistence", async ({ page }) => {
    await page.goto("/scans.html");

    // Jump to Step 3 via circle 3 -> Malwarebytes tooltip works without checking Step 3
    await page.locator(".stepper-circle").nth(2).click();
    const step3 = page.locator('input[data-save="step3"]');
    const mbTip = page.locator(".router-tip", { hasText: "Malwarebytes Free" });
    await mbTip.click();
    await expect(mbTip).toHaveClass(/\bopen\b/);
    await expect(step3).not.toBeChecked();

    // Expand all steps & switch to Intermediate to verify full content guardrails including GRC ShieldsUP!
    await page.locator('.level-btn[data-level="intermediate"]').click();
    await page.locator("#stepperModeBtn").click();
    const text = await page.locator("main.sheet").innerText();
    expect(text).toContain("haveibeenpwned.com");
    expect(text).toContain("GRC ShieldsUP!");
    expect(text).toContain("Malwarebytes Free");
    expect(text).toContain("virustotal.com");
    expect(text).toContain("Never upload private or personal files");
    expect(text).not.toContain("Kaspersky");

    // Check progress & reload persistence
    await page.locator('input[data-save="step1"]').check();
    await page.locator("#sc_devices").fill("9 devices");
    await expect(page.locator("#progressText")).toHaveText("1 of 4 steps complete");

    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("1 of 4 steps complete");
    await expect(page.locator("#sc_devices")).toHaveValue("9 devices");
    await expect(page.locator(".stepper-circle").nth(0)).toHaveClass(/\bcompleted\b/);

    // Print hides the top navbar and stepper
    await page.emulateMedia({ media: "print" });
    await expect(page.locator(".site-nav-wrap")).toBeHidden();
    await expect(page.locator(".stepper-bar")).toBeHidden();
  });

  test("encouragement ribbon opens You Can Do This page with calming techniques and breathing timer", async ({ page }) => {
    // Overview uses the compact inline Calm Reset pill (not the wide banner)
    await page.goto("/overview.html");
    await expect(page.locator(".calm-ribbon")).toHaveCount(0);
    await expect(page.locator(".top-bar .calm-inline-pill")).toContainText("Calm Reset");

    await page.goto("/");

    // Calm Reset pill is visible on guides and opens You Can Do This
    const calmLink = page.locator('[data-calm-link="true"]');
    await expect(calmLink).toBeVisible();
    await calmLink.click();

    await expect(page).toHaveURL(/you-can-do-this\.html$/);
    await expect(page.getByRole("heading", { name: /You Can Do This!/i })).toBeVisible();
    await expect(page.getByText(/Does this make you feel a bit nervous\? Try these techniques/i)).toBeVisible();
    await expect(page.locator(".technique-card")).toHaveCount(5);

    // Ribbon does not double-render on the calming page itself
    await expect(page.locator(".calm-ribbon")).toHaveCount(0);

    // Interactive 1-minute breathing widget starts and pauses cleanly
    const toggleBtn = page.locator("#breatheToggle");
    await expect(toggleBtn).toHaveText("Start 1-Minute Breath");
    await toggleBtn.click();
    await expect(toggleBtn).toHaveText("Pause");
    await expect(page.locator("#breathePhase")).toContainText("Breathe in slowly");
    await expect(page.locator("#breatheCycle")).toContainText("Round 1 of 4");

    await toggleBtn.click();
    await expect(toggleBtn).toHaveText("Start 1-Minute Breath");

    // Zero horizontal overflow on desktop & mobile
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("all illustrations across every page load cleanly with non-zero dimensions", async ({ page }) => {
    const urls = [
      "/configure-router.html",
      "/configure-isp.html",
      "/overview.html",
      "/passwords.html",
      "/scans.html",
      "/preparedness.html",
      "/you-can-do-this.html"
    ];
    for (const url of urls) {
      await page.goto(url);
      const advBtn = page.locator('.level-btn[data-level="advanced"]');
      if (await advBtn.isVisible()) await advBtn.click();
      const results = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        return imgs
          .filter(img => img.offsetParent !== null)
          .map(img => ({ src: img.getAttribute("src"), complete: img.complete, width: img.naturalWidth }));
      });
      expect(results.length, `Expected at least one visible illustration on ${url}`).toBeGreaterThan(0);
      for (const img of results) {
        expect(img.complete && img.width > 0, `Image failed to load on ${url}: ${img.src}`).toBe(true);
      }
    }
  });

  test("Secure Your Router sub-menus have clean unnumbered labels and open each dedicated page", async ({ page }) => {
    await page.goto("/");

    const mobileBtn = page.locator("#mobileMenuBtn");
    const openMenuIfMobile = async () => {
      if (await mobileBtn.isVisible()) {
        const navWrap = page.locator("#siteNav");
        if (!(await navWrap.evaluate(el => el.classList.contains("open")))) {
          await mobileBtn.click();
        }
      }
    };

    await openMenuIfMobile();
    await openNavGroup(page, "guides");
    const subLabels = await page.locator(".nav-sublink").allInnerTexts();
    expect(subLabels).toEqual([
      "ISP Router Risks",
      "Buying Your Own Router",
      "Configuring Your Router",
      "Configuring ISP Router"
    ]);

    // Navigate to each of the 4 dedicated router sub-pages via the sidebar
    await page.locator('.nav-sublink[data-subnav="buying-router"]').click();
    await expect(page).toHaveURL(/buying-router\.html$/);
    await expect(page.getByRole("heading", { name: /Buying Your Own Router/i })).toBeVisible();

    await openNavGroup(page, "guides");
    await page.locator('.nav-sublink[data-subnav="configure-router"]').click();
    await expect(page).toHaveURL(/configure-router\.html$/);
    await expect(page.getByRole("heading", { name: /Configuring Your Router/i })).toBeVisible();

    await openNavGroup(page, "guides");
    await page.locator('.nav-sublink[data-subnav="configure-isp"]').click();
    await expect(page).toHaveURL(/configure-isp\.html$/);
    await expect(page.getByRole("heading", { name: /Configuring ISP Router/i })).toBeVisible();

    await openNavGroup(page, "guides");
    await page.locator('.nav-sublink[data-subnav="isp-risks"]').click();
    await expect(page).toHaveURL(/index\.html$/);
    await expect(page.getByRole("heading", { name: /ISP Router Risks/i })).toBeVisible();

    // Check zero horizontal overflow across all 4 router pages
    for (const url of ["/", "/buying-router.html", "/configure-router.html", "/configure-isp.html"]) {
      await page.goto(url);
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${url} should not scroll horizontally`).toBeLessThanOrEqual(1);
    }
  });

  test("Cyber Outage Preparedness covers financial redundancy, offline records, home buffer, phishing defense, and persists", async ({ page }) => {
    await page.goto("/preparedness.html");

    // Show all steps to verify full worksheet copy and check all 7 items
    await page.locator("#stepperModeBtn").click();
    const text = await page.locator("main.sheet").innerText();
    expect(text).toContain("Principal Financial");
    expect(text).toContain("completely separate bank");
    expect(text).toContain("don't tell others you keep cash at home");
    expect(text).toContain("drinking water");
    expect(text).toContain("never click links in unexpected messages");
    expect(text).toContain("Urgency Trap");

    // Check progress, notes, completion celebration banner, and overall sidebar sync
    for (const key of ["step1", "step2", "step3", "step4", "check1", "check2", "check3"]) {
      await page.locator(`input[data-save="${key}"]`).check();
    }
    await page.locator("#pr_bank").fill("Local Credit Union");
    await expect(page.locator("#progressText")).toHaveText("4 of 4 steps complete");
    await expect(page.locator(".stepper-circle.completed")).toHaveCount(4);
    await expect(page.locator("#completionBanner")).toBeVisible();
    await expect(page.locator("#completionBanner")).toContainText("Guide complete");

    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("4 of 4 steps complete");
    await expect(page.locator("#pr_bank")).toHaveValue("Local Credit Union");
    await expect(page.locator("#completionBanner")).toBeVisible();

    await clickNav(page, "overview");
    await expect(page.locator('[data-status-for="preparedness"]')).toContainText("Complete (4/4)");
    await expect(page.locator(".sidebar-progress")).toHaveCount(0);
  });

  test("3-Question Personal Plan Builder generates tailored recommendations, reorders worksheets, and persists", async ({ page }) => {
    await page.goto("/overview.html");

    await expect(page.locator("#quizStepLabel")).toHaveText("Question 1 of 3");
    await page.locator('.quiz-opt[data-opt="keep-isp"]').click();

    await expect(page.locator("#quizStepLabel")).toHaveText("Question 2 of 3");
    await page.locator('.quiz-opt[data-opt="offline"]').click();

    await expect(page.locator("#quizStepLabel")).toHaveText("Question 3 of 3");
    await page.locator('.quiz-opt[data-opt="preparedness"]').click();

    // Tailored plan renders immediately and auto-selects Advanced level for offline KeePassXC user
    await expect(page.locator("#planResult")).toBeVisible();
    await expect(page.locator('.level-btn[data-level="advanced"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator("#planFirstCta")).toHaveAttribute("href", "preparedness.html");
    await expect(page.locator("#planRouterPick")).toContainText("Configuring ISP Router");
    await expect(page.locator("#planVaultPick")).toContainText("KeePassXC");

    // Roadmap cards reordered with Outage Preparedness first
    const firstCardId = await page.locator("#roadmapGrid .roadmap-card").first().getAttribute("data-card-id");
    expect(firstCardId).toBe("preparedness");

    // Persists across reload
    await page.reload();
    await expect(page.locator("#planResult")).toBeVisible();
    await expect(page.locator("#planVaultPick")).toContainText("KeePassXC");

    // Retake Quiz resets cleanly back to Question 1
    await page.locator("#quizRetakeBtn").click();
    await expect(page.locator("#quizFlow")).toBeVisible();
    await expect(page.locator("#quizStepLabel")).toHaveText("Question 1 of 3");
  });

  test("stepper supports keyboard ArrowRight and ArrowLeft navigation", async ({ page }) => {
    await page.goto("/passwords.html");
    await expect(page.locator('input[data-save="step1"]')).toBeVisible();
    await expect(page.locator('input[data-save="step2"]')).toBeHidden();

    await page.keyboard.press("ArrowRight");
    await expect(page.locator('input[data-save="step2"]')).toBeVisible();
    await expect(page.locator('input[data-save="step1"]')).toBeHidden();

    await page.keyboard.press("ArrowLeft");
    await expect(page.locator('input[data-save="step1"]')).toBeVisible();

    // Gap #2: Arrow keys inside text inputs must NOT accidentally switch steps
    const pmInput = page.locator("#pm_app");
    await pmInput.click();
    await pmInput.fill("Bitwarden");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expect(page.locator('input[data-save="step1"]')).toBeVisible();
    await expect(page.locator('input[data-save="step2"]')).toBeHidden();
  });

  test("Personal Plan Quiz Back button and remaining branches (replace/privacy/calm & unsure/simple/passwords)", async ({ page }) => {
    await page.goto("/overview.html");

    // Start with keep-isp, then use Back button to change to replace
    await page.locator('.quiz-opt[data-opt="keep-isp"]').click();
    await expect(page.locator("#quizStepLabel")).toHaveText("Question 2 of 3");
    await page.locator("#quizBackBtn").click();
    await expect(page.locator("#quizStepLabel")).toHaveText("Question 1 of 3");

    // Branch A: replace + privacy + calm
    await page.locator('.quiz-opt[data-opt="replace"]').click();
    await page.locator('.quiz-opt[data-opt="privacy"]').click();
    await page.locator('.quiz-opt[data-opt="calm"]').click();

    await expect(page.locator("#planResult")).toBeVisible();
    await expect(page.locator("#planFirstCta")).toHaveAttribute("href", "you-can-do-this.html");
    await expect(page.locator("#planRouterPick")).toContainText("Ubiquiti UniFi");
    await expect(page.locator("#planVaultPick")).toContainText("Proton Pass");
    await expect(page.locator('#roadmapGrid [data-card-id="router"]')).toHaveAttribute("href", "buying-router.html");

    // Retake -> Branch B: unsure + simple + passwords
    await page.locator("#quizRetakeBtn").click();
    await page.locator('.quiz-opt[data-opt="unsure"]').click();
    await page.locator('.quiz-opt[data-opt="simple"]').click();
    await page.locator('.quiz-opt[data-opt="passwords"]').click();

    await expect(page.locator("#planFirstCta")).toHaveAttribute("href", "passwords.html");
    await expect(page.locator("#planRouterPick")).toContainText("ISP Router Risks");
    await expect(page.locator("#planVaultPick")).toContainText("1Password");
    const firstCardId = await page.locator("#roadmapGrid .roadmap-card").first().getAttribute("data-card-id");
    expect(firstCardId).toBe("passwords");
  });

  test("external links inside Security Scans steps open safely without toggling step checkboxes", async ({ page, context }) => {
    await page.goto("/scans.html");
    await page.locator('.level-btn[data-level="intermediate"]').click();
    await page.locator("#stepperModeBtn").click();

    const links = page.locator(".step a[href^='https://']");
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(3);

    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      await expect(link).toHaveAttribute("target", "_blank");
      const rel = (await link.getAttribute("rel")) || "";
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    }

    // Intercept popup so clicking external link doesn't require internet, and verify Step 1 stays unchecked
    await context.route("https://haveibeenpwned.com/**", route => route.abort());
    const step1 = page.locator('input[data-save="step1"]');
    await expect(step1).not.toBeChecked();
    const popupPromise = page.waitForEvent("popup");
    await page.locator('.step a[href*="haveibeenpwned.com"]').click();
    const popup = await popupPromise;
    await popup.close();
    await expect(step1).not.toBeChecked();
  });

  test("sidebar group toggles, router submenu collapse, and mobile drawer close controls work cleanly", async ({ page }) => {
    await page.goto("/");

    const mobileBtn = page.locator("#mobileMenuBtn");
    const navWrap = page.locator("#siteNav");
    const isMobile = await mobileBtn.isVisible();

    if (isMobile) {
      await mobileBtn.click();
      await expect(navWrap).toHaveClass(/\bopen\b/);

      // Escape closes mobile drawer
      await page.keyboard.press("Escape");
      await expect(navWrap).not.toHaveClass(/\bopen\b/);

      // Reopen for group/submenu collapse checks
      await mobileBtn.click();
      await expect(navWrap).toHaveClass(/\bopen\b/);
    }

    // On initial load, all 3 top-level left-menu section headers start collapsed!
    const allGroups = page.locator(".nav-group");
    await expect(allGroups).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(allGroups.nth(i)).toHaveClass(/\bcollapsed\b/);
      await expect(allGroups.nth(i).locator(".nav-group-toggle")).toHaveAttribute("aria-expanded", "false");
    }

    // Expand & re-collapse the Protection Guides section group
    const guidesGroup = page.locator('.nav-group[data-group-id="guides"]');
    const guidesToggle = guidesGroup.locator(".nav-group-toggle");
    const guidesFirstLink = guidesGroup.locator('.nav-link[data-nav="passwords"]');
    await expect(guidesFirstLink).toBeHidden();
    await guidesToggle.click();
    await expect(guidesGroup).not.toHaveClass(/\bcollapsed\b/);
    await expect(guidesToggle).toHaveAttribute("aria-expanded", "true");
    await expect(guidesFirstLink).toBeVisible();
    await guidesToggle.click();
    await expect(guidesGroup).toHaveClass(/\bcollapsed\b/);
    await expect(guidesToggle).toHaveAttribute("aria-expanded", "false");
    await expect(guidesFirstLink).toBeHidden();

    // Expand Protection Guides -> on "/", the active guide (Secure Your Router) auto-expands its submenu while inactive guides stay collapsed
    await openNavGroup(page, "guides");
    const routerSubWrap = page.locator('.nav-sub-wrap[data-sub-parent="router"]');
    const subToggle = routerSubWrap.locator(".nav-sub-toggle");
    await expect(routerSubWrap).not.toHaveClass(/\bcollapsed\b/);
    await expect(routerSubWrap.locator(".nav-sublist")).toBeVisible();
    await subToggle.click();
    await expect(routerSubWrap).toHaveClass(/\bcollapsed\b/);
    await expect(routerSubWrap.locator(".nav-sublist")).toBeHidden();
    await subToggle.click();
    await expect(routerSubWrap).not.toHaveClass(/\bcollapsed\b/);
    await expect(routerSubWrap.locator(".nav-sublist")).toBeVisible();

    const pwSubWrap = page.locator('.nav-sub-wrap[data-sub-parent="passwords"]');
    await expect(pwSubWrap).toHaveClass(/\bcollapsed\b/);
    await expect(pwSubWrap.locator(".nav-steplist")).toBeHidden();

    // Reloading the page resets all 3 left-menu groups back to collapsed
    await page.reload();
    if (isMobile) {
      await mobileBtn.click();
      await expect(navWrap).toHaveClass(/\bopen\b/);
    }
    for (let i = 0; i < 3; i++) {
      await expect(allGroups.nth(i)).toHaveClass(/\bcollapsed\b/);
      await expect(allGroups.nth(i).locator(".nav-group-toggle")).toHaveAttribute("aria-expanded", "false");
    }

    if (isMobile) {
      await page.locator("#sidebarCloseBtn").click();
      await expect(navWrap).not.toHaveClass(/\bopen\b/);
    }
  });

  test("Terms of Service & Disclaimer page loads from footer link with all legal sections and zero overflow", async ({ page }) => {
    await page.goto("/overview.html");

    const footerLink = page.locator('.site-footer a[data-legal-link="true"]');
    await expect(footerLink).toBeVisible();
    await footerLink.click();

    await expect(page).toHaveURL(/disclaimer\.html$/);
    await expect(page.getByRole("heading", { name: /Terms of Service & Disclaimer/i })).toBeVisible();
    await expect(page.locator(".legal-card")).toHaveCount(7);
    await expect(page.locator("#levelBar .level-btn")).toHaveCount(0);
    await expect(page.locator("#langToggleBtn")).toBeVisible();

    const text = await page.locator("main.sheet").innerText();
    expect(text).toContain("Educational & Informational Purpose Only");
    expect(text).toContain("No Warranty");
    expect(text).toContain("Limitation of Liability");
    expect(text).toContain("localStorage");

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, "disclaimer.html should not overflow horizontally").toBeLessThanOrEqual(1);
  });

  test("Compact top language picker switches full site to Panamanian Spanish, persists across pages, and switches cleanly back to English", async ({ page }) => {
    await page.goto("/overview.html");

    // Prominent Basic / Intermediate / Advanced buttons + compact language picker showing active flag & label
    const langBtn = page.locator("#langToggleBtn");
    await expect(langBtn).toBeVisible();
    await expect(langBtn).toContainText("English");
    await expect(langBtn.locator("svg.lang-flag")).toBeVisible();

    const basicBox = await page.locator('.level-btn[data-level="basic"]').boundingBox();
    expect(basicBox && basicBox.height, "Level buttons should be noticeably tall & easy to tap").toBeGreaterThanOrEqual(36);

    // Open compact picker -> lists English, Español, Deutsch -> switch to Panamanian Spanish
    await langBtn.click();
    await expect(page.locator("#langMenu")).toBeVisible();
    await expect(page.locator("#langMenu .lang-option")).toHaveCount(3);
    await page.locator('#langMenu .lang-option[data-lang="es"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "es-PA");
    await expect(langBtn).toContainText("Español");
    await expect(page.locator('.level-btn[data-level="basic"]')).toHaveText("Básico");
    await expect(page.locator('.level-btn[data-level="intermediate"]')).toHaveText("Intermedio");
    await expect(page.locator('.level-btn[data-level="advanced"]')).toHaveText("Avanzado");
    await expect(page.getByRole("heading", { name: /Plan Personal de Ciberseguridad/i })).toBeVisible();
    await expect(page.locator("#quizQuestion")).toContainText("¿Puedes cambiar el router");

    // Language persists across page navigation -> Configuring ISP Router + Tigo/+Movil visual guides
    await page.goto("/configure-isp.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "es-PA");
    await expect(page.getByRole("heading", { name: /Configurar Router del Proveedor/i })).toBeVisible();
    await expect(page.locator("#ispVisualGuide")).toContainText("Guías Visuales de Routers: Tigo, +Móvil y Starlink");

    // Check a step in Spanish, then switch back to English -> progress stays checked!
    await page.locator('input[data-save="b_step1"]').check();
    await selectLang(page, "en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { name: /Configuring ISP Router/i })).toBeVisible();
    await expect(page.locator('input[data-save="b_step1"]')).toBeChecked();
    await expect(page.locator("#progressText")).toHaveText("1 of 4 steps complete");

    // Verify Spanish works cleanly on Disclaimer & You Can Do This pages with zero overflow
    await selectLang(page, "es");
    for (const url of ["/passwords.html", "/scans.html", "/preparedness.html", "/you-can-do-this.html", "/disclaimer.html"]) {
      await page.goto(url);
      await expect(page.locator("html")).toHaveAttribute("lang", "es-PA");
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${url} in Spanish should not overflow horizontally`).toBeLessThanOrEqual(1);
    }
  });

  test("left sidebar lists each step as a sub-menu, deep-links to exact step, highlights active, shows checkmarks, and translates", async ({ page }) => {
    await page.goto("/overview.html");

    const openDrawerIfMobile = async () => {
      const mobileBtn = page.locator("#mobileMenuBtn");
      if (await mobileBtn.isVisible()) {
        const navWrap = page.locator("#siteNav");
        if (!(await navWrap.evaluate(el => el.classList.contains("open")))) {
          await mobileBtn.click();
        }
      }
    };

    await openDrawerIfMobile();
    await openNavGroup(page, "guides");
    // Password Managers, Security Scans, and Outage Preparedness each list 4 step sub-links
    await expect(page.locator('.nav-steplink[data-step-page="passwords"]')).toHaveCount(4);
    await expect(page.locator('.nav-steplink[data-step-page="scans"]')).toHaveCount(4);
    await expect(page.locator('.nav-steplink[data-step-page="preparedness"]')).toHaveCount(4);

    // Expand Password Managers submenu on Overview, then click Step 3 -> deep-links straight to Step 3 in the stepper
    await page.locator('.nav-sub-wrap[data-sub-parent="passwords"] .nav-sub-toggle').click();
    await page.locator('.nav-steplink[data-step-page="passwords"][data-step-index="2"]').click();
    await expect(page).toHaveURL(/passwords\.html#step-3$/);
    await expect(page.locator('input[data-save="step3"]')).toBeVisible();
    await expect(page.locator('input[data-save="step1"]')).toBeHidden();

    // Check Step 3 -> green checkmark appears on its sidebar step sub-link (active guide's steps auto-expand)
    await page.locator('input[data-save="step3"]').check();
    await openDrawerIfMobile();
    await openNavGroup(page, "guides");
    const step3Nav = page.locator('.nav-steplink[data-step-page="passwords"][data-step-index="2"]');
    await expect(step3Nav).toHaveClass(/\bactive\b/);
    await expect(step3Nav).toHaveClass(/\bdone\b/);
    await expect(step3Nav.locator(".nav-step-check")).toBeVisible();

    // Click Step 2 on the same page -> switches stepper in-place to Step 2
    await page.locator('.nav-steplink[data-step-page="passwords"][data-step-index="1"]').click();
    await expect(page.locator('input[data-save="step2"]')).toBeVisible();
    await expect(page.locator('input[data-save="step3"]')).toBeHidden();

    // Configuring Your Router expands its 3 nested step sub-links when visited
    await page.goto("/configure-router.html#step-3");
    await expect(page.locator('input[data-save="step4"]')).toBeVisible();
    await expect(page.locator('input[data-save="step2"]')).toBeHidden();
    await openDrawerIfMobile();
    await openNavGroup(page, "guides");
    await expect(page.locator('.nav-steplink[data-step-page="configure-router"]')).toHaveCount(3);
    await expect(page.locator('.nav-steplink[data-step-page="configure-router"][data-step-index="2"]')).toBeVisible();

    // Close drawer if mobile, switch to Spanish -> step sub-menus translate cleanly
    if (await page.locator("#sidebarCloseBtn").isVisible()) {
      await page.locator("#sidebarCloseBtn").click();
    }
    await selectLang(page, "es");
    await openDrawerIfMobile();
    await expect(page.locator('.nav-steplink[data-step-page="passwords"][data-step-index="0"]')).toContainText("Elegir gestor de contraseñas");
  });

  test("How can this help me? modal opens, lists partial and full benefits, translates to Spanish, and closes cleanly", async ({ page }) => {
    await page.goto("/index.html");

    const helpBtn = page.locator("#helpModalBtn");
    const backdrop = page.locator("#helpModalBackdrop");
    const modal = page.locator("#helpModal");

    await expect(helpBtn).toBeVisible();
    await expect(helpBtn).toContainText("How can this help me?");
    await expect(backdrop).toBeHidden();

    // Open modal -> displays both "some tips" and "all 4 guides" benefit lists
    await helpBtn.click();
    await expect(backdrop).toBeVisible();
    await expect(modal).toHaveAttribute("role", "dialog");
    await expect(modal.locator("#helpModalTitle")).toHaveText("How Can This Help Me?");
    await expect(modal.locator(".help-modal-col li")).toHaveCount(6);
    await expect(modal).toContainText("Even if you only try a few tips");
    await expect(modal).toContainText("If you complete all 5 quick guides");

    // Escape key closes modal cleanly
    await page.keyboard.press("Escape");
    await expect(backdrop).toBeHidden();

    // Switch to Panamanian Spanish -> button and modal translate cleanly
    await selectLang(page, "es");
    await expect(helpBtn).toContainText("¿Cómo me ayuda esto?");
    await helpBtn.click();
    await expect(modal.locator("#helpModalTitle")).toHaveText("¿Cómo Me Ayuda Esto?");
    await expect(modal).toContainText("Incluso si solo haces algunos consejos");
    await expect(modal).toContainText("Si completas las 5 guías rápidas");

    // Primary button closes modal cleanly
    await modal.locator("#helpModalDoneBtn").click();
    await expect(backdrop).toBeHidden();

    // Zero horizontal overflow
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("selecting an Intermediate or Advanced topic auto-updates the sticky top bar without toggling step checkboxes", async ({ page }) => {
    await page.goto("/buying-router.html");

    // Top bar is sticky on desktop (>860px) and static on mobile (<=860px)
    const barPos = await page.locator("#levelBar").evaluate(el => window.getComputedStyle(el).position);
    const viewportWidth = page.viewportSize()?.width || 1280;
    if (viewportWidth > 860) {
      expect(barPos).toBe("sticky");
    } else {
      expect(barPos).toBe("static");
    }

    // Clicking "Show Firewalla (Advanced)" upgrades top bar to Advanced and reveals Firewalla
    await expect(page.locator('.level-btn[data-level="basic"]')).toHaveClass(/\bactive\b/);
    await page.locator('button[data-select-level="advanced"]').click();
    await expect(page.locator('.level-btn[data-level="advanced"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator(".pick-card", { hasText: "Firewalla" })).toBeVisible();

    // Reset to Basic on Configuring Your Router -> clicking Extra Lockdown upgrades to Intermediate & opens drawer
    await page.goto("/configure-router.html");
    await page.locator('.level-btn[data-level="basic"]').click();
    await expect(page.locator("#lockdownDrawer")).toBeHidden();
    await page.locator('#lockdownUpgradePrompt button[data-select-level="intermediate"]').click();
    await expect(page.locator('.level-btn[data-level="intermediate"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator("#lockdownDrawer")).toBeVisible();
    await expect(page.locator("#lockdownDrawer")).toHaveAttribute("open", "");

    // On Password Managers (Basic) -> inline KeePassXC button upgrades to Advanced WITHOUT checking Step 1
    await page.goto("/passwords.html");
    await page.locator('.level-btn[data-level="basic"]').click();
    const step1 = page.locator('input[data-save="step1"]');
    await expect(step1).not.toBeChecked();
    await page.locator('.step button[data-select-level="advanced"]').first().click();
    await expect(page.locator('.level-btn[data-level="advanced"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator(".router-tip:not(.adv-tip)", { hasText: "KeePassXC" })).toBeVisible();
    await expect(step1).not.toBeChecked();
  });

  test("plain-English jargon tooltips and ISP 'What is this number?' helper work in English and Spanish without toggling checkboxes", async ({ page }) => {
    await page.goto("/configure-router.html");

    // Step 2 has RJ45 jargon tooltip -> opens plain-English analogy without checking Step 2
    const step2 = page.locator('input[data-save="step2"]');
    const rj45Tip = page.locator('.jargon-tip[data-term="rj45"]').first();
    await expect(rj45Tip).toBeVisible();
    await rj45Tip.click();
    await expect(rj45Tip).toHaveClass(/\bopen\b/);
    await expect(rj45Tip.locator(".tooltip-card")).toContainText("landline phone plug");
    await expect(step2).not.toBeChecked();

    // Configuring ISP Router -> Admin IP tooltip must start hidden, open on click, and close cleanly
    await page.goto("/configure-isp.html");
    const adminIpTip = page.locator('.isp-quick-facts .jargon-tip[data-term="ip"]');
    await expect(adminIpTip.locator(".tooltip-card")).toBeHidden();
    await adminIpTip.click();
    await expect(adminIpTip.locator(".tooltip-card")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(adminIpTip.locator(".tooltip-card")).toBeHidden();

    // "? What is this number?" opens plain-English IP explainer
    const ipHelpBtn = page.locator("#mockIpHelpBtn");
    const ipExplainer = page.locator("#mockIpExplainer");
    await expect(ipHelpBtn).toBeVisible();
    await expect(ipHelpBtn).toContainText("What is this number?");
    await expect(ipExplainer).toBeHidden();

    await ipHelpBtn.click();
    await expect(ipExplainer).toBeVisible();
    await expect(ipExplainer).toContainText("192.168.0.1");
    await expect(ipExplainer).toContainText("private house extension");

    // Switch to Panamanian Spanish -> both IP helper and glossary tooltips translate cleanly
    await selectLang(page, "es");
    await expect(page.locator("#mockIpHelpBtn")).toContainText("¿Qué es este número?");
    await expect(page.locator("#mockIpExplainer")).toContainText("extensión interna de tu router");

    const trTip = page.locator('.jargon-tip[data-term="tr069"]');
    await trTip.click();
    await expect(trTip).toHaveClass(/\bopen\b/);
    await expect(trTip.locator(".tooltip-card")).toContainText("Control Remoto del Proveedor");

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("site-wide tooltip sweep: zero tooltips stuck open on load across every page, and every tooltip dismisses cleanly", async ({ page }) => {
    const pagesWithTips = [
      "/",
      "/buying-router.html",
      "/configure-router.html",
      "/configure-isp.html",
      "/passwords.html",
      "/identity-defense.html",
      "/hacked.html",
      "/scans.html"
    ];

    for (const url of pagesWithTips) {
      await page.goto(url);
      const advBtn = page.locator('.level-btn[data-level="advanced"]');
      if (await advBtn.isVisible()) await advBtn.click();

      const showAllBtn = page.locator("#stepperModeBtn");
      if (await showAllBtn.isVisible()) await showAllBtn.click();

      const drawer = page.locator("#lockdownDrawer");
      if (await drawer.count() && !(await drawer.getAttribute("open") !== null)) {
        await drawer.locator("summary").click();
      }

      // Move cursor to neutral top-left corner so accidental hover doesn't trigger a tooltip
      await page.mouse.move(0, 0);

      const cards = page.locator(".tooltip-card");
      const total = await cards.count();
      expect(total, `Expected at least one tooltip on ${url}`).toBeGreaterThan(0);

      for (let i = 0; i < total; i++) {
        await expect(cards.nth(i), `Tooltip #${i} on ${url} should be hidden on load`).toBeHidden();
      }

      // Open EVERY visible tooltip trigger on the page and verify:
      // 1) fully inside the viewport, 2) never overlaps the desktop left sidebar or sticky top bar,
      // 3) higher z-index than sidebar & top bar, and 4) dismisses cleanly.
      const triggers = page.locator(".router-tip").filter({ has: page.locator(".info-dot") });
      const triggerCount = await triggers.count();
      for (let i = 0; i < triggerCount; i++) {
        const tip = triggers.nth(i);
        if (!(await tip.isVisible())) continue;
        await tip.scrollIntoViewIfNeeded();
        await tip.click();
        const card = tip.locator(".tooltip-card");
        await expect(card, `Tooltip #${i} on ${url} should open`).toBeVisible();

        const geom = await card.evaluate(el => {
          const r = el.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const sb = document.getElementById("siteNav");
          const sbRect = sb ? sb.getBoundingClientRect() : null;
          const sbZ = sb ? parseInt(getComputedStyle(sb).zIndex || "0", 10) : 0;
          const lb = document.getElementById("levelBar");
          const lbSticky = lb && getComputedStyle(lb).position === "sticky";
          const lbRect = lbSticky ? lb.getBoundingClientRect() : null;
          const lbZ = lb ? parseInt(getComputedStyle(lb).zIndex || "0", 10) : 0;
          const cardZ = parseInt(getComputedStyle(el).zIndex || "0", 10);
          return {
            left: r.left,
            right: r.right,
            top: r.top,
            bottom: r.bottom,
            width: r.width,
            height: r.height,
            vw,
            vh,
            sidebarRight: sbRect && vw > 860 ? sbRect.right : 0,
            levelBarBottom: lbRect ? lbRect.bottom : 0,
            cardZ,
            sbZ,
            lbZ
          };
        });

        expect(geom.width, `Tooltip #${i} on ${url} should have non-zero width`).toBeGreaterThan(100);
        expect(geom.left, `Tooltip #${i} on ${url} clipped on left`).toBeGreaterThanOrEqual(0);
        expect(geom.right, `Tooltip #${i} on ${url} clipped on right`).toBeLessThanOrEqual(geom.vw + 1);
        expect(geom.top, `Tooltip #${i} on ${url} clipped on top`).toBeGreaterThanOrEqual(0);
        expect(geom.bottom, `Tooltip #${i} on ${url} clipped on bottom`).toBeLessThanOrEqual(geom.vh + 1);
        if (geom.sidebarRight > 0) {
          expect(geom.left, `Tooltip #${i} on ${url} overlapped left menu column`).toBeGreaterThanOrEqual(geom.sidebarRight);
        }
        if (geom.levelBarBottom > 0) {
          expect(geom.top, `Tooltip #${i} on ${url} overlapped sticky top bar`).toBeGreaterThanOrEqual(geom.levelBarBottom - 1);
        }
        expect(geom.cardZ, `Tooltip #${i} z-index should beat sidebar`).toBeGreaterThan(geom.sbZ);
        expect(geom.cardZ, `Tooltip #${i} z-index should beat level bar`).toBeGreaterThan(geom.lbZ);

        await page.keyboard.press("Escape");
        await expect(card, `Tooltip #${i} on ${url} should dismiss cleanly`).toBeHidden();
      }
    }
  });

  test("Overview friendly video channels open safely with zero YouTube iframes, and senior tips render in EN & ES", async ({ page }) => {
    await page.goto("/overview.html");

    // Zero embedded iframes (strict zero-tracking-cookies promise)
    await expect(page.locator("iframe")).toHaveCount(0);

    // Left sidebar shows YouTube Help in Resources with 3 safe external YouTube sub-links
    await openNavGroup(page, "resources");
    await expect(page.locator('.nav-link[data-nav="video-help"]')).toContainText("YouTube Help");
    await page.locator('.nav-sub-wrap[data-sub-parent="video-help"] .nav-sub-toggle').click();
    const sidebarVids = page.locator(".nav-extlink");
    await expect(sidebarVids).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(sidebarVids.nth(i)).toHaveAttribute("target", "_blank");
      const rel = (await sidebarVids.nth(i).getAttribute("rel")) || "";
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    }
    if (await page.locator("#sidebarCloseBtn").isVisible()) {
      await page.locator("#sidebarCloseBtn").click();
    }

    const videoCards = page.locator("#videoGuidesSection .video-card");
    await expect(videoCards).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      const card = videoCards.nth(i);
      await expect(card).toHaveAttribute("target", "_blank");
      const rel = (await card.getAttribute("rel")) || "";
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    }

    // House-key analogy on Passwords & fake Virus Alert pop-up warning on Scans
    await page.goto("/passwords.html");
    await expect(page.locator("main.sheet")).toContainText("physical keys");

    await page.goto("/scans.html");
    await expect(page.locator("#fakePopupWarning")).toContainText("Microsoft or Apple");
    await expect(page.locator("#fakePopupWarning")).toContainText("100% fake");

    // Translates cleanly to Panamanian Spanish
    await selectLang(page, "es");
    await expect(page.locator("#fakePopupWarning")).toContainText("100% estafa");
    await page.goto("/overview.html");
    await expect(page.locator("#videosHeading")).toContainText("¿Prefieres Ver Videos?");
  });

  test("SEO & GEO assets (robots.txt, sitemap.xml, llms.txt, favicon) and per-page metadata + JSON-LD are valid across all 10 pages", async ({ page, request }) => {
    // 1. Verify crawl & AI discovery files return 200 with expected content
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Sitemap: https://cybersecurity-plan-production.up.railway.app/sitemap.xml");
    expect(robotsTxt).toContain("GPTBot");
    expect(robotsTxt).toContain("PerplexityBot");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("<urlset");

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    const llmsTxt = await llmsRes.text();
    expect(llmsTxt).toContain("# Personal Cybersecurity Plan");
    expect(llmsTxt).toContain("Ubiquiti UniFi");
    expect(llmsTxt).toContain("Tigo");

    const favRes = await request.get("/favicon.svg");
    expect(favRes.status()).toBe(200);

    // 2. Verify every page has unique title, description, canonical, OG/Twitter tags, favicon, and valid JSON-LD
    const allPages = [
      "/",
      "/overview.html",
      "/buying-router.html",
      "/configure-router.html",
      "/configure-isp.html",
      "/passwords.html",
      "/identity-defense.html",
      "/boost_mobile_number_lock_guide.html",
      "/yubikey-walkthrough.html",
      "/scans.html",
      "/preparedness.html",
      "/hacked.html",
      "/you-can-do-this.html",
      "/disclaimer.html"
    ];

    const seenTitles = new Set();
    for (const url of allPages) {
      await page.goto(url);
      const seo = await page.evaluate(() => {
        const meta = name => document.querySelector(`meta[name="${name}"]`)?.getAttribute("content") || "";
        const prop = p => document.querySelector(`meta[property="${p}"]`)?.getAttribute("content") || "";
        const ldScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(s => s.textContent || "");
        return {
          title: document.title,
          description: meta("description"),
          robots: meta("robots"),
          twitterCard: meta("twitter:card"),
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
          favicon: document.querySelector('link[rel="icon"]')?.getAttribute("href") || "",
          ogTitle: prop("og:title"),
          ogDesc: prop("og:description"),
          ogImage: prop("og:image"),
          ogUrl: prop("og:url"),
          ldScripts
        };
      });

      expect(seo.title.length, `${url} needs a title`).toBeGreaterThan(10);
      expect(seenTitles.has(seo.title), `Duplicate title on ${url}: ${seo.title}`).toBe(false);
      seenTitles.add(seo.title);

      expect(seo.description.length, `${url} meta description length`).toBeGreaterThanOrEqual(60);
      expect(seo.description.length, `${url} meta description length`).toBeLessThanOrEqual(210);
      expect(seo.robots).toContain("index");
      expect(seo.canonical).toMatch(/^https:\/\/cybersecurity-plan-production\.up\.railway\.app\//);
      expect(seo.favicon).toBe("favicon.svg");
      expect(seo.ogTitle.length).toBeGreaterThan(5);
      expect(seo.ogDesc.length).toBeGreaterThan(20);
      expect(seo.ogImage).toMatch(/^https:\/\/cybersecurity-plan-production\.up\.railway\.app\/images\/.+\.jpg$/);
      expect(seo.ogUrl).toBe(seo.canonical);
      expect(seo.twitterCard).toBe("summary_large_image");

      expect(seo.ldScripts.length, `${url} should include JSON-LD`).toBeGreaterThan(0);
      for (const raw of seo.ldScripts) {
        const parsed = JSON.parse(raw);
        expect(parsed["@context"]).toBe("https://schema.org");
      }

      // Every page's canonical URL appears in sitemap.xml
      expect(sitemapXml, `sitemap.xml should include ${seo.canonical}`).toContain(seo.canonical);
    }
  });

  test("Credit Freeze & SIM-Swap Defense and Emergency 'I Think I Was Hacked!' guides work in EN & ES with persistence and zero overflow", async ({ page }) => {
    // Open Emergency guide straight from Overview's emergency strip
    await page.goto("/overview.html");
    await page.locator("#emergencyStrip a").click();
    await expect(page).toHaveURL(/hacked\.html$/);
    await expect(page.getByRole("heading", { name: /I Think I Was Hacked!/i })).toBeVisible();
    await expect(page.locator("#levelBar .level-btn")).toHaveCount(0);
    await expect(page.locator(".stepper-circle")).toHaveCount(5);

    await page.locator('input[data-save="e_step1"]').check();
    await page.locator("#hk_case").fill("Case #98421");
    await expect(page.locator("#progressText")).toHaveText("1 of 5 steps complete");

    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("1 of 5 steps complete");
    await expect(page.locator("#hk_case")).toHaveValue("Case #98421");

    // Switch to Spanish on Emergency guide
    await selectLang(page, "es");
    await expect(page.getByRole("heading", { name: /¡Creo que Me Hackearon!/i })).toBeVisible();

    // Navigate to Guide 3: Credit Freeze & SIM-Swap Defense (persists Spanish -> switch back to English)
    await page.goto("/identity-defense.html");
    await expect(page.getByRole("heading", { name: /Bloqueo de Crédito y Defensa SIM-Swap/i })).toBeVisible();
    await selectLang(page, "en");
    await expect(page.getByRole("heading", { name: /Guide 3: Credit Freeze & SIM-Swap Defense/i })).toBeVisible();

    // Expand all steps -> verify official U.S. bureau links & Panama APC Experian
    await page.locator("#stepperModeBtn").click();
    const text = await page.locator("main.sheet").innerText();
    expect(text).toContain("Equifax");
    expect(text).toContain("Experian");
    expect(text).toContain("TransUnion");
    expect(text).toContain("apcexperian.com");
    expect(text).toContain("Tigo / +Móvil");

    // Inline Advanced YubiKey button upgrades level without checking Step 3
    const step3 = page.locator('input[data-save="step3"]');
    await page.locator('.step button[data-select-level="advanced"]').click();
    await expect(page.locator('.level-btn[data-level="advanced"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator("main.sheet")).toContainText("YubiKey");
    await expect(step3).not.toBeChecked();

    // Email auto-forwarding drawer opens cleanly for Gmail, Outlook, Yahoo, and iCloud without checking Step 4
    const step4 = page.locator('input[data-save="step4"]');
    const fwdDrawer = page.locator("#emailForwardingGuide");
    await fwdDrawer.locator("summary").click();
    await expect(fwdDrawer).toHaveAttribute("open", "");
    await expect(fwdDrawer.locator(".provider-card")).toHaveCount(4);
    await expect(fwdDrawer).toContainText("Gmail");
    await expect(fwdDrawer).toContainText("Outlook / Hotmail");
    await expect(fwdDrawer).toContainText("Yahoo Mail");
    await expect(fwdDrawer).toContainText("Apple iCloud Mail");
    await expect(step4).not.toBeChecked();

    // Zero horizontal overflow on both new pages
    for (const url of ["/identity-defense.html", "/hacked.html"]) {
      await page.goto(url);
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${url} should not overflow horizontally`).toBeLessThanOrEqual(1);
    }
  });

  test("vetted step-matched YouTube walkthrough pills render cleanly in EN & ES with zero iframes and zero overflow", async ({ page }) => {
    const pagesWithVideos = [
      { url: "/overview.html", expectedIds: ["SjgbEhu3Ppg"], esSnippet: "3 Gestores de Contraseñas Hackeados" },
      { url: "/configure-router.html#step-2", expectedIds: ["TiW2EPzWEm8", "nU9KgZn3YPY", "lBZ0PoHWHzs"], esSnippet: "Configuración Inicial de UniFi" },
      { url: "/passwords.html#step-1", expectedIds: ["SjgbEhu3Ppg", "OkYKb0Sx-XA", "seMl5imFNCQ"], esSnippet: "Configurar Bitwarden Desde Cero" },
      { url: "/passwords.html#step-3", expectedIds: ["_ArHUwI9uC4"], esSnippet: "Cómo Configurar Google Authenticator" },
      { url: "/identity-defense.html#step-1", expectedIds: ["FA6pXv_fgEU"], esSnippet: "Congela tu Crédito Gratis" },
      { url: "/identity-defense.html#step-2", expectedIds: ["3YEvMPe-h98"], esSnippet: "SIM Swapping" },
      { url: "/hacked.html", expectedIds: ["wuj5tvnbJwg", "NeHl-A2SPUU"], esSnippet: "Cómo Evitar Estafas de Soporte Técnico" },
      { url: "/scans.html#step-1", expectedIds: ["4t678eUmhvU", "wuj5tvnbJwg"], esSnippet: "Cómo Usar Have I Been Pwned" }
    ];

    for (const entry of pagesWithVideos) {
      await page.goto(entry.url);

      // Zero embedded YouTube iframes (privacy guarantee)
      await expect(page.locator("iframe")).toHaveCount(0);

      for (const vid of entry.expectedIds) {
        const pill = page.locator(`a.video-pill[href="https://www.youtube.com/watch?v=${vid}"]`).first();
        await expect(pill, `${entry.url} should display vetted video ${vid}`).toBeVisible();
        await expect(pill).toHaveAttribute("target", "_blank");
        await expect(pill).toHaveAttribute("rel", /noopener/);
        await expect(pill).toHaveAttribute("rel", /noreferrer/);
        // Ensure pill sits outside <label class="step"> so clicking it never toggles a step checkbox
        const insideStepLabel = await pill.evaluate(el => Boolean(el.closest("label.step")));
        expect(insideStepLabel, `video pill ${vid} must be outside <label class="step">`).toBe(false);
      }

      // Switch to Spanish -> translates walkthrough label & title cleanly, notes English/subtitles
      await selectLang(page, "es");
      await expect(page.locator("main.sheet")).toContainText(entry.esSnippet);
      await expect(page.locator("main.sheet")).toContainText("subtítulos");

      // Zero horizontal overflow
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${entry.url} should not overflow in Spanish`).toBeLessThanOrEqual(1);

      // Restore English for next iteration
      await selectLang(page, "en");
    }
  });

  test("top-bar Basic/Intermediate/Advanced ? buttons open calm per-level checklists with live progress, level switch, and Spanish support", async ({ page }) => {
    await page.goto("/passwords.html");

    // All 3 ? buttons are visible in the top bar without overflowing horizontally
    await expect(page.locator('.level-info-btn[data-level-info="basic"]')).toBeVisible();
    await expect(page.locator('.level-info-btn[data-level-info="intermediate"]')).toBeVisible();
    await expect(page.locator('.level-info-btn[data-level-info="advanced"]')).toBeVisible();

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);

    // Open Basic ? checklist -> shows Guided Mode CTA + 5 core guides (1-to-1) with live X/4 step badges
    await page.locator('.level-info-btn[data-level-info="basic"]').click();
    const modal = page.locator("#levelChecklistModal");
    await expect(modal).toBeVisible();
    await expect(modal.locator('#lcGuidedBox a[href="guided-walkthrough.html"]')).toBeVisible();
    await expect(modal.locator(".lc-item")).toHaveCount(5);
    await expect(modal.locator(".lc-progress-pill")).toHaveText("0 of 5 guides done");
    await expect(modal.locator('.lc-item[href="passwords.html"] .lc-step-badge')).toHaveText("0/4 steps");
    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();

    // Check Step 1 on Passwords -> re-open Basic ? -> Guide 2 badge updates live to 1/4 steps!
    await page.locator('input[data-save="step1"]').check();
    await page.locator('.level-info-btn[data-level-info="basic"]').click();
    await expect(modal.locator(".lc-progress-pill")).toHaveText("0 of 5 guides done");
    await expect(modal.locator('.lc-item[href="passwords.html"] .lc-step-badge')).toHaveText("1/4 steps");
    await expect(modal.locator('.lc-item[href="passwords.html"] .lc-step-badge')).toHaveClass(/\bis-started\b/);
    await modal.locator("#lcCloseBtn").click();
    await expect(modal).toBeHidden();

    // Complete remaining steps 2-4 on Passwords -> Guide 2 marks done (4/4 steps, 1 of 5 guides done)
    await page.evaluate(() => {
      const d = JSON.parse(localStorage.getItem("cyber_worksheet_passwords_v1") || "{}");
      d.step1 = d.step2 = d.step3 = d.step4 = true;
      localStorage.setItem("cyber_worksheet_passwords_v1", JSON.stringify(d));
    });
    await page.locator('.level-info-btn[data-level-info="basic"]').click();
    await expect(modal.locator(".lc-progress-pill")).toHaveText("1 of 5 guides done");
    await expect(modal.locator(".lc-item.is-done")).toHaveCount(1);
    await expect(modal.locator('.lc-item[href="passwords.html"] .lc-step-badge')).toHaveText("4/4 steps");
    await modal.locator("#lcCloseBtn").click();
    await expect(modal).toBeHidden();

    // Open Intermediate ? while on Basic -> shows 4 items and Switch to Intermediate button
    await page.locator('.level-info-btn[data-level-info="intermediate"]').click();
    await expect(modal.locator(".lc-item")).toHaveCount(4);
    await expect(modal.locator("#lcSwitchLevelBtn")).toContainText("Switch to Intermediate");
    await modal.locator("#lcSwitchLevelBtn").click();
    await expect(modal).toBeHidden();
    await expect(page.locator('.level-btn[data-level="intermediate"]')).toHaveClass(/\bactive\b/);

    // Switch to Spanish -> open Advanced ? -> translates cleanly with zero overflow
    await selectLang(page, "es");
    await page.locator('.level-info-btn[data-level-info="advanced"]').click();
    await expect(modal).toContainText("4 defensas opcionales de máxima privacidad");
    await expect(modal.locator(".lc-item")).toHaveCount(4);
    await expect(modal.locator("#lcSwitchLevelBtn")).toContainText("Cambiar a Avanzado");
    await modal.locator("#lcCloseX").click();
    await expect(modal).toBeHidden();

    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs).toBeLessThanOrEqual(1);
  });

  test("Spotlight search pill (sidebar on desktop, header icon on mobile) finds topics in EN & ES, shows quick topics, and auto-unlocks levels", async ({ page }) => {
    await page.goto("/overview.html");

    const viewportWidth = page.viewportSize()?.width || 1280;
    const trigger = viewportWidth > 860
      ? page.locator("#sidebarSearchBtn")
      : page.locator("#mobileSearchBtn");
    await expect(trigger).toBeVisible();

    // Open search modal -> displays 6 zero-typing Quick Topics; Clear is hidden; X closes cleanly
    await trigger.click();
    const modal = page.locator("#searchModal");
    const input = page.locator("#siteSearchInput");
    const clearBtn = page.locator("#searchClearBtn");
    const closeX = page.locator("#searchCloseBtn");
    await expect(modal).toBeVisible();
    await expect(clearBtn).toBeHidden();
    await expect(modal.locator(".search-topic-chip")).toHaveCount(6);

    // X button closes search modal cleanly
    await closeX.click();
    await expect(modal).toBeHidden();

    // Re-open -> typing reveals Clear button, clicking Clear resets to Quick Topics
    await trigger.click();
    await input.fill("Starlink");
    await expect(clearBtn).toBeVisible();
    await expect(modal.locator(".search-result-item").first()).toContainText("Starlink");
    await clearBtn.click();
    await expect(clearBtn).toBeHidden();
    await expect(modal.locator(".search-topic-chip")).toHaveCount(6);

    // Search "Bridge Mode" while on Basic -> clicking result upgrades level to Intermediate
    await input.fill("Bridge Mode");
    const bridgeResult = modal.locator('.search-result-item[data-search-min-level="intermediate"]').first();
    await expect(bridgeResult).toBeVisible();
    await bridgeResult.click();
    await expect(page).toHaveURL(/configure-isp\.html/);
    await expect(page.locator('.level-btn[data-level="intermediate"]')).toHaveClass(/\bactive\b/);

    // Press "/" shortcut to open search, search "gmail forwarding" -> jumps straight to Step 4 of Guide 5
    await page.keyboard.press("/");
    await expect(modal).toBeVisible();
    await input.fill("gmail forwarding");
    await expect(modal.locator(".search-result-item").first()).toContainText("Auto-Forwarding");
    await modal.locator(".search-result-item").first().click();
    await expect(page).toHaveURL(/identity-defense\.html#step-4$/);
    await expect(page.locator('input[data-save="step4"]')).toBeVisible();

    // Switch to Spanish -> search translates cleanly & supports accent-insensitive queries ("credito")
    await selectLang(page, "es");
    await trigger.click();
    await expect(modal).toContainText("Temas rápidos");
    await input.fill("credito");
    await expect(modal.locator(".search-result-item").first()).toContainText("Congelar Crédito");
    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();

    // Zero horizontal overflow
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("edge cases: Search keyboard/empty state, same-page step jumps from Search & ? checklist, and Reset on Guide 5 & Emergency", async ({ page }) => {
    // 1. Same-page jump from Intermediate ? checklist on passwords.html (Step 1 -> Step 2 in-place)
    await page.goto("/passwords.html");
    await expect(page.locator('input[data-save="step1"]')).toBeVisible();
    await page.locator('.level-info-btn[data-level-info="intermediate"]').click();
    await page.locator('#levelChecklistModal .lc-item[href="passwords.html#step-2"]').click();
    await expect(page.locator("#levelChecklistModal")).toBeHidden();
    await expect(page.locator('input[data-save="step2"]')).toBeVisible();
    await expect(page.locator('input[data-save="step1"]')).toBeHidden();

    // 2. Spotlight Search empty state ("No exact matches found") + ArrowDown/Enter same-page jump (Step 3 -> Step 4)
    await page.keyboard.press("/");
    const input = page.locator("#siteSearchInput");
    const modal = page.locator("#searchModal");
    await input.fill("zzzz-not-a-real-topic-999");
    await expect(modal).toContainText("No exact matches found");

    await input.fill("chrome safari edge browser password");
    await expect(modal.locator(".search-result-item").first()).toContainText("Turn Off Chrome");
    await input.press("ArrowDown");
    await expect(modal.locator(".search-result-item").first()).toHaveClass(/\bis-selected\b/);
    await input.press("Enter");
    await expect(modal).toBeHidden();
    await expect(page.locator('input[data-save="step4"]')).toBeVisible();
    await expect(page.locator('input[data-save="step3"]')).toBeHidden();

    // 3. Reset button on Guide 3 (identity-defense.html) & Emergency (hacked.html) clears checks and notes
    await page.goto("/identity-defense.html");
    await page.locator('input[data-save="step1"]').check();
    await page.locator("#id_credit").fill("Equifax + APC");
    await expect(page.locator("#progressText")).toHaveText("1 of 4 steps complete");
    await page.locator("#resetBtn").click();
    await expect(page.locator("#progressText")).toHaveText("0 of 4 steps complete");
    await expect(page.locator("#id_credit")).toHaveValue("");
    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("0 of 4 steps complete");

    await page.goto("/hacked.html");
    await page.locator('input[data-save="e_step1"]').check();
    await page.locator("#hk_case").fill("Case #777");
    await expect(page.locator("#progressText")).toHaveText("1 of 5 steps complete");
    await page.locator("#resetBtn").click();
    await expect(page.locator("#progressText")).toHaveText("0 of 5 steps complete");
    await expect(page.locator("#hk_case")).toHaveValue("");
    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("0 of 5 steps complete");
  });

  test("Rollback / Undo / Delete drawers work across all 8 procedure pages in EN & ES with zero overflow", async ({ page }) => {
    const pages = [
      { url: "/buying-router.html", minItems: 3, enHeading: "Undo, Return, or Clear", esHeading: "Deshacer, Devolver o Borrar" },
      { url: "/configure-router.html", minItems: 4, enHeading: "Undo, Roll Back, or Reset", esHeading: "Deshacer, Revertir o Reiniciar" },
      { url: "/configure-isp.html", minItems: 4, enHeading: "Reset Your ISP Router", esHeading: "Reiniciar el Router del Proveedor" },
      { url: "/passwords.html", minItems: 5, enHeading: "Undo, Roll Back, or Delete", esHeading: "Deshacer, Revertir o Borrar" },
      { url: "/scans.html", minItems: 4, enHeading: "Undo, Restore, or Uninstall", esHeading: "Deshacer, Restaurar o Desinstalar" },
      { url: "/identity-defense.html", minItems: 5, enHeading: "Undo, Unfreeze, or Reverse", esHeading: "Deshacer, Descongelar o Revertir" },
      { url: "/hacked.html", minItems: 5, enHeading: "False Alarm or Made a Mistake", esHeading: "Falsa Alarma o Cometiste un Error" },
      { url: "/preparedness.html", minItems: 3, enHeading: "Undo, Update, or Delete", esHeading: "Deshacer, Actualizar o Borrar" }
    ];

    for (const p of pages) {
      await page.goto(p.url);
      const drawer = page.locator("#rollbackDrawer");
      await expect(drawer, `${p.url} should include #rollbackDrawer`).toBeVisible();
      await expect(drawer).not.toHaveAttribute("open", "");
      await expect(drawer).toContainText(p.enHeading);

      // Expand in English -> check items & zero overflow
      await drawer.locator("summary").click();
      await expect(drawer).toHaveAttribute("open", "");
      const count = await drawer.locator(".rollback-list li").count();
      expect(count, `${p.url} rollback drawer item count`).toBeGreaterThanOrEqual(p.minItems);

      const overflowEn = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflowEn, `${p.url} should not overflow in EN when rollback drawer is open`).toBeLessThanOrEqual(1);

      // Switch to Spanish -> drawer header & body translate cleanly with zero overflow
      await selectLang(page, "es");
      await expect(drawer).toContainText("Red de Seguridad");
      await expect(drawer).toContainText(p.esHeading);
      const countEs = await drawer.locator(".rollback-list li").count();
      expect(countEs, `${p.url} ES rollback drawer item count`).toBeGreaterThanOrEqual(p.minItems);

      const overflowEs = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflowEs, `${p.url} should not overflow in ES when rollback drawer is open`).toBeLessThanOrEqual(1);

      // Switch back to English and confirm original heading restores
      await selectLang(page, "en");
      await expect(drawer).toContainText(p.enHeading);
    }

    // Verify Basic/Intermediate/Advanced level filtering inside configure-router #rollbackDrawer
    await page.goto("/configure-router.html#rollbackDrawer");
    const routerDrawer = page.locator("#rollbackDrawer");
    await expect(routerDrawer, "#rollbackDrawer hash should auto-open drawer").toHaveAttribute("open", "");
    await expect(routerDrawer.locator('.rollback-list li:not([data-min-level])')).toHaveCount(2);
    await expect(routerDrawer.locator('.rollback-list li[data-min-level="intermediate"]')).toBeHidden();
    await expect(routerDrawer.locator('.rollback-list li[data-min-level="advanced"]')).toBeHidden();

    // Spotlight Search finds rollback topics and auto-opens #rollbackDrawer on destination page
    await page.goto("/overview.html");
    await page.keyboard.press("/");
    const searchInput = page.locator("#siteSearchInput");
    await searchInput.fill("factory reset");
    const firstResult = page.locator("#searchModal .search-result-item").first();
    await expect(firstResult).toContainText(/Factory-Reset|Undo/i);
    await firstResult.click();
    await expect(page).toHaveURL(/#rollbackDrawer$/);
    await expect(page.locator("#rollbackDrawer")).toHaveAttribute("open", "");
  });
});

test.describe("First-Visit Welcome Modal", () => {
  test("shows calm 4-pillar Welcome Modal once on first visit in EN & ES, dismisses cleanly, and never blocks emergencies", async ({ page }) => {
    // 1. Emergency page (/hacked.html) NEVER auto-opens the welcome modal
    await page.goto("/hacked.html");
    await expect(page.locator("#welcomeModal")).toHaveCount(0);

    // 2. First visit to /overview.html auto-opens the calm Welcome Modal with all 4 pillars
    await page.goto("/overview.html");
    const modal = page.locator("#welcomeModal");
    await expect(modal).toBeVisible();
    await expect(modal).toContainText("Protecting yourself in today’s digital world is possible.");
    await expect(modal.locator(".welcome-pillar")).toHaveCount(4);
    await expect(modal).toContainText("Securing your home internet");
    await expect(modal).toContainText("Protecting your passwords");
    await expect(modal).toContainText("Protecting your most important online accounts");
    await expect(modal).toContainText("Protecting your credit & peace of mind");

    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "Welcome modal should not overflow horizontally in EN").toBeLessThanOrEqual(1);

    // 3. Built-in compact language picker switches modal live to Español without closing it
    await selectWelcomeLang(page, "es");
    await expect(modal).toBeVisible();
    await expect(modal).toContainText("Protegerte en el mundo digital de hoy sí es posible.");
    await expect(modal).toContainText("Proteger el internet de tu casa");
    await expect(modal).toContainText("Proteger tus contraseñas");

    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "Welcome modal should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    // Switch live to Deutsch inside Welcome Modal -> verifies German welcome copy & zero overflow
    await selectWelcomeLang(page, "de");
    await expect(modal).toBeVisible();
    await expect(modal).toContainText("Sich in der heutigen digitalen Welt zu schützen ist machbar.");
    await expect(modal).toContainText("Ihr Heim-Internet absichern");

    const overflowDe = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowDe, "Welcome modal should not overflow horizontally in DE").toBeLessThanOrEqual(1);

    // Switch back to English, verify Guide Me primary button hover stays high-contrast blue, and dismiss via Browse Myself
    await selectWelcomeLang(page, "en");
    const guideBtn = modal.locator("#welcomeGuideBtn");
    await expect(guideBtn).toContainText("Guide Me Step-by-Step");
    await guideBtn.hover();
    const hoverBg = await guideBtn.evaluate(el => window.getComputedStyle(el).backgroundImage);
    expect(hoverBg, "Guide Me Step-by-Step hover state must keep its blue gradient").toContain("linear-gradient");
    await modal.locator("#welcomeStartBtn").click();
    await expect(modal).toBeHidden();

    // 4. Reloading /overview.html or visiting / does NOT re-show the modal
    await page.reload();
    await expect(page.locator("#welcomeModal")).toHaveCount(0);
    await page.goto("/");
    await expect(page.locator("#welcomeModal")).toHaveCount(0);

    // 5. Clearing seen flag -> visiting / auto-opens modal and Escape closes it cleanly
    await page.evaluate(() => localStorage.removeItem("cyber_welcome_seen_v1"));
    await page.goto("/");
    await expect(page.locator("#welcomeModal")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#welcomeModal")).toBeHidden();

    // 6. Sidebar "Welcome Summary" button (in Resources) reopens modal from any inner page (desktop & mobile) + translates in ES
    await page.goto("/configure-router.html");
    await openNavGroup(page, "resources");
    const welcomeBtn = page.locator("#sidebarWelcomeBtn");
    await expect(welcomeBtn).toBeVisible();
    await expect(welcomeBtn).toContainText("Welcome Summary");
    await welcomeBtn.click();
    await expect(page.locator("#welcomeModal")).toBeVisible();
    await page.locator("#welcomeStartBtn").click();
    await expect(page.locator("#welcomeModal")).toBeHidden();

    // Spotlight Search ("welcome") also reopens the Welcome Modal cleanly
    await page.keyboard.press("/");
    await page.locator("#siteSearchInput").fill("welcome");
    const welcomeResult = page.locator("#searchModal .search-result-item").first();
    await expect(welcomeResult).toContainText("Welcome Summary");
    await welcomeResult.click();
    await expect(page.locator("#welcomeModal")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#welcomeModal")).toBeHidden();
  });

  test("Anxiety-friendly Guide Me Step-by-Step walkthrough covers all 9 screens, router/browser/reconnect SVGs, breather, EN/ES, and persistence", async ({ page }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem("cyber_welcome_seen_v1", "1"); } catch (e) {}
    });
    await page.goto("/guided-walkthrough.html");

    // Screen 1: Friendly router drawing + full intro header visible + "Wait — what is a router?" explainer + Undo drawer
    await expect(page.locator("#guidedPageTitle")).toBeVisible();
    await expect(page.locator("#guidedPageSub")).toBeVisible();
    await expect(page.locator(".guided-card-title")).toContainText("Meet your home router");
    await expect(page.locator(".guided-svg")).toBeVisible();
    await page.locator("#guidedExplainer summary").click();
    await expect(page.locator("#guidedExplainer")).toHaveAttribute("open", "");
    await expect(page.locator("#guidedExplainer")).toContainText("front door and mailroom");
    await page.locator("#guidedUndoDrawer summary").click();
    await expect(page.locator("#guidedUndoDrawer")).toHaveAttribute("open", "");

    // Inline 1-minute calm breather opens and closes without leaving Screen 1
    await page.locator("#guidedBreatherToggle").click();
    await expect(page.locator("#guidedBreatherPanel")).toBeVisible();
    await page.locator("#guidedBreathStartBtn").click();
    await expect(page.locator("#guidedBreathLabel")).toContainText(/Breathe in/i);
    await page.locator("#guidedBreathCloseBtn").click();
    await expect(page.locator("#guidedBreatherPanel")).toBeHidden();

    // Advance Screen 1 -> Screen 2 (Sticker) -> Screen 3 (Browser IP drawing + interactive IP chip)
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-card-title")).toContainText("Find the factory sticker");
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator("#guidedPageTitle")).toBeHidden();
    await expect(page.locator("#guidedPageSub")).toBeHidden();
    await expect(page.locator(".guided-card-title")).toContainText("log into your router");
    await expect(page.locator("#guidedWarnBox")).toBeVisible();
    await expect(page.locator("#guidedWarnBox")).toContainText("Your connection is not private");
    await expect(page.locator(".guided-svg")).toContainText("http://192.168.0.1");

    // Tap Huawei Fiber IP chip -> SVG browser address bar updates live to 192.168.100.1
    await page.locator('.guided-ip-chip[data-ip-val="192.168.100.1"]').click();
    await expect(page.locator(".guided-svg")).toContainText("http://192.168.100.1");

    // Reload -> remembers Screen 3 and selected IP automatically
    await page.reload();
    await expect(page.locator(".guided-card-title")).toContainText("log into your router");
    await expect(page.locator(".guided-svg")).toContainText("http://192.168.100.1");

    // Switch to Spanish -> translates screen title, SVG browser callout, explainer, and undo cleanly with zero overflow
    await selectLang(page, "es");
    await expect(page.locator(".guided-card-title")).toContainText("entra a tu router");
    await expect(page.locator(".guided-svg")).toContainText("Barra de direcciones");
    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "guided-walkthrough should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    // Switch back to English, verify Step 5 Reconnect Home Devices screen, and step through to Screen 9 (Celebration)
    await selectLang(page, "en");
    await page.locator("#guidedNextBtn").click(); // Step 4 (3 switches)
    await page.locator("#guidedNextBtn").click(); // Step 5 (Reconnect devices!)
    await expect(page.locator(".guided-card-title")).toContainText("reconnect your phone, laptop & TV");
    await page.locator("#guidedExplainer summary").click();
    await expect(page.locator("#guidedExplainer")).toContainText("Forget This Network");
    for (let i = 0; i < 3; i++) {
      await page.locator("#guidedNextBtn").click();
    }
    // Step 8: Progressive-disclosure expansion panel starts collapsed to minimize overwhelm, expands on click
    const creditDrawer = page.locator("#guidedCreditSimDrawer");
    const quickCards = page.locator("#guidedCreditSimCards");
    await expect(creditDrawer).toBeVisible();
    await expect(creditDrawer).toContainText("Show me how to lock my credit or number-lock my phone");
    await expect(quickCards).toBeHidden();
    await creditDrawer.locator("summary").click();
    await expect(quickCards).toBeVisible();
    await expect(quickCards).toContainText("1-888-298-0045");
    await expect(quickCards).toContainText("APC Experian");
    await expect(quickCards).toContainText("Tigo / +Móvil");
    await expect(quickCards).toContainText("Boost Mobile");
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-card-title")).toContainText("Take a proud breath");
    await expect(page.locator(".guided-card-body")).toContainText("Your connection is not private");
    await expect(page.locator("#guidedIntermediateDrawer")).toContainText("Feel ready to perform some additional security steps?");
    await expect(page.locator("#guidedIntermediateInvite")).toBeHidden();

    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "guided-walkthrough should not overflow horizontally in EN").toBeLessThanOrEqual(1);
  });

  test("Boost Mobile guide appears as a submenu under Set Carrier Port-Out / SIM PIN and works as its own page in EN & ES", async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    page.on("console", msg => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", err => pageErrors.push(err.message));
    page.on("requestfailed", req => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

    await page.goto("/identity-defense.html#step-2");

    // Step 2 includes a direct link to the Boost Mobile guide
    await expect(page.locator('.steps a[href="boost_mobile_number_lock_guide.html"]')).toBeVisible();

    // Protection Guides -> submenu under Set Carrier Port-Out / SIM PIN contains Boost Mobile Guide
    await openNavGroup(page, "guides");
    const step2Submenu = page.locator('.nav-sub-wrap[data-sub-parent="identity-defense-step-2"]');
    await expect(step2Submenu).toBeVisible();
    const boostNavLink = step2Submenu.locator('.nav-step-childlink[data-subnav="boost-mobile"]');
    await expect(boostNavLink).toBeVisible();
    await expect(boostNavLink).toContainText("Boost Mobile Guide");

    // Click submenu item -> opens dedicated Boost Mobile page within the app
    await boostNavLink.click();
    await expect(page).toHaveURL(/boost_mobile_number_lock_guide\.html$/);
    await expect(page.getByRole("heading", { name: /Boost Mobile: Lock Your Mobile Number & SIM PIN/i })).toBeVisible();

    // Active states in left sidebar
    await openNavGroup(page, "guides");
    await expect(page.locator('.nav-link[data-nav="identity-defense"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator('.nav-step-childlink[data-subnav="boost-mobile"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator('.nav-step-childlink[data-subnav="boost-mobile"]')).toHaveAttribute("aria-current", "page");

    // Close mobile drawer if open before interacting with page content
    if (await page.locator("#sidebarCloseBtn").isVisible()) {
      await page.locator("#sidebarCloseBtn").click();
    }

    // iPhone / Android tabs switch cleanly
    await expect(page.locator("#boostTabIphone")).toBeVisible();
    await expect(page.locator("#boostTabAndroid")).toBeHidden();
    await page.locator("#boostTabBtnAndroid").click();
    await expect(page.locator("#boostTabAndroid")).toBeVisible();
    await expect(page.locator("#boostTabAndroid")).toContainText("Google Pixel");
    await expect(page.locator("#boostTabAndroid")).toContainText("Samsung Galaxy");

    // Checklist persists across reload and resets cleanly
    await page.locator('input[data-save="bm_pin"]').check();
    await page.locator('input[data-save="bm_puk"]').check();
    await expect(page.locator("#progressText")).toHaveText("2 of 5 complete");
    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("2 of 5 complete");
    await page.locator("#resetBtn").click();
    await expect(page.locator("#progressText")).toHaveText("0 of 5 complete");

    // Rollback & PUK drawer expands cleanly
    await page.locator("#rollbackDrawer summary").click();
    await expect(page.locator("#rollbackDrawer")).toContainText("8-digit PUK");
    await expect(page.locator("#rollbackDrawer")).toContainText("Do NOT cancel your Boost line manually");

    // Zero horizontal overflow in EN
    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "boost_mobile_number_lock_guide.html should not overflow horizontally in EN").toBeLessThanOrEqual(1);

    // Switch to Spanish -> translates heading, submenu, and rollback drawer cleanly with zero overflow
    await selectLang(page, "es");
    await expect(page.getByRole("heading", { name: /Boost Mobile: Bloquea tu Número Celular y PIN de SIM/i })).toBeVisible();
    await openNavGroup(page, "guides");
    await expect(page.locator('.nav-step-childlink[data-subnav="boost-mobile"]')).toContainText("Guía de Boost Mobile");

    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "boost_mobile_number_lock_guide.html should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });

  test("Compact 3-language picker switches full site to German (Deutsch) for Panama expats, supports DE search, guided mode, and lossless ES/DE/EN switching", async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    page.on("console", msg => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", err => pageErrors.push(err.message));
    page.on("requestfailed", req => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

    await page.addInitScript(() => {
      try { localStorage.setItem("cyber_welcome_seen_v1", "1"); } catch (e) {}
    });

    await page.goto("/overview.html");

    // Open compact language picker -> choose Deutsch
    const langBtn = page.locator("#langToggleBtn");
    await expect(langBtn).toBeVisible();
    await langBtn.click();
    const menu = page.locator("#langMenu");
    await expect(menu).toBeVisible();
    await expect(menu.locator(".lang-option")).toHaveCount(3);
    await menu.locator('.lang-option[data-lang="de"]').click();
    await expect(menu).toBeHidden();

    // Verify German UI across Overview, level bar, and 3-question quiz
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await expect(langBtn).toContainText("Deutsch");
    await expect(page.locator('.level-btn[data-level="basic"]')).toHaveText("Basis");
    await expect(page.locator('.level-btn[data-level="intermediate"]')).toHaveText("Fortgeschritten");
    await expect(page.locator('.level-btn[data-level="advanced"]')).toHaveText("Experte");
    await expect(page.getByRole("heading", { name: /Persönlicher Cybersicherheitsplan/i })).toBeVisible();
    await expect(page.locator("#quizQuestion")).toContainText("Können Sie den Router Ihres Internetanbieters austauschen?");

    // German Spotlight Search works with German keywords ("Kreditsperre")
    await page.keyboard.press("/");
    const searchModal = page.locator("#searchModal");
    await expect(searchModal).toBeVisible();
    await expect(searchModal).toContainText("Schnellthemen");
    await page.locator("#siteSearchInput").fill("Kreditsperre");
    await expect(searchModal.locator(".search-result-item").first()).toContainText("Kreditsperre (USA)");
    await page.keyboard.press("Escape");
    await expect(searchModal).toBeHidden();

    // Persists across Configuring ISP Router -> Tigo / +Móvil / Starlink walkthrough translates to German
    await page.goto("/configure-isp.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await expect(page.getByRole("heading", { name: /Anbieter-Router absichern/i })).toBeVisible();
    await expect(page.locator("#ispVisualGuide")).toContainText("Bildanleitungen für Router: Tigo, +Móvil & Starlink");
    await page.locator('input[data-save="b_step1"]').check();
    await expect(page.locator("#progressText")).toHaveText("1 von 4 Schritten erledigt");

    // Lossless switching DE -> ES -> EN preserves checked checkbox & restores clean DOM
    await selectLang(page, "es");
    await expect(page.locator("html")).toHaveAttribute("lang", "es-PA");
    await expect(page.getByRole("heading", { name: /Configurar Router del Proveedor/i })).toBeVisible();
    await expect(page.locator('input[data-save="b_step1"]')).toBeChecked();

    await selectLang(page, "de");
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await expect(page.getByRole("heading", { name: /Anbieter-Router absichern/i })).toBeVisible();
    await expect(page.locator('input[data-save="b_step1"]')).toBeChecked();

    // Guided walkthrough translates cleanly into German with zero horizontal overflow
    await page.goto("/guided-walkthrough.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await expect(page.locator(".guided-card-title")).toContainText("Lernen Sie Ihren Router kennen");
    await expect(page.locator(".guided-svg")).toContainText("Ihr Router (Ihre Haustür)");

    // Sweep remaining pages in German for zero horizontal overflow & zero errors
    const dePages = [
      "/index.html",
      "/buying-router.html",
      "/configure-router.html",
      "/passwords.html",
      "/identity-defense.html",
      "/boost_mobile_number_lock_guide.html",
      "/yubikey-walkthrough.html",
      "/scans.html",
      "/preparedness.html",
      "/hacked.html",
      "/you-can-do-this.html",
      "/disclaimer.html"
    ];
    for (const url of dePages) {
      await page.goto(url);
      await expect(page.locator("html")).toHaveAttribute("lang", "de");
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${url} in German should not overflow horizontally`).toBeLessThanOrEqual(1);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });

  test("Guided Walkthrough Part 2 interactively compares Bitwarden, 1Password & Proton Pass on hover and click in EN, ES & DE", async ({ page }) => {
    await page.goto("/guided-walkthrough.html");

    // Jump straight to Part 2 of 4 • Your Passwords (step index 5)
    await page.locator('.guided-dot[data-goto-step="5"]').click();
    await expect(page.locator(".guided-phase-pill")).toContainText("Part 2 of 4");

    const drawer = page.locator("#guidedPmDrawer");
    const compare = page.locator("#guidedPmCompare");
    const detail = page.locator("#guidedPmDetail");
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText("Compare Bitwarden, 1Password & Proton Pass");
    // Starts collapsed to fit cleanly on one screen without scrolling overwhelm
    await expect(compare).toBeHidden();

    // Expand drawer -> defaults to Bitwarden with Strengths & Keep in Mind columns
    await drawer.locator("summary").click();
    await expect(compare).toBeVisible();
    await expect(detail).toHaveAttribute("data-active-pm", "bitwarden");
    await expect(detail).toContainText("Strengths (What People Love)");
    await expect(detail).toContainText("Keep in Mind (Trade-offs)");
    await expect(detail).toContainText("100% open-source");

    // Mouseover on 1Password tab previews 1Password's Secret Key & Trade-offs
    await page.locator('.guided-pm-tab[data-pm-tab="1password"]').hover();
    await expect(detail).toHaveAttribute("data-active-pm", "1password");
    await expect(detail).toContainText("128-bit Secret Key");
    await expect(detail).toContainText("Paid subscription only");

    // Collapse drawer, then click Proton Pass inline button -> auto-opens drawer to Proton Pass & persists
    await drawer.locator("summary").click();
    await expect(compare).toBeHidden();
    await page.locator('.guided-pm-inline[data-pm-pick="protonpass"]').click();
    await expect(compare).toBeVisible();
    await expect(detail).toHaveAttribute("data-active-pm", "protonpass");
    await expect(detail).toContainText("Swiss privacy laws");
    await expect(detail).toContainText("hide-my-email aliases");

    await page.reload();
    await expect(page.locator("#guidedPmCompare")).toBeHidden();
    await page.locator("#guidedPmDrawer summary").click();
    await expect(page.locator("#guidedPmDetail")).toHaveAttribute("data-active-pm", "protonpass");

    // Zero horizontal overflow in EN
    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "Part 2 PM compare should not overflow horizontally in EN").toBeLessThanOrEqual(1);

    // Switch to Spanish -> translates drawer & comparison panel cleanly with zero overflow
    await selectLang(page, "es");
    await expect(page.locator("#guidedPmDrawer")).toContainText("Comparar Bitwarden, 1Password y Proton Pass");
    await page.locator("#guidedPmDrawer summary").click();
    await expect(page.locator("#guidedPmDetail")).toContainText("Fortalezas (Lo Mejor)");
    await expect(page.locator("#guidedPmDetail")).toContainText("A Tener en Cuenta");
    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "Part 2 PM compare should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    // Switch to German -> translates drawer & comparison panel cleanly with zero overflow
    await selectLang(page, "de");
    await expect(page.locator("#guidedPmDrawer")).toContainText("Bitwarden, 1Password & Proton Pass vergleichen");
    await page.locator("#guidedPmDrawer summary").click();
    await expect(page.locator("#guidedPmDetail")).toContainText("Stärken (Was überzeugt)");
    await expect(page.locator("#guidedPmDetail")).toContainText("Gut zu wissen (Abwägungen)");
    const overflowDe = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowDe, "Part 2 PM compare should not overflow horizontally in DE").toBeLessThanOrEqual(1);
  });

  test("YubiKey Setup Walkthrough opens from Move Off SMS submenu and steps cleanly through Google, Yahoo, Microsoft & Two-Window Test in EN, ES & DE", async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    page.on("console", msg => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", err => pageErrors.push(err.message));
    page.on("requestfailed", req => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

    await page.goto("/identity-defense.html#step-3");
    await openNavGroup(page, "guides");

    // Submenu under Move Off SMS Text Codes -> YubiKey Setup Walkthrough
    const step3Submenu = page.locator('.nav-sub-wrap[data-sub-parent="identity-defense-step-3"]');
    await expect(step3Submenu).toBeVisible();
    const ykNavLink = step3Submenu.locator('.nav-step-childlink[data-subnav="yubikey-guide"]');
    await expect(ykNavLink).toBeVisible();
    await expect(ykNavLink).toContainText("YubiKey Setup Walkthrough");

    await ykNavLink.click();
    await expect(page).toHaveURL(/yubikey-walkthrough\.html$/);
    await expect(page.getByRole("heading", { name: /Set Up Your YubiKeys/i })).toBeVisible();

    // Active states in left sidebar
    await openNavGroup(page, "guides");
    await expect(page.locator('.nav-link[data-nav="identity-defense"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator('.nav-step-childlink[data-subnav="yubikey-guide"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator('.nav-step-childlink[data-subnav="yubikey-guide"]')).toHaveAttribute("aria-current", "page");
    if (await page.locator("#sidebarCloseBtn").isVisible()) {
      await page.locator("#sidebarCloseBtn").click();
    }

    // Slide 1: Prep drawer starts collapsed, expands cleanly
    await expect(page.locator(".guided-card-title")).toContainText("Meet your YubiKeys");
    await expect(page.locator("#ykStepsDrawer .yk-steps-list")).toBeHidden();
    await page.locator("#ykStepsDrawer summary").click();
    await expect(page.locator("#ykStepsDrawer .yk-steps-list")).toBeVisible();

    // Slide 2: Google
    await page.locator("#ykNextBtn").click();
    await expect(page.locator(".guided-card-title")).toContainText("Google");
    await expect(page.locator("#ykStepsDrawer .yk-steps-list")).toBeHidden();
    await page.locator("#ykStepsDrawer summary").click();
    await expect(page.locator("#ykStepsDrawer")).toContainText("Passkeys and security keys");
    await expect(page.locator("#ykStepsDrawer")).toContainText("Use another device");

    // Slide 3: Yahoo
    await page.locator("#ykNextBtn").click();
    await expect(page.locator(".guided-card-title")).toContainText("Yahoo");
    await page.locator("#ykStepsDrawer summary").click();
    await expect(page.locator("#ykStepsDrawer")).toContainText("Yahoo Account Key");
    await expect(page.locator("#ykStepsDrawer")).toContainText("Generate app password");

    // Slide 4: Microsoft
    await page.locator("#ykNextBtn").click();
    await expect(page.locator(".guided-card-title")).toContainText("Microsoft");
    await page.locator("#ykStepsDrawer summary").click();
    await expect(page.locator("#ykStepsDrawer")).toContainText("account.live.com/proofs/manage");
    await expect(page.locator("#ykStepsDrawer")).toContainText("25-character Microsoft Recovery Code");

    // Slide 5: Two-Window verification checklist persists across reload
    await page.locator("#ykNextBtn").click();
    await expect(page.locator("#ykVerifyGrid")).toBeVisible();
    await page.locator('input[data-yk-check="google_k1"]').check();
    await page.locator('input[data-yk-check="google_k2"]').check();
    await page.reload();
    await expect(page.locator('input[data-yk-check="google_k1"]')).toBeChecked();
    await expect(page.locator('input[data-yk-check="google_k2"]')).toBeChecked();

    // Slide 6: Finish summary reflects verified count
    await page.locator("#ykNextBtn").click();
    await expect(page.locator(".guided-final-summary")).toContainText("1 of 3");

    // Translate cleanly to ES & DE with zero horizontal overflow
    await selectLang(page, "es");
    await expect(page.getByRole("heading", { name: /Configura tus YubiKeys/i })).toBeVisible();
    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "yubikey-walkthrough should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    await selectLang(page, "de");
    await expect(page.getByRole("heading", { name: /Richten Sie Ihre YubiKeys ein/i })).toBeVisible();
    const overflowDe = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowDe, "yubikey-walkthrough should not overflow horizontally in DE").toBeLessThanOrEqual(1);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });

  test("Basic Step 9 invites users to the 8-screen Intermediate walkthrough with interactive DNS picker, checkup drawer, EN/ES/DE, and track switching", async ({ page }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem("cyber_welcome_seen_v1", "1"); } catch (e) {}
    });
    await page.goto("/guided-walkthrough.html");

    // Jump straight to Basic Step 9 of 9 (Celebration)
    await page.locator('.guided-dot[data-goto-step="8"]').click();
    await expect(page.locator(".guided-step-count")).toContainText("Step 9 of 9");

    // Collapsible prompt replaces old completed count and starts collapsed until clicked
    const interDrawer = page.locator("#guidedIntermediateDrawer");
    const invite = page.locator("#guidedIntermediateInvite");
    await expect(interDrawer).toBeVisible();
    await expect(interDrawer).toContainText("Feel ready to perform some additional security steps?");
    await expect(invite).toBeHidden();

    // Clicking the prompt drops down the Optional Next Level • Intermediate Walkthrough box
    await interDrawer.locator("summary").click();
    await expect(invite).toBeVisible();
    await expect(invite).toContainText("Optional Next Level • Intermediate Walkthrough");

    // Verify CTA hover keeps its blue-indigo gradient (never turns white)
    const startBtn = page.locator("#guidedStartIntermediateBtn");
    await expect(startBtn).toContainText("Start Intermediate Walkthrough");
    await startBtn.hover();
    const hoverBg = await startBtn.evaluate(el => getComputedStyle(el).backgroundImage);
    expect(hoverBg, "Intermediate CTA hover state must preserve gradient").toContain("linear-gradient");

    // Enter Intermediate Walkthrough -> Step 1 of 8 (Guest / Smart-Home Wi-Fi)
    await startBtn.click();
    await expect(page.locator("#guidedTrackBar")).toBeVisible();
    await expect(page.locator(".guided-step-count")).toContainText("Step 1 of 8");
    await expect(page.locator(".guided-card-title")).toContainText("guests & smart gadgets");
    await expect(page.locator(".guided-svg")).toContainText("Main Home Wi-Fi");

    // Step 2 of 8: Interactive Safe DNS picker updates SVG live & persists across reload
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-step-count")).toContainText("Step 2 of 8");
    await expect(page.locator(".guided-svg")).toContainText("9.9.9.9");
    await page.locator('.guided-ip-chip[data-dns-val="cf-sec"]').click();
    await expect(page.locator(".guided-svg")).toContainText("1.1.1.2");

    // Collapsible Browser Secure DNS + "Your connection is not private" warning drawer
    const browserDnsDrawer = page.locator("#guidedInterBrowserDnsDrawer");
    await expect(browserDnsDrawer).toBeVisible();
    await expect(browserDnsDrawer).toContainText("DNS-over-HTTPS");
    await expect(page.locator("#guidedInterBrowserDnsCards")).toBeHidden();
    await browserDnsDrawer.locator("summary").click();
    await expect(page.locator("#guidedInterBrowserDnsCards")).toBeVisible();
    await expect(page.locator("#guidedInterBrowserDnsCards")).toContainText("Use secure DNS");
    await expect(page.locator("#guidedInterBrowserDnsCards")).toContainText("Your connection is not private");

    await page.reload();
    await expect(page.locator(".guided-step-count")).toContainText("Step 2 of 8");
    await expect(page.locator(".guided-svg")).toContainText("1.1.1.2");

    // Advance through Steps 3, 4, 5 -> Step 6 (Home Checkup collapsible drawer)
    for (let i = 0; i < 4; i++) {
      await page.locator("#guidedNextBtn").click();
    }
    await expect(page.locator(".guided-step-count")).toContainText("Step 6 of 8");
    const checkupDrawer = page.locator("#guidedInterCheckupDrawer");
    await expect(checkupDrawer).toBeVisible();
    await expect(page.locator("#guidedInterCheckupCards")).toBeHidden();
    await checkupDrawer.locator("summary").click();
    await expect(page.locator("#guidedInterCheckupCards")).toBeVisible();
    await expect(page.locator("#guidedInterCheckupCards")).toContainText("Have I Been Pwned");
    await expect(page.locator("#guidedInterCheckupCards")).toContainText("GRC ShieldsUP!");

    // Step 7 (Outage Buffer) -> Step 8 (Intermediate Celebration)
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-step-count")).toContainText("Step 7 of 8");
    await expect(page.locator(".guided-card-title")).toContainText("offline buffer");
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-step-count")).toContainText("Step 8 of 8");
    await expect(page.locator(".guided-card-title")).toContainText("Outstanding work");
    await expect(page.locator(".guided-final-summary")).not.toContainText("of 7 intermediate steps");
    await expect(page.locator("#guidedAdvancedDrawer")).toContainText("Feel ready to perform some advanced security steps?");
    await expect(page.locator("#guidedAdvancedInvite")).toBeHidden();

    // Verify zero horizontal overflow in EN, ES, and DE
    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "Intermediate walkthrough should not overflow horizontally in EN").toBeLessThanOrEqual(1);

    await selectLang(page, "es");
    await expect(page.locator(".guided-card-title")).toContainText("Excelente trabajo");
    await page.locator("#guidedReturnBasicBtn").click();
    await expect(page.locator("#guidedIntermediateDrawer")).toContainText("¿Te sientes listo para realizar algunos pasos adicionales de seguridad?");
    await page.locator("#guidedIntermediateDrawer summary").click();
    await expect(page.locator("#guidedStartIntermediateBtn")).toContainText("Continuar Recorrido Intermedio");
    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "Basic Step 9 invite should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    await selectLang(page, "de");
    await expect(page.locator("#guidedIntermediateDrawer")).toContainText("Fühlen Sie sich bereit für ein paar zusätzliche Sicherheits-Schritte?");
    await page.locator("#guidedIntermediateDrawer summary").click();
    await page.locator("#guidedStartIntermediateBtn").click();
    await expect(page.locator(".guided-step-count")).toContainText("Schritt 1 von 8");
    await expect(page.locator(".guided-svg")).toContainText("Haupt-WLAN");
    const overflowDe = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowDe, "Intermediate walkthrough should not overflow horizontally in DE").toBeLessThanOrEqual(1);
  });

  test("Intermediate Step 8 invites users to the 6-screen Advanced walkthrough (Firewalla, MAC, YubiKey, KeePassXC, OPSEC) in EN, ES & DE", async ({ page }) => {
    await page.addInitScript(() => {
      try {
        localStorage.setItem("cyber_welcome_seen_v1", "1");
        if (!localStorage.getItem("cyber_guided_walkthrough_v1")) {
          localStorage.setItem("cyber_guided_walkthrough_v1", JSON.stringify({
            track: "intermediate",
            interStep: 7,
            interDone: {}
          }));
        }
      } catch (e) {}
    });
    await page.goto("/guided-walkthrough.html");

    await expect(page.locator(".guided-step-count")).toContainText("Step 8 of 8");
    const advDrawer = page.locator("#guidedAdvancedDrawer");
    const advInvite = page.locator("#guidedAdvancedInvite");
    await expect(advDrawer).toBeVisible();
    await expect(advDrawer).toContainText("Feel ready to perform some advanced security steps?");
    await expect(advInvite).toBeHidden();

    // Expand drawer -> verify Optional Next Level • Advanced Walkthrough box & CTA hover gradient
    await advDrawer.locator("summary").click();
    await expect(advInvite).toBeVisible();
    await expect(advInvite).toContainText("Optional Next Level • Advanced Walkthrough");
    const startAdvBtn = page.locator("#guidedStartAdvancedBtn");
    await expect(startAdvBtn).toContainText("Start Advanced Walkthrough");
    await startAdvBtn.hover();
    const hoverBg = await startAdvBtn.evaluate(el => getComputedStyle(el).backgroundImage);
    expect(hoverBg, "Advanced CTA hover state must preserve gradient").toContain("linear-gradient");

    // Enter Advanced Walkthrough -> Step 1 of 6 (Firewalla)
    await startAdvBtn.click();
    await expect(page.locator("#guidedTrackBar")).toBeVisible();
    await expect(page.locator("#guidedTrackBar")).toContainText("Advanced Track");
    await expect(page.locator(".guided-step-count")).toContainText("Step 1 of 6");
    await expect(page.locator(".guided-card-title")).toContainText("Firewalla");

    // Step 2 (MAC Allow-List) -> Step 3 (YubiKey) -> Step 4 (KeePassXC + collapsible drawer)
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-card-title")).toContainText("MAC Allow-List");
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-card-title")).toContainText("YubiKey");
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-step-count")).toContainText("Step 4 of 6");
    await expect(page.locator(".guided-card-title")).toContainText("KeePassXC");
    const kpDrawer = page.locator("#guidedAdvKeepassDrawer");
    await expect(kpDrawer).toBeVisible();
    await expect(page.locator("#guidedAdvKeepassCards")).toBeHidden();
    await kpDrawer.locator("summary").click();
    await expect(page.locator("#guidedAdvKeepassCards")).toBeVisible();
    await expect(page.locator("#guidedAdvKeepassCards")).toContainText("KeePassium");

    // Reload remembers Step 4 of 6 on Advanced track
    await page.reload();
    await expect(page.locator(".guided-step-count")).toContainText("Step 4 of 6");
    await expect(page.locator(".guided-card-title")).toContainText("KeePassXC");

    // Step 5 (Label OPSEC) -> Step 6 (Advanced Finish)
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-card-title")).toContainText("OPSEC");
    await page.locator("#guidedNextBtn").click();
    await expect(page.locator(".guided-step-count")).toContainText("Step 6 of 6");
    await expect(page.locator(".guided-card-title")).toContainText("Bravo");

    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "Advanced walkthrough should not overflow horizontally in EN").toBeLessThanOrEqual(1);

    // Switch to Spanish & return to Intermediate Step 8 -> verify ES dropdown & Continue CTA
    await selectLang(page, "es");
    await expect(page.locator(".guided-card-title")).toContainText("Bravo");
    await page.locator("#guidedReturnInterBtn").click();
    await expect(page.locator("#guidedAdvancedDrawer")).toContainText("¿Te sientes listo para realizar algunos pasos avanzados de seguridad?");
    await page.locator("#guidedAdvancedDrawer summary").click();
    await expect(page.locator("#guidedStartAdvancedBtn")).toContainText("Continuar Recorrido Avanzado");
    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "Intermediate Step 8 Advanced prompt should not overflow in ES").toBeLessThanOrEqual(1);

    // Switch to German -> launch Advanced & check zero overflow
    await selectLang(page, "de");
    await expect(page.locator("#guidedAdvancedDrawer")).toContainText("Fühlen Sie sich bereit für ein paar fortgeschrittene Experten-Schritte?");
    await page.locator("#guidedAdvancedDrawer summary").click();
    await page.locator("#guidedStartAdvancedBtn").click();
    await expect(page.locator(".guided-step-count")).toContainText("Schritt 1 von 6");
    await expect(page.locator(".guided-card-title")).toContainText("Firewalla");
    const overflowDe = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowDe, "Advanced walkthrough should not overflow horizontally in DE").toBeLessThanOrEqual(1);
  });

  test("Bank Insurance vs. Fraud Protection has top-level sidebar link, friendly SVGs, Spotlight entry, and trilingual coverage (EN/ES/DE)", async ({ page }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem("cyber_welcome_seen_v1", "1"); } catch (e) {}
    });
    await page.goto("/overview.html");

    // Protection Guides section contains Bank Insurance & Fraud link
    await openNavGroup(page, "guides");
    const bankNav = page.locator('.sidebar-bank-link.nav-link[data-nav="bank-protection"]');
    await expect(bankNav).toBeVisible();
    await expect(bankNav).toContainText("Bank Insurance & Fraud");
    await bankNav.click();

    await expect(page).toHaveURL(/bank-protection\.html$/);
    await expect(page.getByRole("heading", { level: 1, name: /Bank Insurance vs\. Fraud Protection/i })).toBeVisible();
    await openNavGroup(page, "guides");
    await expect(page.locator('.sidebar-bank-link[data-nav="bank-protection"]')).toHaveClass(/\bactive\b/);
    if (await page.locator("#sidebarCloseBtn").isVisible()) {
      await page.locator("#sidebarCloseBtn").click();
    }

    // Both custom friendly SVG graphics render cleanly
    const svgs = page.locator(".bp-svg");
    await expect(svgs).toHaveCount(2);
    await expect(svgs.nth(0)).toContainText("UMBRELLA #1: DEPOSIT INSURANCE");
    await expect(svgs.nth(0)).toContainText("UMBRELLA #2: FRAUD RULES");
    await expect(svgs.nth(1)).toContainText("TRAP 1 • CANADA");
    await expect(svgs.nth(1)).toContainText("TRAP 2 • U.S. CLOCK");

    // Both comparison cards start collapsed as drawers to save real estate and expand on click
    const failsDrawer = page.locator("#bpBankFailsDrawer");
    const drainedDrawer = page.locator("#bpAccountDrainedDrawer");
    await expect(failsDrawer.locator(".bp-compare-body")).toBeHidden();
    await expect(drainedDrawer.locator(".bp-compare-body")).toBeHidden();
    await drainedDrawer.locator("summary").click();
    await expect(drainedDrawer.locator(".bp-compare-body")).toBeVisible();
    await expect(drainedDrawer.locator(".bp-compare-body")).toContainText("your bank reimburses you instead");
    await drainedDrawer.locator("summary").click();
    await expect(drainedDrawer.locator(".bp-compare-body")).toBeHidden();

    // Country-by-country dropdown defaults to United States in large print (>= 15.5px)
    const countryBtn = page.locator("#bpCountryToggleBtn");
    const countryMenu = page.locator("#bpCountryMenu");
    await expect(countryBtn).toContainText("United States");
    await expect(page.locator('[data-country-panel="us"]')).toBeVisible();
    await expect(page.locator('[data-country-panel="us"]')).toContainText("12 CFR § 1005.6");
    await expect(page.locator('[data-country-panel="ca"]')).toHaveCount(0);

    const ruleFontSize = await page.locator(".bp-rule-body").first().evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    expect(ruleFontSize, "Country rule text should be large & easy to read (>= 15.5px)").toBeGreaterThanOrEqual(15.5);

    // Switch to Canada via dropdown -> shows CDIC & Online Security Guarantees
    await countryBtn.click();
    await expect(countryMenu).toBeVisible();
    await countryMenu.locator('.bp-country-option[data-country="ca"]').click();
    await expect(countryBtn).toContainText("Canada");
    await expect(page.locator('[data-country-panel="ca"]')).toBeVisible();
    await expect(page.locator('[data-country-panel="ca"]')).toContainText("Online Security Guarantee");
    await expect(page.locator('[data-country-panel="us"]')).toHaveCount(0);

    // Switch to Panama -> shows no government deposit insurance note
    await countryBtn.click();
    await countryMenu.locator('.bp-country-option[data-country="pa"]').click();
    await expect(countryBtn).toContainText("Panama");
    await expect(page.locator('[data-country-panel="pa"]')).toBeVisible();
    await expect(page.locator('[data-country-panel="pa"]')).toContainText("Panama");

    // Switch to All 3 Countries -> shows all 3 stacked panels and persists across reload
    await countryBtn.click();
    await countryMenu.locator('.bp-country-option[data-country="all"]').click();
    await expect(page.locator(".bp-country-panel")).toHaveCount(3);
    await page.reload();
    await expect(page.locator(".bp-country-panel")).toHaveCount(3);
    await expect(page.locator(".bp-action-card")).toHaveCount(4);

    // Zero horizontal overflow in EN
    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "bank-protection.html should not overflow horizontally in EN").toBeLessThanOrEqual(1);

    // Spanish check
    await selectLang(page, "es");
    await expect(page.getByRole("heading", { level: 1, name: /Seguro Bancario vs\. Protección contra Fraude/i })).toBeVisible();
    await expect(svgs.nth(0)).toContainText("PARAGUAS #1: SEGURO DE DEPÓSITOS");
    await expect(svgs.nth(1)).toContainText("TRAMPA 1 • CANADÁ");
    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "bank-protection.html should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    // German check
    await selectLang(page, "de");
    await expect(page.getByRole("heading", { level: 1, name: /Bankversicherung vs\. Betrugsschutz/i })).toBeVisible();
    await expect(svgs.nth(0)).toContainText("SCHIRM #1: EINLAGENSICHERUNG");
    await expect(svgs.nth(1)).toContainText("FALLE 1 • KANADA");
    const overflowDe = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowDe, "bank-protection.html should not overflow horizontally in DE").toBeLessThanOrEqual(1);

    // Spotlight Search finds bank-protection.html
    await selectLang(page, "en");
    const viewportWidth = page.viewportSize()?.width || 1280;
    const searchTrigger = viewportWidth > 860
      ? page.locator("#sidebarSearchBtn")
      : page.locator("#mobileSearchBtn");
    await searchTrigger.click();
    await page.locator("#siteSearchInput").fill("FDIC");
    const firstResult = page.locator('#searchModal a.search-result-item[href="bank-protection.html"]').first();
    await expect(firstResult).toBeVisible();
    await expect(firstResult).toContainText("Bank Insurance vs. Fraud Protection");
  });

  test("DNS Hijacking 1-page visual infographic loads from ISP Risks, Configuring ISP, Resources sidebar, and Spotlight Search in EN, ES & DE with zero overflow", async ({ page }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem("cyber_welcome_seen_v1", "1"); } catch (e) {}
    });
    // Banner link on index.html opens dns-hijacking.html
    await page.goto("/index.html");
    const bannerLink = page.locator('#dnsInfographicBanner a[href="dns-hijacking.html"]');
    await expect(bannerLink).toBeVisible();
    await bannerLink.click();
    await expect(page).toHaveURL(/dns-hijacking\.html$/);
    await expect(page.getByRole("heading", { level: 1, name: /Doesn’t Actually Exist|Doesn't Actually Exist/i })).toBeVisible();

    // Both SVG diagrams render cleanly with key lookup / hijacking details
    const svgs = page.locator("#dnsInfographicCard svg.dns-svg");
    await expect(svgs).toHaveCount(2);
    await expect(svgs.nth(0)).toContainText("amazon.com");
    await expect(svgs.nth(0)).toContainText("54.239.28.85");
    await expect(svgs.nth(1)).toContainText("198.51.100.66");
    await expect(page.locator("#dnsPersistNote")).toContainText("Not automatically");
    await expect(page.locator("#dnsMitigateGrid .dns-card")).toHaveCount(4);
    await expect(page.locator("#dnsMitigateGrid .dns-card").nth(0)).toContainText("only protects that browser");

    // Rollback drawer opens cleanly
    const drawer = page.locator("#rollbackDrawer");
    await drawer.locator("summary").click();
    await expect(drawer).toHaveAttribute("open", "");
    await expect(drawer.locator(".rollback-list li")).toHaveCount(3);

    // Zero horizontal overflow in EN
    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "dns-hijacking.html should not overflow horizontally in EN").toBeLessThanOrEqual(1);

    // Spanish check
    await selectLang(page, "es");
    await expect(page.getByRole("heading", { level: 1, name: /No Existe Realmente/i })).toBeVisible();
    await expect(svgs.nth(0)).toContainText("TRADUCTOR DNS");
    await expect(svgs.nth(1)).toContainText("TRADUCTOR DEL ATACANTE");
    await expect(page.locator("#dnsPersistNote")).toContainText("reinicio de fábrica");
    await expect(page.locator("#dnsMitigateGrid .dns-card").nth(0)).toContainText("solo protege ese navegador");
    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "dns-hijacking.html should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    // German check
    await selectLang(page, "de");
    await expect(page.getByRole("heading", { level: 1, name: /eigentlich gar nicht existiert/i })).toBeVisible();
    await expect(svgs.nth(0)).toContainText("DNS-ÜBERSETZER");
    await expect(svgs.nth(1)).toContainText("ANGREIFER-ÜBERSETZER");
    await expect(page.locator("#dnsPersistNote")).toContainText("Werksreset");
    await expect(page.locator("#dnsMitigateGrid .dns-card").nth(0)).toContainText("schützt nur diesen Browser");
    const overflowDe = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowDe, "dns-hijacking.html should not overflow horizontally in DE").toBeLessThanOrEqual(1);

    // Restore English, verify Resources sidebar link & Spotlight search + configure-isp.html link
    await selectLang(page, "en");
    await openNavGroup(page, "resources");
    await expect(page.locator('.nav-link[data-nav="dns-hijacking"]')).toContainText("DNS Hijacking");
    if (await page.locator("#sidebarCloseBtn").isVisible()) {
      await page.locator("#sidebarCloseBtn").click();
    }

    const viewportWidth = page.viewportSize()?.width || 1280;
    const searchTrigger = viewportWidth > 860
      ? page.locator("#sidebarSearchBtn")
      : page.locator("#mobileSearchBtn");
    await searchTrigger.click();
    await page.locator("#siteSearchInput").fill("amazon.com");
    const searchResult = page.locator('#searchModal a.search-result-item[href="dns-hijacking.html"]').first();
    await expect(searchResult).toBeVisible();

    await page.goto("/configure-isp.html");
    await expect(page.locator('#ispBrowserShieldBox a[href="dns-hijacking.html"]')).toBeVisible();
  });

  test("Firewall Behind ISP Box 1-page plain-English guide loads from ISP Risks, Configuring ISP, Resources sidebar, and Spotlight Search in EN, ES & DE with zero overflow", async ({ page }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem("cyber_welcome_seen_v1", "1"); } catch (e) {}
    });
    // Banner link on index.html opens firewall-behind-isp.html
    await page.goto("/index.html");
    const bannerLink = page.locator('#firewallInfographicBanner a[href="firewall-behind-isp.html"]');
    await expect(bannerLink).toBeVisible();
    await bannerLink.click();
    await expect(page).toHaveURL(/firewall-behind-isp\.html$/);
    await expect(page.getByRole("heading", { level: 1, name: /Firewall Behind My ISP Router/i })).toBeVisible();

    // Both SVG diagrams & 4 comparison cards render cleanly
    const svgs = page.locator("#fwInfographicCard svg.fw-svg");
    await expect(svgs).toHaveCount(2);
    await expect(svgs.nth(0)).toContainText("Pass-Through Wire");
    await expect(svgs.nth(1)).toContainText("Old ISP Wi-Fi");
    await expect(page.locator("#fwCalmNote")).toContainText("Double NAT");
    await expect(page.locator("#fwCompareGrid .fw-card")).toHaveCount(4);

    // Rollback drawer opens cleanly
    const drawer = page.locator("#rollbackDrawer");
    await drawer.locator("summary").click();
    await expect(drawer).toHaveAttribute("open", "");
    await expect(drawer.locator(".rollback-list li")).toHaveCount(3);

    // Zero horizontal overflow in EN
    const overflowEn = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEn, "firewall-behind-isp.html should not overflow horizontally in EN").toBeLessThanOrEqual(1);

    // Spanish check
    await selectLang(page, "es");
    await expect(page.getByRole("heading", { level: 1, name: /Mi Propio Firewall Detrás del Router del Proveedor/i })).toBeVisible();
    await expect(svgs.nth(0)).toContainText("Solo Paso de Señal");
    await expect(svgs.nth(1)).toContainText("TU PUERTA INTERIOR");
    await expect(page.locator("#fwCalmNote")).toContainText("Doble NAT");
    const overflowEs = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowEs, "firewall-behind-isp.html should not overflow horizontally in ES").toBeLessThanOrEqual(1);

    // German check
    await selectLang(page, "de");
    await expect(page.getByRole("heading", { level: 1, name: /eigene Firewall hinter den Anbieter-Router/i })).toBeVisible();
    await expect(svgs.nth(0)).toContainText("Reine Durchleitung");
    await expect(page.locator("#fwCalmNote")).toContainText("Doppel-NAT");
    const overflowDe = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflowDe, "firewall-behind-isp.html should not overflow horizontally in DE").toBeLessThanOrEqual(1);

    // Restore English, verify Resources sidebar link & Spotlight search + configure-isp.html link
    await selectLang(page, "en");
    await openNavGroup(page, "resources");
    await expect(page.locator('.nav-link[data-nav="firewall-behind-isp"]')).toContainText("Firewall Behind ISP");
    if (await page.locator("#sidebarCloseBtn").isVisible()) {
      await page.locator("#sidebarCloseBtn").click();
    }

    const viewportWidth = page.viewportSize()?.width || 1280;
    const searchTrigger = viewportWidth > 860
      ? page.locator("#sidebarSearchBtn")
      : page.locator("#mobileSearchBtn");
    await searchTrigger.click();
    await page.locator("#siteSearchInput").fill("double nat");
    const searchResult = page.locator('#searchModal a.search-result-item[href="firewall-behind-isp.html"]').first();
    await expect(searchResult).toBeVisible();

    await page.goto("/configure-isp.html");
    const bridgeBtn = page.locator('#bridgeUpgradePrompt button[data-select-level="intermediate"]');
    if (await bridgeBtn.isVisible()) {
      await bridgeBtn.click();
    }
    await expect(page.locator('.passthrough-card a[href="firewall-behind-isp.html"]')).toBeVisible();
  });
});
