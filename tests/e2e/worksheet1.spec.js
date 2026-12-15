// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Worksheet 1 — Secure Your Router", () => {
  test("loads cleanly with zero console, page, or network errors", async ({ page }) => {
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

    await expect(page).toHaveTitle(/Home Network Worksheet #1/i);
    await expect(page.getByRole("heading", { name: /Worksheet 1: Secure Your Router/i })).toBeVisible();

    expect(consoleErrors, "Unexpected console errors").toEqual([]);
    expect(pageErrors, "Unexpected uncaught page errors").toEqual([]);
    expect(failedRequests, "Unexpected failed network requests").toEqual([]);
  });

  test("enforces router security content guardrails", async ({ page }) => {
    await page.goto("/");

    const bodyText = await page.locator("main.sheet").innerText();

    // Approved security-validated brands
    expect(bodyText).toContain("Ubiquiti UniFi");
    expect(bodyText).toContain("Firewalla");

    // Eliminated brands must NOT appear as recommendations
    for (const banned of ["TP-Link", "Eero", "ASUS", "GL.iNet", "Netgear", "Linksys"]) {
      expect(bodyText, `Removed brand "${banned}" should not appear`).not.toContain(banned);
    }

    // Core threat scenario and monthly update reminder
    expect(bodyText).toContain("What if Tigo or Movil gets hacked?");
    expect(bodyText).toContain("first of every month");
  });

  test("switches cleanly between Option A (Replace) and Option B (Keep ISP) and supports #keep-isp URL hash", async ({ page }) => {
    await page.goto("/");

    const btnReplace = page.locator('.path-btn[data-path="replace"]');
    const btnKeep = page.locator('.path-btn[data-path="keep-isp"]');
    const panelReplace = page.locator('[data-path-panel="replace"]');
    const panelKeep = page.locator('[data-path-panel="keep-isp"]');

    // Default state: Option A visible, Option B hidden
    await expect(btnReplace).toHaveAttribute("aria-selected", "true");
    await expect(btnKeep).toHaveAttribute("aria-selected", "false");
    await expect(panelReplace).toBeVisible();
    await expect(panelKeep).toBeHidden();
    await expect(page.locator("#progressText")).toHaveText("0 of 7 complete");

    // Switch to Option B
    await btnKeep.click();
    await expect(btnKeep).toHaveAttribute("aria-selected", "true");
    await expect(btnReplace).toHaveAttribute("aria-selected", "false");
    await expect(panelKeep).toBeVisible();
    await expect(panelReplace).toBeHidden();
    expect(page.url()).toContain("#keep-isp");

    // Option B honesty notice, steps, and strict pass-through instructions visible
    await expect(panelKeep.locator(".backup-note")).toContainText("does not remove your ISP's remote support backdoor");
    await expect(panelKeep.getByText(/Replace the default Admin Password/i)).toBeVisible();
    await expect(panelKeep.locator(".passthrough-card")).toContainText("Strict Pass-Through (Bridge Mode)");
    await expect(panelKeep.locator(".passthrough-list li")).toHaveCount(6);
    await expect(page.locator('[data-path-checks="keep-isp"]')).toBeVisible();
    await expect(page.locator('[data-path-checks="replace"]')).toBeHidden();

    // Direct navigation to /#keep-isp lands directly on Option B
    await page.goto("/#keep-isp");
    await expect(panelKeep).toBeVisible();
    await expect(panelReplace).toBeHidden();
    await expect(btnKeep).toHaveAttribute("aria-selected", "true");

    // Switch back to Option A
    await btnReplace.click();
    await expect(panelReplace).toBeVisible();
    await expect(panelKeep).toBeHidden();
    expect(page.url()).toContain("#replace");
  });

  test("tracks per-path progress, persists state in localStorage, and resets cleanly", async ({ page }) => {
    await page.goto("/");

    // Check 2 steps + 1 quick check on Option A -> 3 of 7
    await page.locator('input[data-save="step1"]').check();
    await page.locator('input[data-save="step2"]').check();
    await page.locator('input[data-save="check1"]').check();
    await expect(page.locator("#progressText")).toHaveText("3 of 7 complete");

    // Fill setup notes
    await page.locator("#isp").fill("Tigo");
    await page.locator("#router").fill("UniFi Express 7");
    await page.locator("#date").fill("12/15/2026");

    // Switch to Option B -> progress is tracked independently (0 of 7)
    await page.locator('.path-btn[data-path="keep-isp"]').click();
    await expect(page.locator("#progressText")).toHaveText("0 of 7 complete");
    await page.locator('input[data-save="b_step1"]').check();
    await expect(page.locator("#progressText")).toHaveText("1 of 7 complete");

    // Reload page -> active path, checkboxes, and notes persist
    await page.reload();
    await expect(page.locator('[data-path-panel="keep-isp"]')).toBeVisible();
    await expect(page.locator("#progressText")).toHaveText("1 of 7 complete");
    await expect(page.locator("#isp")).toHaveValue("Tigo");
    await expect(page.locator("#router")).toHaveValue("UniFi Express 7");
    await expect(page.locator("#date")).toHaveValue("12/15/2026");

    // Switch back to Option A -> its 3 checks are still saved
    await page.locator('.path-btn[data-path="replace"]').click();
    await expect(page.locator("#progressText")).toHaveText("3 of 7 complete");

    // Click Reset -> everything clears
    await page.locator("#resetBtn").click();
    await expect(page.locator("#progressText")).toHaveText("0 of 7 complete");
    await expect(page.locator("#isp")).toHaveValue("");
    await expect(page.locator("#router")).toHaveValue("");
    await expect(page.locator('input[data-save="step1"]')).not.toBeChecked();
  });

  test("opens and closes router tooltips without toggling Step 1 checkbox", async ({ page }) => {
    await page.goto("/");

    const step1Checkbox = page.locator('input[data-save="step1"]');
    const unifiTrigger = page.locator(".router-tip", { hasText: "Ubiquiti UniFi" });
    const firewallaTrigger = page.locator(".router-tip", { hasText: "Firewalla" });

    await expect(step1Checkbox).not.toBeChecked();

    // Click Ubiquiti UniFi tooltip -> opens tooltip, does NOT check Step 1
    await unifiTrigger.click();
    await expect(unifiTrigger).toHaveClass(/\bopen\b/);
    await expect(unifiTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(unifiTrigger.locator(".tooltip-card")).toContainText("Best Overall Balance");
    await expect(step1Checkbox).not.toBeChecked();

    // Click Firewalla tooltip -> opens Firewalla, closes Ubiquiti, still does NOT check Step 1
    await firewallaTrigger.click();
    await expect(firewallaTrigger).toHaveClass(/\bopen\b/);
    await expect(unifiTrigger).not.toHaveClass(/\bopen\b/);
    await expect(firewallaTrigger.locator(".tooltip-card")).toContainText("Best Pure Security");
    await expect(step1Checkbox).not.toBeChecked();

    // Verify tooltip uses light high-contrast background for readability
    const bgColor = await firewallaTrigger.locator(".tooltip-card").evaluate(el =>
      window.getComputedStyle(el).backgroundColor
    );
    expect(bgColor).toBe("rgb(240, 247, 255)");

    // Press Escape -> closes open tooltip
    await page.keyboard.press("Escape");
    await expect(firewallaTrigger).not.toHaveClass(/\bopen\b/);
    await expect(firewallaTrigger).toHaveAttribute("aria-expanded", "false");
  });

  test("has no horizontal overflow and keeps tooltips inside viewport", async ({ page }) => {
    await page.goto("/");

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });
    expect(overflow, "Page should not scroll horizontally").toBeLessThanOrEqual(1);

    // Open tooltip and ensure it does not clip outside viewport width
    const unifiTrigger = page.locator(".router-tip", { hasText: "Ubiquiti UniFi" });
    await unifiTrigger.click();
    const box = await unifiTrigger.locator(".tooltip-card").boundingBox();
    const viewport = page.viewportSize();
    expect(box).not.toBeNull();
    if (box && viewport) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 1);
    }
  });

  test("hides interactive chrome in print media while keeping active steps visible", async ({ page }) => {
    await page.goto("/");
    await page.emulateMedia({ media: "print" });

    await expect(page.locator(".actions")).toBeHidden();
    await expect(page.locator(".progress-wrap")).toBeHidden();
    await expect(page.locator(".path-switcher")).toBeHidden();
    await expect(page.locator('[data-path-panel="replace"]')).toBeVisible();
    await expect(page.locator('[data-path-panel="keep-isp"]')).toBeHidden();
  });

  test("expands Optional Extra Router Lockdown drawer, tracks bonus count independently, and persists", async ({ page }) => {
    await page.goto("/");

    const drawer = page.locator("#lockdownDrawer");
    const bonusCount = page.locator("#bonusCount");

    // Collapsed by default to keep Worksheet 1 clean and non-overwhelming
    await expect(drawer).not.toHaveAttribute("open", "");
    await expect(bonusCount).toHaveText("0 of 5 bonus");

    // Expand drawer
    await drawer.locator("summary").click();
    await expect(drawer).toHaveAttribute("open", "");
    await expect(drawer.locator(".lockdown-item")).toHaveCount(5);

    // Verify key lockdown guidance including MAC whitelisting + Private Wi-Fi Address warning
    const drawerText = await drawer.innerText();
    expect(drawerText).toContain("Separate Guest & Smart-Home (IoT) Wi-Fi");
    expect(drawerText).toContain("Quad9");
    expect(drawerText).toContain("MAC Address Whitelisting");
    expect(drawerText).toContain("Private Wi-Fi Address");

    // Check 2 bonus items -> updates bonus pill without changing core 0 of 7 progress
    await page.locator('input[data-save="l2_guest"]').check();
    await page.locator('input[data-save="l2_mac"]').check();
    await expect(bonusCount).toHaveText("2 of 5 bonus");
    await expect(page.locator("#progressText")).toHaveText("0 of 7 complete");

    // Reload -> drawer stays open and 2 bonus checks persist
    await page.reload();
    await expect(drawer).toHaveAttribute("open", "");
    await expect(bonusCount).toHaveText("2 of 5 bonus");

    // Reset clears bonus checks too
    await page.locator("#resetBtn").click();
    await expect(bonusCount).toHaveText("0 of 5 bonus");
  });
});
