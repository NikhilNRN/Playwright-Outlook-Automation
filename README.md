
---

# **Playwright Outlook Automation**

This project automates sending an email through **Microsoft Outlook Web** using **Playwright**.  
Because Outlook uses dynamic UI variants and requires manual authentication (including MFA), the flow is designed to authenticate manually once and let Playwright take over after the mailbox loads.

---

## 📦 **Prerequisites**

Before running the project, ensure you have:

- Node.js (v16 or later recommended)
- npm (comes with Node)
- A Microsoft Outlook account
- Ability to manually authenticate (email, password, MFA)

---

## 🚀 **Installation & Setup**

Install Playwright and required browsers:

```bash
npm init -y
npm install 
npx playwright install
```

---

## 📁 **Project Structure**

| File / Folder            | Purpose                                                         |
|--------------------------|-----------------------------------------------------------------|
| `tests/`                 | Contains all test files                                         |
| `outlook-email.spec.js` | Main test: manual login + automated email sending               |
| `playwright.config.js`  | Global Playwright settings (headed mode, reporter, etc.)        |
| `package.json`           | Project metadata and scripts                                    |

---

## ▶️ **How to Run the Test**

### **Step 1 — Execute in Headed Mode**

```bash
npx playwright test --headed
```

### **Step 2 — Manually Authenticate**

When the browser opens:

- Sign in to Outlook
- Complete MFA
- Wait for the Outlook mailbox UI to load

Playwright automatically waits until the mailbox is fully ready.

### **Step 3 — Automated Flow Begins**

Once the mailbox is detected, Playwright:

1. Clicks **New Mail**
2. Fills in **To**, **Subject**, and **Body**
3. Sends the email
4. Confirms the message composer closes

---

## 📊 **Viewing the Report**

After the test completes:

```bash
npx playwright show-report
```

This opens the HTML report configured in `playwright.config.js`.

---

## ⚠️ **Challenges & Solutions**

### **1. Outlook UI Variants**

Outlook uses multiple UI layouts depending on:

- Region
- A/B testing
- Account type
- UI version

This causes the **New Mail** button to appear under different selectors.

**Solution:** Use a combined locator that covers all variants.

```js
const mailboxLoaded = page.locator(`
  button[aria-label="New mail"],
  button[aria-label="New message"],
  button[aria-label="New mail message"],
  button:has(.lightIcon--ComposeRegular),
  [data-automationid="NewMessage"]
`);
```

### **2. Reports Not Generating**

Playwright does not generate reports unless explicitly configured.

**Solution:**  
Enable the HTML reporter in `playwright.config.js`.

---

## 🎯 **What This Project Demonstrates**

- Handling dynamic, real‑world web applications
- Managing unpredictable login flows
- Using Playwright’s advanced waiting and locator strategies
- Building stable automation around unstable UI

---
