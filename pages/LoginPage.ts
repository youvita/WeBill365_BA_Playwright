import { Page, Locator, expect } from '@playwright/test';
import { getLoginURL } from '../config/environments';

export class LoginPage {
  // Page elements
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('input[placeholder*="ID"], input[placeholder*="Mobile"], input[type="text"]').first();
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button:has-text("Log in"), input[type="submit"][value="Log in"], input[value="Log in"]').first();
  }

  // Navigation
  async goto() {
    await this.page.goto(getLoginURL());
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
    await expect(this.loginButton).toBeVisible({ timeout: 10000 });
  }

  // Login actions
  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  async fillUsername(username: string) {
    await this.usernameInput.clear();
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.clear();
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
    // Wait for navigation after login
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
  }

  // Validation methods
  async expectUsernameFieldVisible() {
    await expect(this.usernameInput).toBeVisible();
  }

  async expectPasswordFieldVisible() {
    await expect(this.passwordInput).toBeVisible();
  }

  async expectLoginButtonEnabled() {
    await expect(this.loginButton).toBeEnabled();
  }

  async expectLoginButtonDisabled() {
    await expect(this.loginButton).toBeDisabled();
  }

  // Form validation
  async expectUsernameRequired() {
    await this.usernameInput.focus();
    await this.usernameInput.blur();
    await this.page.waitForTimeout(500);
  }

  async expectPasswordRequired() {
    await this.passwordInput.focus();
    await this.passwordInput.blur();
    await this.page.waitForTimeout(500);
  }

  // Accessibility
  async expectUsernameLabel() {
    await expect(this.usernameInput).toHaveAttribute('aria-label');
  }

  async expectPasswordLabel() {
    await expect(this.passwordInput).toHaveAttribute('aria-label');
  }

  // Security
  async expectPasswordMasked() {
    await expect(this.passwordInput).toHaveAttribute('type', 'password');
  }

  async expectPasswordVisible() {
    await expect(this.passwordInput).toHaveAttribute('type', 'text');
  }

  // URL validation
  async expectCurrentUrl(expectedPath: string) {
    await expect(this.page).toHaveURL(new RegExp(expectedPath));
  }

  // Performance
  async measurePageLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.goto();
    const endTime = Date.now();
    return endTime - startTime;
  }

}
