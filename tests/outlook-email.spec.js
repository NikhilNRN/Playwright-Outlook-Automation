// tests/outlook-email.spec.js
require('dotenv').config();

const { test, expect } = require("@playwright/test");

test("Login manually, then draft and send an email in Outlook", async ({ page }) => {
  console.log("Opening Outlook…");
  await page.goto("https://outlook.live.com/owa/");

  // Click Sign in
  await page.getByRole("link", { name: "Sign in" }).first().click();

  // Enter email
  await page.getByPlaceholder("Email, phone, or Skype")
    .fill("981243@cognizant.com");
  await page.getByRole("button", { name: "Next" }).click();

  // Enter password
  await page.getByPlaceholder("Password")
    .fill(process.env.PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();

  console.log("The test will continue automatically once Outlook mailbox loads.\n");

  // Handle "Stay signed in?" screen
  try {
    await page.waitForSelector("text=Stay signed in?", { timeout: 30000 });

    for (const frame of page.frames()) {
      const yesBtn = frame.getByRole("button", { name: "Yes" });
      const noBtn = frame.getByRole("button", { name: "No" });

      if (await yesBtn.isVisible().catch(() => false)) {
        console.log("Clicking Yes on 'Stay signed in?'");
        await yesBtn.click();
        break;
      }

      if (await noBtn.isVisible().catch(() => false)) {
        console.log("Clicking No on 'Stay signed in?'");
        await noBtn.click();
        break;
      }
    }
  } catch {
    console.log("No 'Stay signed in?' prompt detected — continuing");
  }

  // Wait for mailbox UI (covers all Outlook UI variants)
  const mailboxLoaded = page.locator(`
    button[aria-label="New mail"],
    button[aria-label="New message"],
    button[aria-label="New mail message"],
    button:has(.lightIcon--ComposeRegular),
    [data-automationid="NewMessage"]
  `);

  await mailboxLoaded.first().waitFor({ timeout: 0 });
  console.log("✅ Mailbox detected. Continuing with test…");

  // Click New Mail
  await mailboxLoaded.first().click();

  // Wait for composer
  const toField = page.locator('div[aria-label="To"], input[aria-label="To"]');
  await toField.waitFor({ timeout: 15000 });

  // Fill "To"
  await toField.fill("NikhilReddy.Nalabolu@cognizant.com");
  await toField.press("Enter");

  // Subject
  const subject = page.locator(
    'input[aria-label="Add a subject"], input[aria-label="Subject"]'
  );
  await subject.fill("Playwright Test Email");

  // Body
  const body = page.locator('div[aria-label="Message body"]');
  await body.waitFor();
  await body.fill("Hello,\n\nThis is a test email drafted using Playwright.");

  // Send
  const sendButton = page.locator(`
    button[aria-label="Send"],
    button:has-text("Send")
  `);

  await sendButton.first().click();

  // Confirm composer closes
  await expect(body).toBeHidden({ timeout: 10000 });

  console.log("📨 Email sent successfully.");
});
