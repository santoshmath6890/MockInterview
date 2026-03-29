# 🧪 Login Page Test Cases: Mock Interview

This document outlines the test cases for the Authentication (Sign In) module of InterviewMock.ai, following the [Testing Strategy](./testing_strategy.md).

---

## 🏗️ 1. Unit Tests (Component & Logic)
*Target: `src/app/auth/signin/page.tsx` | Tool: Vitest + React Testing Library*

| ID | Test Scenario | Expected Result |
| :--- | :--- | :--- |
| **UT-01** | Render all UI elements | Email field, Password field, Google button, and Sign In button are visible. |
| **UT-02** | Initial button state | Submit button is enabled by default when fields are empty. (Note: `required` attribute is present). |
| **UT-03** | Field data binding | Typing in Email/Password updates the component state correctly. |
| **UT-04** | Email validation | Browser-native `type="email"` validation triggers for malformed email strings. |
| **UT-05** | Loading state (Google) | Clicking "Continue with Google" shows the `Loader2` spinner and disables all buttons. |
| **UT-06** | Loading state (Credentials) | Submitting the form shows the `Loader2` spinner and disables all buttons. |

---

## 🔵 2. End-to-End (E2E) Tests (User Flows)
*Target: Full Auth Flow | Tool: Playwright*

| ID | Test Scenario | Expected Result |
| :--- | :--- | :--- |
| **E2E-01** | Happy Path: Success Login | Enter valid credentials ➡️ Click Sign In ➡️ Redirected to `/dashboard`. |
| **E2E-02** | Failure: Invalid Credentials | Enter wrong email/password ➡️ Shows error message: "Invalid email or password. Please try again." |
| **E2E-03** | Failure: Missing Fields | Attempt to click "Sign In" with empty fields ➡️ Browser prevents submission (Native validation). |
| **E2E-04** | Social Login: Google | Click "Continue with Google" ➡️ Redirects to Google Auth provider. |
| **E2E-05** | Persistence: Session Management | Log in successfully ➡️ Refresh page ➡️ Verify user remains on `/dashboard` (not redirected back to login). |

---

## 🛡️ 3. Security & Edge Cases
*Target: Robustness*

| ID | Test Scenario | Expected Result |
| :--- | :--- | :--- |
| **SEC-01** | SQL Injection Attempt | Enter `' OR 1=1 --` in email field ➡️ Handled as a regular string; login fails safely. |
| **SEC-02** | Password Masking | Verify the password input uses `type="password"` (characters are hidden). |
| **SEC-03** | Multiple Swift Submissions | Click "Sign In" button 5 times rapidly ➡️ Component `loading` state prevents multiple API calls. |
| **SEC-04** | Unauthorized Page Access | Directly navigate to `/dashboard` without session ➡️ Middleware redirects to `/auth/signin`. |

---

## 🚀 4. Automation Snippet (Playwright)

```typescript
// tests/auth/login.spec.ts
import { test, expect } from '@playwright/test';

test('login failure shows correct error message', async ({ page }) => {
  await page.goto('/auth/signin');
  await page.fill('input[id="email"]', 'wrong@user.com');
  await page.fill('input[id="password"]', 'wrongpass');
  await page.click('button[type="submit"]');

  const errorAlert = page.locator('div[class*="errorAlert"]');
  await expect(errorAlert).toBeVisible();
  await expect(errorAlert).toHaveText(/Invalid email or password/);
});
```
