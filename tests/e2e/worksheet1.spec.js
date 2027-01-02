// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Secure Your Router — 4 Focused Mini-Pages", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem("cyber_welcome_seen_v1", "1"); } catch (e) {}
    });
  });

  test("ISP Router Risks (index.html) loads cleanly, shows threat scenario, and redirects legacy #keep-isp", async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    page.on("console", msg => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", err => pageErrors.push(err.message));
    page.on("requestfailed", req => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/ISP Router Risks/i);
    await expect(page.getByRole("heading", { name: /ISP Router Risks/i })).toBeVisible();
    await expect(page.locator("main.sheet")).toContainText("What if Tigo or Movil gets hacked?");

    // Path choice cards link to Buying Your Own Router and Configuring ISP Router
    await expect(page.locator('[data-choice="replace"]')).toHaveAttribute("href", "buying-router.html");
    await expect(page.locator('[data-choice="keep-isp"]')).toHaveAttribute("href", "configure-isp.html");

    // Legacy /#keep-isp redirects seamlessly to configure-isp.html
    await page.goto("/#keep-isp");
    await expect(page).toHaveURL(/configure-isp\.html$/);

    expect(consoleErrors, "Unexpected console errors").toEqual([]);
    expect(pageErrors, "Unexpected uncaught page errors").toEqual([]);
    expect(failedRequests, "Unexpected failed network requests").toEqual([]);
  });

  test("Buying Your Own Router enforces security guardrails, level filtering, tooltips, and saves pick across pages", async ({ page }) => {
    await page.goto("/buying-router.html");

    // On Basic (default), Ubiquiti UniFi is shown and Firewalla (Advanced) is hidden
    await expect(page.locator('.level-btn[data-level="basic"]')).toHaveClass(/\bactive\b/);
    await expect(page.locator(".pick-card", { hasText: "Ubiquiti UniFi" })).toBeVisible();
    await expect(page.locator(".pick-card", { hasText: "Firewalla" })).toBeHidden();

    // Switch to Advanced -> Firewalla appears
    await page.locator('.level-btn[data-level="advanced"]').click();
    await expect(page.locator(".pick-card", { hasText: "Firewalla" })).toBeVisible();

    const bodyText = await page.locator("main.sheet").innerText();
    expect(bodyText).toContain("Ubiquiti UniFi");
    expect(bodyText).toContain("Firewalla");
    for (const banned of ["TP-Link", "Eero", "ASUS", "GL.iNet", "Netgear", "Linksys"]) {
      expect(bodyText, `Removed brand "${banned}" should not appear`).not.toContain(banned);
    }

    // Tooltips open/close cleanly and use light high-contrast background
    const unifiTip = page.locator(".router-tip", { hasText: "Ubiquiti UniFi" });
    const firewallaTip = page.locator(".router-tip", { hasText: "Firewalla" });

    await unifiTip.click();
    await expect(unifiTip).toHaveClass(/\bopen\b/);
    await expect(unifiTip.locator(".tooltip-card")).toContainText("Best Overall Balance");

    await firewallaTip.click();
    await expect(firewallaTip).toHaveClass(/\bopen\b/);
    await expect(unifiTip).not.toHaveClass(/\bopen\b/);
    const bgColor = await firewallaTip.locator(".tooltip-card").evaluate(el =>
      window.getComputedStyle(el).backgroundColor
    );
    expect(bgColor).toBe("rgb(240, 247, 255)");
    await page.keyboard.press("Escape");

    // Check Step 1 and save chosen router -> persists into Configuring Your Router
    await expect(page.locator("#progressText")).toHaveText("0 of 1 step complete");
    await page.locator('input[data-save="step1"]').check();
    await expect(page.locator("#progressText")).toHaveText("1 of 1 step complete");
    await page.locator("#router").fill("UniFi Express 7");

    await page.getByRole("link", { name: /Next: Configuring Your Router/i }).click();
    await expect(page).toHaveURL(/configure-router\.html$/);
    await expect(page.locator("#router")).toHaveValue("UniFi Express 7");
  });

  test("Configuring Your Router tracks progress, persists Level 2 lockdown drawer, and syncs completion badge", async ({ page }) => {
    // Mark Step 1 done on Buying page first
    await page.goto("/buying-router.html");
    await page.locator('input[data-save="step1"]').check();

    await page.goto("/configure-router.html");
    await expect(page.locator("#progressText")).toHaveText("0 of 3 steps complete");

    // Stepper circles show 1, 2, 3 on Configuring Your Router and display one step at a time
    const circles = page.locator(".stepper-circle");
    await expect(circles).toHaveCount(3);
    expect(await circles.allInnerTexts()).toEqual(["1", "2", "3"]);
    await expect(page.locator('input[data-save="step2"]')).toBeVisible();
    await expect(page.locator('input[data-save="step4"]')).toBeHidden();

    // Jump directly to circle 4 -> verifies monthly update reminder
    await circles.nth(2).click();
    await expect(page.locator("main.sheet")).toContainText("first of every month");

    // Level 2 Extra Router Lockdown drawer is hidden on Basic, shows 4 items on Intermediate, 5 on Advanced
    const drawer = page.locator("#lockdownDrawer");
    const bonusCount = page.locator("#bonusCount");
    await expect(drawer).toBeHidden();

    await page.locator('.level-btn[data-level="intermediate"]').click();
    await expect(drawer).toBeVisible();
    await expect(drawer).not.toHaveAttribute("open", "");
    await expect(bonusCount).toHaveText("0 of 4 bonus");

    await drawer.locator("summary").click();
    await expect(drawer).toHaveAttribute("open", "");
    await expect(page.locator('input[data-save="l2_mac"]')).toBeHidden();

    // Switch to Advanced -> MAC Address Whitelisting unlocks (5 total bonus items)
    await page.locator('.level-btn[data-level="advanced"]').click();
    await expect(bonusCount).toHaveText("0 of 5 bonus");
    await expect(page.locator('input[data-save="l2_mac"]')).toBeVisible();

    const drawerText = await drawer.innerText();
    expect(drawerText).toContain("Separate Guest & Smart-Home (IoT) Wi-Fi");
    expect(drawerText).toContain("Quad9");
    expect(drawerText).toContain("MAC Address Whitelisting");
    expect(drawerText).toContain("Private Wi-Fi Address");

    await page.locator('input[data-save="l2_guest"]').check();
    await page.locator('input[data-save="l2_mac"]').check();
    await expect(bonusCount).toHaveText("2 of 5 bonus");
    await expect(page.locator("#progressText")).toHaveText("0 of 3 steps complete");

    // Step through Steps 2, 3, 4 and verify each completed circle shades green (.completed)
    await circles.nth(0).click();
    await page.locator('input[data-save="step2"]').check();
    await expect(circles.nth(0)).toHaveClass(/\bcompleted\b/);

    await page.locator("#stepperNextBtn").click();
    await page.locator('input[data-save="step3"]').check();
    await expect(circles.nth(1)).toHaveClass(/\bcompleted\b/);

    await page.locator("#stepperNextBtn").click();
    await page.locator('input[data-save="step4"]').check();
    await expect(circles.nth(2)).toHaveClass(/\bcompleted\b/);

    for (const key of ["check1", "check2", "check3"]) {
      await page.locator(`input[data-save="${key}"]`).check();
    }
    await expect(page.locator("#progressText")).toHaveText("3 of 3 steps complete");

    // Reload -> drawer, bonus count, and progress persist
    await page.reload();
    await expect(drawer).toHaveAttribute("open", "");
    await expect(bonusCount).toHaveText("2 of 5 bonus");
    await expect(page.locator("#progressText")).toHaveText("3 of 3 steps complete");

    // Sidebar parent shows green completion badge (7/7 across Option A)
    const mobileBtn = page.locator("#mobileMenuBtn");
    if (await mobileBtn.isVisible()) await mobileBtn.click();
    const guidesGroup = page.locator('.nav-group[data-group-id="guides"]');
    if (await guidesGroup.evaluate(el => el.classList.contains("collapsed"))) {
      await guidesGroup.locator(".nav-group-toggle").click();
    }
    await expect(page.locator('.nav-link[data-nav="router"] .nav-done-badge')).toBeVisible();

    // Reset clears page checkboxes and bonus items
    if (await page.locator("#sidebarCloseBtn").isVisible()) {
      await page.locator("#sidebarCloseBtn").click();
    }
    await page.locator("#resetBtn").click();
    await expect(page.locator("#progressText")).toHaveText("0 of 3 steps complete");
    await expect(bonusCount).toHaveText("0 of 5 bonus");
  });

  test("Configuring ISP Router shows honesty note, 4 backup steps, strict Pass-Through checklist, and print styles", async ({ page }) => {
    await page.goto("/configure-isp.html");

    await expect(page.locator(".backup-note")).toContainText("does not remove your ISP's remote support backdoor");
    // Pass-Through Bridge Mode is hidden on Basic, unlocked on Intermediate+
    await expect(page.locator(".passthrough-card")).toBeHidden();
    await page.locator('.level-btn[data-level="intermediate"]').click();
    await expect(page.locator(".passthrough-card")).toBeVisible();
    await expect(page.locator(".passthrough-card")).toContainText("Strict Pass-Through (Bridge Mode)");
    await expect(page.locator(".passthrough-list li")).toHaveCount(6);
    await expect(page.locator("#progressText")).toHaveText("0 of 4 steps complete");

    await page.locator('input[data-save="b_step1"]').check();
    await page.locator("#isp").fill("Tigo");
    await expect(page.locator("#progressText")).toHaveText("1 of 4 steps complete");

    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("1 of 4 steps complete");
    await expect(page.locator("#isp")).toHaveValue("Tigo");

    // Print hides navigation chrome, progress bar, and stepper bar while making ALL steps visible
    await page.emulateMedia({ media: "print" });
    await expect(page.locator(".site-nav-wrap")).toBeHidden();
    await expect(page.locator(".actions")).toBeHidden();
    await expect(page.locator(".progress-wrap")).toBeHidden();
    await expect(page.locator(".stepper-bar")).toBeHidden();
    await expect(page.locator('input[data-save="b_step1"]')).toBeVisible();
    await expect(page.locator('input[data-save="b_step4"]')).toBeVisible();
  });

  test("Tigo & +Movil visual router walkthroughs switch providers, models, screens, languages, and respect Basic/Intermediate levels", async ({ page }) => {
    await page.goto("/configure-isp.html");

    const guide = page.locator("#ispVisualGuide");
    await expect(guide).toBeVisible();

    // Default: Tigo -> Arris TG2482A / TG3442 with 192.168.0.1 and 5 Tigo models
    await expect(guide.locator(".isp-provider-btn[data-provider='tigo']")).toHaveClass(/\bactive\b/);
    await expect(guide.locator(".isp-model-pill")).toHaveCount(5);
    await expect(guide.locator(".mock-url-bar")).toContainText("http://192.168.0.1");
    await expect(guide.locator(".mock-model-tag")).toContainText("Arris TG2482A / TG3442");

    // On Basic, Bridge Mode tab is shown as an Intermediate auto-upgrade cue
    const bridgeTab = guide.locator('.isp-screen-tab[data-screen="bridge"]');
    await expect(bridgeTab).toBeVisible();
    await expect(bridgeTab).toContainText("Intermediate");

    // Screen 2 (Wi-Fi & WPS Off) and Screen 3 (UPnP & Remote Off) render annotated controls & legend
    await guide.locator('.isp-screen-tab[data-screen="wifi"]').click();
    await expect(guide.locator(".mock-body")).toContainText("WPS");
    await expect(guide.locator(".mock-legend li")).toHaveCount(4);

    await guide.locator('.isp-screen-tab[data-screen="security"]').click();
    await expect(guide.locator(".mock-body")).toContainText("UPnP");
    await expect(guide.locator(".mock-body")).toContainText("Remote Management");

    // Switch provider to +Movil -> defaults to Huawei HG8245W5 / EG8145V5 on 192.168.100.1
    await guide.locator('.isp-provider-btn[data-provider="movil"]').click();
    await expect(guide.locator(".isp-model-pill")).toHaveCount(5);
    await expect(guide.locator(".mock-url-bar")).toContainText("http://192.168.100.1");
    await expect(guide.locator(".mock-model-tag")).toContainText("Huawei HG8245W5 / EG8145V5");

    // Select ZTE ZXHN F670L / F680 -> switches to 192.168.1.1
    await guide.locator('.isp-model-pill[data-model="movil-zte"]').click();
    await expect(guide.locator(".mock-url-bar")).toContainText("http://192.168.1.1");

    // Clicking Bridge Mode directly while on Basic auto-upgrades top bar to Intermediate!
    await expect(page.locator('.level-btn[data-level="basic"]')).toHaveClass(/\bactive\b/);
    await bridgeTab.click();
    await expect(page.locator('.level-btn[data-level="intermediate"]')).toHaveClass(/\bactive\b/);
    await expect(guide.locator(".mock-body")).toContainText("Bridge");

    // Support script toggles cleanly between Espanol and English
    await expect(guide.locator("#ispScriptText")).toContainText("Modo Puente");
    await guide.locator('.isp-lang-btn[data-lang="en"]').click();
    await expect(guide.locator("#ispScriptText")).toContainText("Bridge Mode");

    // Switch provider to Starlink -> shows Gen 3 & Gen 2 / Mini models, Custom DNS, and self-service Bypass Mode
    await guide.locator('.isp-provider-btn[data-provider="starlink"]').click();
    await expect(guide.locator(".isp-provider-btn[data-provider='starlink']")).toHaveClass(/\bactive\b/);
    await expect(guide.locator(".isp-model-pill")).toHaveCount(2);
    await expect(guide.locator(".mock-model-tag")).toContainText("Starlink Gen 3 Router");

    // Check Custom DNS screen & Bypass Mode on Starlink
    await guide.locator('.isp-screen-tab[data-screen="security"]').click();
    await expect(guide.locator(".mock-body")).toContainText("9.9.9.9");
    await bridgeTab.click();
    await expect(guide.locator(".mock-body")).toContainText("Bypass Mode");

    // Switch to Starlink Gen 2 / Mini model -> shows Ethernet Adapter / Mini note
    await guide.locator('.isp-model-pill[data-model="starlink-gen2-mini"]').click();
    await expect(guide.locator(".mock-body")).toContainText("Starlink Ethernet Adapter");

    // Switch to Spanish -> Starlink legend & Bypass Mode translate cleanly
    await page.locator("#langToggleBtn").click();
    await page.locator('#langMenu .lang-option[data-lang="es"]').click();
    await expect(guide.locator(".mock-legend")).toContainText("Modo Bypass");

    // Switch to German -> Starlink legend & Bypass-Modus translate cleanly
    await page.locator("#langToggleBtn").click();
    await page.locator('#langMenu .lang-option[data-lang="de"]').click();
    await expect(guide.locator(".mock-legend")).toContainText("Bypass-Modus");

    // Return to English
    await page.locator("#langToggleBtn").click();
    await page.locator('#langMenu .lang-option[data-lang="en"]').click();

    // Switching back to Basic falls back gracefully to Login screen and shows Intermediate cue again
    await page.locator('.level-btn[data-level="basic"]').click();
    await expect(bridgeTab).toContainText("Intermediate");
    await expect(guide.locator('.isp-screen-tab[data-screen="login"]')).toHaveClass(/\bactive\b/);

    // Verify no horizontal overflow on desktop or mobile
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "ISP walkthrough page must not overflow horizontally").toBeLessThanOrEqual(1);
  });
});
