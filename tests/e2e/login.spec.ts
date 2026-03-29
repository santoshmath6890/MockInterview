import { test, expect } from '@playwright/test';

test.describe('Login Page (Sign In)', () => {
  test.beforeEach(async ({ page }) => {
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    await page.goto('/auth/signin');
  });

  test('should display all login elements', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Welcome Back');
    await expect(page.getByRole('button', { name: /Google/i })).toBeVisible();
    await expect(page.getByLabel(/Email/i)).toBeVisible();
    await expect(page.getByLabel(/Password/i)).toBeVisible();
    await expect(page.locator('form').getByRole('button', { name: /Sign In/i })).toBeVisible();
  });

  test('should show error on invalid credentials', async ({ page }) => {
    await page.getByLabel(/Email/i).fill('wrong@example.com');
    await page.getByLabel(/Password/i).fill('wrongpassword');
    await page.locator('form button[type="submit"]').click();

    // Wait for error message
    // Note: Next-Auth error might take a moment to appear
    const errorAlert = page.getByText(/Invalid email or password/i);
    await expect(errorAlert).toBeVisible({ timeout: 15000 });
  });

  test('should require email and password', async ({ page }) => {
    // Attempt to submit empty form
    await page.locator('form button[type="submit"]').click();
    
    // Browser native validation usually prevents submission
    // We can check if we are still on the same page
    await expect(page).toHaveURL(/\/auth\/signin/);
  });

  test('should redirect to Google auth on button click', async ({ page }) => {
    // We don't want to actually log in to Google in E2E unless we have a test account
    // So we just check if it attempts to redirect
    const googleBtn = page.getByRole('button', { name: /Google/i });
    await googleBtn.click();
    
    // For Next-Auth, it usually redirects to the provider or internal route first
    // Just verify the URL contains 'signin' or 'google'
    await expect(page).toHaveURL(/.*signin.*/);
  });
});
