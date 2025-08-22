import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testUsers } from './utils/test-data';

// Only run on desktop web (chromium)
test.use({
  viewport: { width: 1280, height: 720 },
  browserName: 'chromium',
});

test.describe('WeBill365 Login Success (Desktop Web Only)', () => {
  test('should login successfully and have correct screen size', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = testUsers[0];
    await loginPage.goto();
    await loginPage.login(user.username, user.password);
    // Wait for navigation to dashboard
    await page.waitForURL(/\/kh\/bills/);
    await expect(page).toHaveURL(/\/kh\/bills/);
    // Validate viewport size
    const viewportSize = page.viewportSize();
    expect(viewportSize?.width).toBe(1280);
    expect(viewportSize?.height).toBe(720);
  });
});
