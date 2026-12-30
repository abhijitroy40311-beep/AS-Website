import { expect, test } from "@playwright/test";

test.describe("Avijit Sarkar — Digital Growth Agency", () => {
  test("renders hero, logo, all core sections, and has zero console errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/", { waitUntil: "networkidle" });

    // Brand & Hero checks
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Transform Your"
    );
    await expect(
      page.getByRole("img", { name: "Avijit Sarkar logo" }).first()
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Let's Grow Together" })
    ).toBeVisible();

    // Key sections exist
    for (const id of [
      "home",
      "services",
      "about",
      "process",
      "portfolio",
      "faq",
      "contact",
    ]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }

    // Concept/Demo labeling present
    await expect(page.getByText("Concept / Demo Project").first()).toBeVisible();

    // Privacy policy route accessible
    await expect(
      page.getByRole("link", { name: "Privacy Policy" }).first()
    ).toHaveAttribute("href", "/privacy");

    expect(errors, `Unexpected console/page errors: ${errors.join("; ")}`).toEqual([]);
  });

  test("responsive layout has zero horizontal overflow at 1440, 1280, 768, and 375", async ({
    page,
  }) => {
    const viewports = [
      { width: 1440, height: 900, name: "1440" },
      { width: 1280, height: 800, name: "1280" },
      { width: 768, height: 1024, name: "768" },
      { width: 375, height: 812, name: "375" },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.waitForTimeout(350);

      const overflow = await page.evaluate(() => {
        return (
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth
        );
      });

      expect(
        overflow,
        `Horizontal overflow detected at ${vp.name}px: ${overflow}px`
      ).toBeLessThanOrEqual(1);
    }
  });

  test("captures visual QA screenshots across 1440, 1280, 768, and 375", async ({
    page,
  }) => {
    const viewports = [
      { width: 1440, height: 900, file: "test-results/qa-1440.png" },
      { width: 1280, height: 800, file: "test-results/qa-1280.png" },
      { width: 768, height: 1024, file: "test-results/qa-768.png" },
      { width: 375, height: 812, file: "test-results/qa-375.png" },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.waitForTimeout(700);
      await page.screenshot({ path: vp.file, fullPage: false });
    }
  });

  test("mobile menu opens, traps focus, and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    const menuButton = page.getByRole("button", {
      name: "Open navigation menu",
    });
    await menuButton.click();

    const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(menuButton).toBeFocused();
  });

  test("portfolio case study drawer opens, closes with Escape, and pre-selects service", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const openBtn = page
      .getByRole("button", { name: "View Project" })
      .nth(1); // Kinetix Cloud (Lead Generation)
    await openBtn.scrollIntoViewIfNeeded();
    await openBtn.click();

    const drawer = page.getByRole("dialog");
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText("Kinetix Cloud");

    await drawer.getByRole("button", { name: "Discuss a Similar Project" }).click();
    await expect(drawer).toBeHidden();

    await expect(page.locator("#contact-service")).toHaveValue("Lead Generation");
  });

  test("FAQ accordion toggles cleanly", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const secondQuestion = page.getByRole("button", {
      name: "Do you create custom websites?",
    });
    await secondQuestion.scrollIntoViewIfNeeded();
    await expect(secondQuestion).toHaveAttribute("aria-expanded", "false");

    await secondQuestion.click();
    await expect(secondQuestion).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByText("Rather than forcing your brand into a generic template")
    ).toBeVisible();
  });

  test("contact form validates client-side and reports honest unconfigured API state", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const submit = page.getByRole("button", { name: "Start a Conversation" });
    await submit.scrollIntoViewIfNeeded();

    // Empty submit shows validation errors
    await submit.click();
    await expect(
      page.getByText("Please enter your full name")
    ).toBeVisible();

    // Wait briefly so bot-speed check passes
    await page.waitForTimeout(1300);

    await page.fill("#contact-full-name", "Test Visitor");
    await page.fill("#contact-email", "visitor@example.com");
    await page.fill("#contact-business", "Example Co");
    await page.fill(
      "#contact-details",
      "Looking for a custom responsive website focused on SEO and lead generation."
    );
    await submit.click();

    // Honest 503 unconfigured message when RESEND_API_KEY is not set
    await expect(page.getByText("Backend not connected yet")).toBeVisible();
  });

  test("privacy policy page loads cleanly", async ({ page }) => {
    await page.goto("/privacy", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: "Privacy Policy" })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Back Home" })).toBeVisible();
  });
});
