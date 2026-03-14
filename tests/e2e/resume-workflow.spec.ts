import { test, expect, Page } from '@playwright/test';

async function login(page: Page, email: string = `test-${Date.now()}@example.com`) {
    console.log(`Attempting login with: ${email}`);
    await page.goto('/auth/signin');
    console.log('On signin page');
    await page.fill('input[id="email"]', email);
    await page.fill('input[id="password"]', 'password123');
    console.log('Filled credentials, clicking submit');
    await page.click('button[type="submit"]');
    console.log('Waiting for dashboard URL...');
    await expect(page).toHaveURL('/dashboard', { timeout: 15000 });
    console.log('Login successful');
}

test.describe('Resume Management Flow', () => {
    test('should allow navigating to start session', async ({ page }) => {
        await login(page);
        await page.click('text=Start Mock Interview');
        await expect(page).toHaveURL(/.*\/interviews\/start/);
    });

    test('should handle resume lifecycle (upload, active, limit)', async ({ page }) => {
        await login(page);
        await page.goto('/interviews/start');

        // 1. Check initial empty state
        await expect(page.locator('text=Manage Resumes (0/3)')).toBeVisible();

        // 2. Upload first resume
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.click('text=Upload New');
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles({
            name: 'resume-1.pdf',
            mimeType: 'application/pdf',
            buffer: Buffer.from('test content 1'),
        });

        // Wait for upload success alert or UI change
        await expect(page.locator('text=resume-1.pdf')).toBeVisible();
        await expect(page.locator('text=Active')).toBeVisible();
        await expect(page.locator('text=Manage Resumes (1/3)')).toBeVisible();

        // 3. Upload more to test limit
        for (let i = 2; i <= 3; i++) {
            const fcPromise = page.waitForEvent('filechooser');
            await page.click('text=Upload New');
            const fc = await fcPromise;
            await fc.setFiles({
                name: `resume-${i}.pdf`,
                mimeType: 'application/pdf',
                buffer: Buffer.from(`test content ${i}`),
            });
            await expect(page.locator(`text=resume-${i}.pdf`)).toBeVisible();
        }

        // 4. Check limit enforcement
        await expect(page.locator('text=Manage Resumes (3/3)')).toBeVisible();
        await expect(page.locator('text=Max limit reached')).toBeVisible();

        // The upload button should be visually disabled (label contains class uploadDisabled)
        const uploadLabel = page.locator('label', { hasText: 'Upload New' });
        await expect(uploadLabel).toHaveClass(/uploadDisabled/);

        // 5. Test Deletion
        await page.locator('button[title="Delete Resume"]').first().click();
        await expect(page.locator('text=resume-1.pdf')).not.toBeVisible();
        await expect(page.locator('text=Manage Resumes (2/3)')).toBeVisible();
    });
});
