// @ts-check
const { test, expect } = require("@playwright/test");

async function clickNav(page, navId) {
  const mobileBtn = page.locator("#mobileMenuBtn");
  if (await mobileBtn.isVisible()) {
    const navWrap = page.locator("#siteNav");
    if (!(await navWrap.evaluate(el => el.classList.contains("open")))) {
      await mobileBtn.click();
    }
  }
  await page.locator(`.nav-link[data-nav="${navId}"]`).click();
}

test.describe("Multi-page Navigation, Passwords & Security Scans", () => {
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
    await expect(page.getByRole("heading", { name: /Worksheet 2: Password Managers/i })).toBeVisible();
    await expect(page.locator('.nav-link[data-nav="passwords"]')).toHaveClass(/\bactive\b/);

    // Navigate -> Security Scans
    await clickNav(page, "scans");
    await expect(page).toHaveURL(/scans\.html$/);
    await expect(page.getByRole("heading", { name: /Worksheet 3: Security Scans/i })).toBeVisible();
    await expect(page.locator('.nav-link[data-nav="scans"]')).toHaveClass(/\bactive\b/);

    // Navigate -> Outage Preparedness
    await clickNav(page, "preparedness");
    await expect(page).toHaveURL(/preparedness\.html$/);
    await expect(page.getByRole("heading", { name: /Worksheet 4: Cyber Outage Preparedness/i })).toBeVisible();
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

    // KeePassXC + "Advanced" caveat tooltips open cleanly without toggling Step 1
    const keepassTip = page.locator(".router-tip:not(.adv-tip)", { hasText: "KeePassXC" });
    const advTip = page.locator(".router-tip.adv-tip", { hasText: "Advanced" });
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
    expect(text).toContain("this clears the memory");
    expect(text).toContain("destroy the ribbon cartridge");
    expect(text).not.toContain("LastPass");

    // Complete all 7 items -> all 4 stepper circles shade green, sidebar shows green badge, overview syncs
    for (const key of ["step1", "step2", "step3", "step4", "check1", "check2", "check3"]) {
      await page.locator(`input[data-save="${key}"]`).check();
    }
    for (let i = 0; i < 4; i++) {
      await expect(circles.nth(i)).toHaveClass(/\bcompleted\b/);
    }
    await expect(page.locator("#progressText")).toHaveText("7 of 7 complete");
    const mobileBtn = page.locator("#mobileMenuBtn");
    if (await mobileBtn.isVisible()) {
      await mobileBtn.click();
    }
    await expect(page.locator('.nav-link[data-nav="passwords"] .nav-done-badge')).toBeVisible();

    await page.locator('.nav-link[data-nav="overview"]').click();
    await expect(page.locator('[data-status-for="passwords"]')).toContainText("Complete (7/7)");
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

    // Expand all steps to verify full content guardrails
    await page.locator("#stepperModeBtn").click();
    const text = await page.locator("main.sheet").innerText();
    expect(text).toContain("haveibeenpwned.com");
    expect(text).toContain("GRC ShieldsUP!");
    expect(text).toContain("Malwarebytes Free");
    expect(text).toContain("virustotal.com");
    expect(text).not.toContain("Kaspersky");

    // Check progress & reload persistence
    await page.locator('input[data-save="step1"]').check();
    await page.locator("#sc_devices").fill("9 devices");
    await expect(page.locator("#progressText")).toHaveText("1 of 7 complete");

    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("1 of 7 complete");
    await expect(page.locator("#sc_devices")).toHaveValue("9 devices");
    await expect(page.locator(".stepper-circle").nth(0)).toHaveClass(/\bcompleted\b/);

    // Print hides the top navbar and stepper
    await page.emulateMedia({ media: "print" });
    await expect(page.locator(".site-nav-wrap")).toBeHidden();
    await expect(page.locator(".stepper-bar")).toBeHidden();
  });

  test("encouragement ribbon opens You Can Do This page with calming techniques and breathing timer", async ({ page }) => {
    await page.goto("/");

    // Warm encouragement ribbon is visible on worksheets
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

    await openMenuIfMobile();
    await page.locator('.nav-sublink[data-subnav="configure-router"]').click();
    await expect(page).toHaveURL(/configure-router\.html$/);
    await expect(page.getByRole("heading", { name: /Configuring Your Router/i })).toBeVisible();

    await openMenuIfMobile();
    await page.locator('.nav-sublink[data-subnav="configure-isp"]').click();
    await expect(page).toHaveURL(/configure-isp\.html$/);
    await expect(page.getByRole("heading", { name: /Configuring ISP Router/i })).toBeVisible();

    await openMenuIfMobile();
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
    expect(text).toContain("Never click links in outage messages");

    // Check progress, notes, completion celebration banner, and overall sidebar sync
    for (const key of ["step1", "step2", "step3", "step4", "check1", "check2", "check3"]) {
      await page.locator(`input[data-save="${key}"]`).check();
    }
    await page.locator("#pr_bank").fill("Local Credit Union");
    await expect(page.locator("#progressText")).toHaveText("7 of 7 complete");
    await expect(page.locator(".stepper-circle.completed")).toHaveCount(4);
    await expect(page.locator("#completionBanner")).toBeVisible();
    await expect(page.locator("#completionBanner")).toContainText("Worksheet complete");

    await page.reload();
    await expect(page.locator("#progressText")).toHaveText("7 of 7 complete");
    await expect(page.locator("#pr_bank")).toHaveValue("Local Credit Union");
    await expect(page.locator("#completionBanner")).toBeVisible();

    await clickNav(page, "overview");
    await expect(page.locator('[data-status-for="preparedness"]')).toContainText("Complete (7/7)");
    await expect(page.locator(".sidebar-progress")).toContainText("1 of 4 areas done");
  });

  test("3-Question Personal Plan Builder generates tailored recommendations, reorders worksheets, and persists", async ({ page }) => {
    await page.goto("/overview.html");

    await expect(page.locator("#quizStepLabel")).toHaveText("Question 1 of 3");
    await page.locator('.quiz-opt[data-opt="keep-isp"]').click();

    await expect(page.locator("#quizStepLabel")).toHaveText("Question 2 of 3");
    await page.locator('.quiz-opt[data-opt="offline"]').click();

    await expect(page.locator("#quizStepLabel")).toHaveText("Question 3 of 3");
    await page.locator('.quiz-opt[data-opt="preparedness"]').click();

    // Tailored plan renders immediately
    await expect(page.locator("#planResult")).toBeVisible();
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
  });
});
