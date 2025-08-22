import { Page, Locator, expect } from '@playwright/test';

export interface CustomerData {
  englishName: string;
  khmerName?: string;
  identificationNo?: string;
  gender?: 'Male' | 'Female' | 'Other';
  mobileNumber?: string;
  email?: string;
  telegram?: string;
  address?: string;
  group?: string;
  memo?: string;
}

export class CustomerPage {
  readonly page: Page;
  
  // Navigation elements
  readonly customersMenu: Locator;
  readonly newCustomerButton: Locator;
  
  // Customer form elements
  readonly englishNameInput: Locator;
  readonly khmerNameInput: Locator;
  readonly identificationNoInput: Locator;
  readonly genderSelect: Locator;
  readonly mobileNumberInput: Locator;
  readonly emailInput: Locator;
  readonly telegramInput: Locator;
  readonly addressInput: Locator;
  readonly groupSelect: Locator;
  readonly memoInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  
  // Customer list elements
  readonly customerTable: Locator;
  readonly searchInput: Locator;
  readonly customerRows: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Navigation
    this.customersMenu = page.locator('text=Customers').first();
    this.newCustomerButton = page.locator('button:has-text("New")').first();
    
    // Form elements
    this.englishNameInput = page.locator('input[name*="englishName"], input[placeholder*="English Name"]').first();
    this.khmerNameInput = page.locator('input[name*="khmerName"], input[placeholder*="Khmer Name"]').first();
    this.identificationNoInput = page.locator('input[name*="identificationNo"], input[placeholder*="Identification No"]').first();
    this.genderSelect = page.locator('select[name*="gender"], [role="combobox"]:has-text("Gender")').first();
    this.mobileNumberInput = page.locator('input[name*="mobileNumber"], input[placeholder*="Mobile Number"]').first();
    this.emailInput = page.locator('input[name*="email"], input[type="email"]').first();
    this.telegramInput = page.locator('input[name*="telegram"], input[placeholder*="Telegram"]').first();
    this.addressInput = page.locator('textarea[name*="address"], input[placeholder*="Address"]').first();
    this.groupSelect = page.locator('select[name*="group"], [role="combobox"]:has-text("Group")').first();
    this.memoInput = page.locator('textarea[name*="memo"], input[placeholder*="Memo"]').first();
    this.saveButton = page.locator('button:has-text("Save"), button:has-text("Create")').first();
    this.cancelButton = page.locator('button:has-text("Cancel")').first();
    
    // List elements
    this.customerTable = page.locator('table, [role="table"]').first();
    this.searchInput = page.locator('input[placeholder*="Search"]').first();
    this.customerRows = page.locator('table tbody tr, [role="table"] tbody tr');
  }

  // Navigation methods
  async goto() {
    await this.page.goto('https://test-ba.webill365.com/kh/customers');
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
    
    // Wait for either the customer table or the search input to be visible
    // This handles cases where the page might be loading or have different layouts
    await expect(
      this.page.locator('table, input[placeholder*="Search"], button:has-text("New")').first()
    ).toBeVisible({ timeout: 15000 });
  }

  async clickNewCustomer() {
    await this.newCustomerButton.click();
    // Wait for dropdown to appear and click "Customer" option
    await this.page.waitForTimeout(1000); // Wait for dropdown animation
    
    // Try to click the Customer option using different methods
    try {
      // Method 1: Direct click on button with text "Customer"
      const customerButton = this.page.locator('button:has-text("Customer")').first();
      await customerButton.waitFor({ state: 'visible', timeout: 3000 });
      await customerButton.click();
    } catch (error) {
      try {
        // Method 2: Try clicking on any element with "Customer" text
        const customerElement = this.page.locator(':text("Customer")').first();
        await customerElement.waitFor({ state: 'visible', timeout: 3000 });
        await customerElement.click();
      } catch (error2) {
        // Method 3: Use keyboard navigation
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
      }
    }
    
    await this.expectCustomerFormVisible();
  }

  // Form filling methods
  async fillCustomerForm(customerData: CustomerData) {
    // Ensure form is visible before interacting with form elements
    await this.expectCustomerFormVisible();
    
    // Add a small wait to ensure form is fully loaded
    await this.page.waitForTimeout(500);
    
    if (customerData.englishName) {
      await this.englishNameInput.clear();
      await this.englishNameInput.fill(customerData.englishName);
    }

    if (customerData.khmerName) {
      await this.khmerNameInput.clear();
      await this.khmerNameInput.fill(customerData.khmerName);
    }

    if (customerData.identificationNo) {
      await this.identificationNoInput.clear();
      await this.identificationNoInput.fill(customerData.identificationNo);
    }

    if (customerData.gender) {
      await this.genderSelect.selectOption({ label: customerData.gender });
    }

    if (customerData.mobileNumber) {
      await this.mobileNumberInput.clear();
      await this.mobileNumberInput.fill(customerData.mobileNumber);
    }

    if (customerData.email) {
      await this.emailInput.clear();
      await this.emailInput.fill(customerData.email);
    }

    if (customerData.telegram) {
      await this.telegramInput.clear();
      await this.telegramInput.fill(customerData.telegram);
    }

    if (customerData.address) {
      await this.addressInput.clear();
      await this.addressInput.fill(customerData.address);
    }

    if (customerData.group) {
      await this.groupSelect.selectOption({ label: customerData.group });
    }

    if (customerData.memo) {
      await this.memoInput.clear();
      await this.memoInput.fill(customerData.memo);
    }
  }

  async saveCustomer() {
    await this.saveButton.click();
    await this.page.waitForTimeout(2000);
  }

  async cancelCustomer() {
    await this.cancelButton.click();
    await this.page.waitForTimeout(1000);
  }

  // Validation methods
  async expectCustomerFormVisible() {
    await expect(this.englishNameInput).toBeVisible({ timeout: 10000 });
    await expect(this.saveButton).toBeVisible({ timeout: 10000 });
  }

  async expectCustomerCreated(customerName: string) {
    await expect(this.page).toHaveURL(/\/kh\/customers/);
    await this.searchCustomer(customerName);
    await expect(this.customerRows.filter({ hasText: customerName })).toBeVisible();
  }

  async searchCustomer(searchTerm: string) {
    await this.searchInput.clear();
    await this.searchInput.fill(searchTerm);
    await this.page.waitForTimeout(1000);
  }

  async expectValidationError(fieldName: string) {
    const errorElement = this.page.locator(`[data-field="${fieldName}"] .error, .error-message`);
    await expect(errorElement).toBeVisible();
  }

  async expectNoValidationErrors() {
    const errorElements = this.page.locator('.error, .error-message');
    await expect(errorElements).not.toBeVisible();
  }

  // Helper methods
  async createCustomer(customerData: CustomerData) {
    await this.clickNewCustomer();
    await this.fillCustomerForm(customerData);
    await this.saveCustomer();
  }

  async getCustomerCount(): Promise<number> {
    return await this.customerRows.count();
  }

  async expectCustomerCount(expectedCount: number) {
    const actualCount = await this.getCustomerCount();
    expect(actualCount).toBe(expectedCount);
  }
} 