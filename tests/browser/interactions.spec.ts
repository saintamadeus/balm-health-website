/** Clicks through the interactive parts the way a visitor would. */
import { expect, test } from "@playwright/test";
import { EMAIL } from "../../src/build/config.js";

test("OPTRTE steps switch with a click and with arrow keys", async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#jt-3").click();
  await expect(page.locator("#jp-3")).toBeVisible();
  await expect(page.locator("#jp-1")).toBeHidden();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#jt-4")).toBeFocused();
  await expect(page.locator("#jp-4")).toBeVisible();
});

test("donate page gives a reference code and fills in the amount from the link", async ({ page }) => {
  await page.goto("/donate.html?amount=25000");
  const code = page.locator(".refbox .code");
  await expect(code).toHaveText(/^BALM-[A-HJ-NP-Z2-9]{4}$/);
  await expect(page.locator("#g-ref")).toHaveValue((await code.textContent())!);
  await expect(page.locator("#g-amount")).toHaveValue("25000");
  await expect(page.locator("#g-date")).not.toHaveValue("");
});

test("gift form explains what's missing instead of sending", async ({ page }) => {
  await page.goto("/donate.html");
  await page.locator('form[name="gift-confirmation"] button[type="submit"]').click();
  await expect(page.locator("#g-name")).toBeFocused();
  await expect(page.locator(".err.show").first()).toHaveText("Please enter your name.");
});

test("contact form picks the reason from the link", async ({ page }) => {
  await page.goto("/contact.html?reason=Partnership");
  await expect(page.locator("#reason")).toHaveValue("Partnership");
});

test("questions open and close", async ({ page }) => {
  await page.goto("/donate.html");
  const first = page.locator(".acc-btn").first();
  await first.click();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await first.click();
  await expect(first).toHaveAttribute("aria-expanded", "false");
});

test("certificates open full size and close with Escape", async ({ page }) => {
  await page.goto("/financial-transparency.html");
  await page.locator(".cert").first().click();
  await expect(page.locator(".lightbox")).toHaveClass(/open/);
  await page.keyboard.press("Escape");
  await expect(page.locator(".lightbox")).not.toHaveClass(/open/);
});

test("phone menu opens, traps nothing behind it, and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  await page.goto("/index.html");
  await page.locator(".nav-toggle").click();
  await expect(page.locator(".main-nav")).toHaveClass(/open/);
  await expect(page.locator("main")).toHaveAttribute("inert", "");
  await page.keyboard.press("Escape");
  await expect(page.locator(".main-nav")).not.toHaveClass(/open/);
});

test("Get Help offers call and WhatsApp buttons", async ({ page }) => {
  await page.goto("/get-help.html");
  await expect(page.getByRole("link", { name: "Call now" })).toHaveAttribute("href", /^tel:\+234/);
  await expect(page.getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute("href", /^https:\/\/wa\.me\/234/);
});

test("a green tick appears once an email is typed correctly", async ({ page }) => {
  await page.goto("/contact.html");
  const email = page.locator("#email");
  await email.fill("not-an-email");
  await expect(email).not.toHaveClass(/is-valid/);
  await email.fill("someone@example.com");
  await expect(email).toHaveClass(/is-valid/);
});

test("WhatsApp button floats on Get Help with a message ready to send", async ({ page }) => {
  await page.goto("/get-help.html");
  const wa = page.locator(".wa-float");
  await expect(wa).toBeVisible();
  await expect(wa).toHaveAttribute("href", /^https:\/\/wa\.me\/234\d+\?text=/);
});

test("after a gift form is sent, it is clean and ready again", async ({ page }) => {
  await page.route("/", (route) =>
    route.request().method() === "POST" ? route.fulfill({ status: 200, body: "ok" }) : route.continue(),
  );
  await page.goto("/donate.html");
  const date = await page.locator("#g-date").inputValue();
  const ref = await page.locator("#g-ref").inputValue();
  await page.locator("#g-name").fill("Ade Test");
  await page.locator("#g-email").fill("ade@example.com");
  await page.locator("#g-amount").fill("5000");
  await page.locator('form[name="gift-confirmation"] button[type="submit"]').click();
  await expect(page.locator("[data-form-status]")).toHaveClass(/success/);
  await expect(page.locator("#g-name")).toHaveValue("");
  await expect(page.locator("#g-name")).not.toHaveClass(/is-valid/);
  await expect(page.locator("#g-date")).toHaveValue(date);
  await expect(page.locator("#g-ref")).toHaveValue(ref);
});

test("if sending fails, the visitor is told which email to use", async ({ page }) => {
  await page.route("/", (route) =>
    route.request().method() === "POST" ? route.fulfill({ status: 500, body: "" }) : route.continue(),
  );
  await page.goto("/contact.html");
  await page.locator("#name").fill("Ade Test");
  await page.locator("#email").fill("ade@example.com");
  await page.locator("#message").fill("Hello there");
  await page.locator('form[name="contact"] button[type="submit"]').click();
  await expect(page.locator("[data-form-status]")).toContainText(EMAIL);
});
