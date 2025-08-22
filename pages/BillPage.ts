import { Page, Locator, expect } from '@playwright/test';
import { getDashboardURL } from '../config/environments';
import { TestItem } from '../tests/utils/test-data';

export interface BillData {
  billType: 'Tax Bill' | 'Commercial Bill';
  customerName: string;
  billAmount: string;
  issueDate: string;
  dueDate: string;
  memo?: string;
  description?: string;
}

export class BillPage {
  readonly page: Page;
  readonly newButton: Locator;
  readonly taxBillOption: Locator;
  readonly commercialBillOption: Locator;
  readonly bulkUploadOption: Locator;
  readonly billsTable: Locator;
  readonly searchInput: Locator;
  readonly issueDateFilter: Locator;
  readonly statusFilter: Locator;
  readonly dateRangePicker: Locator;
  readonly viewToggleButton: Locator;
  readonly customerNameInput: Locator;
  readonly makeRecurringButton: Locator;
  readonly customerNameDropdown: Locator;
  readonly itemDropdown: Locator;
  readonly createButton: Locator;
  readonly memoInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newButton = page.locator('button:has-text("New")');
    this.taxBillOption = page.locator('text=Tax Bill').first();
    this.commercialBillOption = page.locator('text=Commercial Bill').first();
    this.bulkUploadOption = page.locator('text=Bulk Upload').first();
    this.billsTable = page.locator('table').first();
    this.searchInput = page.locator('searchbox[placeholder="Search..."]');
    this.issueDateFilter = page.locator('text=Issue Date');
    this.statusFilter = page.locator('text=Status - All');
    this.dateRangePicker = page.locator('group[name="start_date"], group[name="end_date"]');
    this.viewToggleButton = page.locator('button').filter({ hasText: '' }).first();
    this.customerNameInput = page.locator('input[type="text"]:not([placeholder*="Item"]):not([placeholder*="Item"]):not([name*="item"]):not([name*="exchange"]):not([name*="issue"]):not([name*="due"]):not([name*="memo"]):not([name*="uom"]):not([name*="qty"]):not([name*="price"]):not([name*="discount"])').first();
    this.makeRecurringButton = page.locator('button:has-text("Make Recurring"), button.ks_btn.ks_btn_outline:has-text("Make Recurring")');
    this.customerNameDropdown = page.locator('span:has-text("Enter Customer Name"), .ks-wb-input-tags-value-block span:has-text("Enter Customer Name"), .ks-wb-input-tags span.overflow-text');
    this.itemDropdown = page.locator('textbox[name="Item Name"], input[placeholder="Item Name"], input[name="items.0.name"]');
    this.createButton = page.locator('button:has-text("Create")');
    this.memoInput = page.locator(
      'textarea[name="remark"], textarea[placeholder="Notes for important information regarding the bill"], label:has-text("Memo") + textarea, label:has-text("Memo") ~ textarea, textarea.ks_inp'
    ).first();
  }

  // Navigation
  async goto() {
    await this.page.goto(getDashboardURL());
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
    await expect(this.newButton).toBeVisible({ timeout: 10000 });
  }

  // Bill creation actions
  async clickNewButton() {
    await this.newButton.click();
    await this.page.waitForTimeout(1000); // Wait for dropdown to appear
  }

  async createTaxBill() {
    // First click the New button to open the dropdown
    await this.page.waitForTimeout(1000);
    
    // Then click on Tax Bill option
    await this.taxBillOption.click();
    await this.page.waitForLoadState('networkidle');
  }

  async createCommercialBill() {
    // First click the New button to open the dropdown
    await this.page.waitForTimeout(1000);
    
    // Then click on Commercial Bill option
    await this.commercialBillOption.click();
    await this.page.waitForLoadState('networkidle');
  }

  async selectBulkUpload() {
    await this.bulkUploadOption.click();
    await this.page.waitForLoadState('networkidle');
  }

  async submitBillForm() {
    // This will be implemented once we see the actual bill creation form
    const submitButton = this.page.locator('button:has-text("Create"), button:has-text("Save"), button[type="submit"]');
    await submitButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  // Search and filter methods
  async searchBills(searchTerm: string) {
    await this.searchInput.clear();
    await this.searchInput.fill(searchTerm);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async filterByStatus(status: string) {
    await this.statusFilter.click();
    await this.page.locator(`option:has-text("${status}"), [role="option"]:has-text("${status}")`).click();
    await this.page.waitForLoadState('networkidle');
  }

  async filterByIssueDate(dateRange: string) {
    await this.issueDateFilter.click();
    await this.page.locator(`option:has-text("${dateRange}"), [role="option"]:has-text("${dateRange}")`).click();
    await this.page.waitForLoadState('networkidle');
  }

  // Validation methods
  async expectNewButtonVisible() {
    await expect(this.newButton).toBeVisible();
  }

  async expectBillsTableVisible() {
    await expect(this.billsTable).toBeVisible();
  }

  async expectBillCreated(billNumber: string) {
    const billRow = this.page.locator(`tr:has-text("${billNumber}")`);
    await expect(billRow).toBeVisible();
  }

  async expectBillInTable(billData: Partial<BillData>) {
    if (billData.billType) {
      const billTypeCell = this.page.locator(`td:has-text("${billData.billType}")`);
      await expect(billTypeCell).toBeVisible();
    }
    if (billData.customerName) {
      const customerCell = this.page.locator(`td:has-text("${billData.customerName}")`);
      await expect(customerCell).toBeVisible();
    }
  }

  async expectDropdownOptionsVisible() {
    await this.clickNewButton();
    await expect(this.taxBillOption).toBeVisible();
    await expect(this.commercialBillOption).toBeVisible();
    await expect(this.bulkUploadOption).toBeVisible();
  }

  async clickMakeRecurringButton() {
    await this.makeRecurringButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.makeRecurringButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickCustomerNameDropdown(customerName?: string) {
    await this.customerNameDropdown.waitFor({ state: 'visible', timeout: 10000 });
    await this.customerNameDropdown.click();
    await this.page.waitForTimeout(1000); // Wait for dropdown to open
    
    // If customer name is provided, filter the dropdown
    if (customerName) {
      await this.filterCustomerDropdown(customerName);
    }
  }

  async fillMemo(memo?: string) {
    await this.memoInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.memoInput.click();

    if (memo) {
      await this.memoInput.fill(memo);
    }
    console.log('✅ Memo filled');
  }

  async clickItemDropdown(testItem?: TestItem) {
    try {
      // Step 1: Click on the item name input field
      console.log('🔍 Step 1: Clicking on item name input field...');
      await this.itemDropdown.waitFor({ state: 'visible', timeout: 10000 });
      await this.itemDropdown.click();
      await this.page.waitForTimeout(500);
      
      // Step 2: If item name is provided, input it into the input box
      if (testItem) {
        console.log(`🔍 Step 2: Inputting '${testItem.name}' into input box...`);
        await this.itemDropdown.clear();
        await this.itemDropdown.fill(testItem.name);
        await this.page.waitForTimeout(2000); // Wait for dropdown to appear
        
        // Step 3: Select the item from the dropdown list
        console.log('🔍 Step 3: Selecting item from dropdown list...');
        await this.selectItemFromDropdown(testItem.name);

        // Step 4: Input the uom, qty, price
        console.log('🔍 Step 4: Inputting item details...');
        await this.filterItemInput(testItem);

        // Step 5: Click the create button
        console.log('🔍 Step 5: Clicking create button...');
        await this.createButton.click();
        await this.page.waitForLoadState('networkidle');

      }
    } catch (error) {
      console.log('❌ Error with item dropdown:', error.message);
      throw error;
    }
  }

  async filterCustomerDropdown(customerName: string) {
    try {
      // Wait for the dropdown to be fully open
      await this.page.waitForTimeout(500);
      
      // Look for an input field within the dropdown to type the customer name
      const dropdownInput = this.page.locator('input[placeholder*="Customer"], input[placeholder*="Search"], .ks-wb-input-tags input, [role="combobox"] input, [role="listbox"] input, input[type="text"]').first();
      
      if (await dropdownInput.isVisible({ timeout: 3000 })) {
        console.log(`🔍 Found dropdown input field, entering customer name: ${customerName}`);
        await dropdownInput.clear();
        await dropdownInput.fill(customerName);
        
        // Wait for search results to appear
        await this.page.waitForTimeout(2000);
        
        // Wait for dropdown options to be visible
        await this.waitForCustomerOptions(customerName);
        
        // Select the checkbox from dropdown results
        await this.selectCustomerCheckboxFromDropdown(customerName);
      } else {
        console.log(`⚠️ No dropdown input field found, trying keyboard input`);
        // If no input field found, try typing directly into the dropdown area
        await this.page.keyboard.type(customerName);
        await this.page.waitForTimeout(2000);
        
        // Wait for dropdown options and select checkbox
        await this.waitForCustomerOptions(customerName);
        await this.selectCustomerCheckboxFromDropdown(customerName);
      }
    } catch (error) {
      console.log(`❌ Error filtering customer dropdown for ${customerName}:`, error.message);
      throw error;
    }
  }

  async filterItemInput(testItem?: TestItem) {
    try {
      // Wait for the dropdown to be fully open
      await this.page.waitForTimeout(1000);
      
      const uomInput = this.page.locator('input[name="items.0.uom"]').first();
      const qtyInput = this.page.locator('input[name="items.0.qty_decimal"]').first();
      const priceInput = this.page.locator('input[name="items.0.price"]').first();
      const memoInput = this.page.locator('input[name="items.0.memo"]').first();

      if (testItem) {
        console.log('✅ Found uom input');
        await uomInput.clear();
        await uomInput.fill(testItem.uom);
  
        console.log('✅ Found qty input');
        await qtyInput.clear();
        await qtyInput.fill(testItem.qty);
  
        console.log('✅ Found price input');
        await priceInput.clear();
        await priceInput.fill(testItem.price);

        console.log('✅ Found memo input');
        await memoInput.clear();
        await memoInput.fill(testItem.memo);
      }
    } catch (error) {
      throw error;
    }
  }

  async waitForCustomerOptions(customerName: string) {
    // Wait for dropdown options to appear
    const customerOption = this.page.locator(`[role="option"]:has-text("${customerName}"), .customer-option:has-text("${customerName}"), [class*="option"]:has-text("${customerName}"), li:has-text("${customerName}"), div:has-text("${customerName}")`).first();
    
    try {
      await customerOption.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`✅ Customer options found for: ${customerName}`);
    } catch (error) {
      console.log(`⚠️ Customer options not found for: ${customerName}, checking for any dropdown options`);
      
      // Check if any dropdown options are visible
      const anyOption = this.page.locator('[role="option"], .customer-option, [class*="option"], li, div[class*="dropdown"]').first();
      if (await anyOption.isVisible({ timeout: 2000 })) {
        console.log(`✅ Found dropdown options, but not the specific customer`);
      } else {
        console.log(`❌ No dropdown options found at all`);
      }
    }
  }

  async selectCustomerCheckboxFromDropdown(customerName: string) {
    try {
      // Look for checkbox within the dropdown options
      const checkboxSelectors = [
        `input[type="checkbox"][name="payers"]:has-text("${customerName}")`,
        `label:has-text("${customerName}") input[type="checkbox"]`,
        `input[type="checkbox"][name="payers"]`,
        `[role="option"]:has-text("${customerName}") input[type="checkbox"]`,
        `.customer-option:has-text("${customerName}") input[type="checkbox"]`,
        `input[type="checkbox"]`
      ];

      for (const selector of checkboxSelectors) {
        try {
          const checkbox = this.page.locator(selector).first();
          if (await checkbox.isVisible({ timeout: 3000 })) {
            // Check if checkbox is not already checked
            const isChecked = await checkbox.isChecked();
            if (!isChecked) {
              await checkbox.check();
              console.log(`✅ Successfully checked customer checkbox using selector: ${selector}`);
            } else {
              console.log(`ℹ️ Customer checkbox is already checked`);
            }
            await this.page.waitForTimeout(500); // Wait for selection to complete
            
            // Dismiss the dropdown after checking
            await this.dismissCustomerDropdown();
            return;
          }
        } catch (error) {
          console.log(`⚠️ Checkbox selector ${selector} failed for customer: ${customerName}`);
        }
      }
      
      // If no checkbox found, try clicking on the customer option itself
      console.log(`⚠️ No checkbox found, trying to click on customer option`);
      await this.selectCustomerFromDropdown(customerName);
      
    } catch (error) {
      console.log(`❌ Error selecting customer checkbox for ${customerName}:`, error.message);
      throw error;
    }
  }

  async selectCustomerFromDropdown(customerName: string) {
    // Try multiple selectors to find and click the customer option
    const customerSelectors = [
      `[role="option"]:has-text("${customerName}")`,
      `.customer-option:has-text("${customerName}")`,
      `[class*="option"]:has-text("${customerName}")`,
      `li:has-text("${customerName}")`,
      `div:has-text("${customerName}")`,
      `span:has-text("${customerName}")`,
      `label:has-text("${customerName}")`
    ];

    for (const selector of customerSelectors) {
      try {
        const customerOption = this.page.locator(selector).first();
        if (await customerOption.isVisible({ timeout: 2000 })) {
          await customerOption.click();
          console.log(`✅ Successfully selected customer: ${customerName} using selector: ${selector}`);
          await this.page.waitForTimeout(500); // Wait for selection to complete
          
          // Dismiss the dropdown after selection
          await this.dismissCustomerDropdown();
          return;
        }
      } catch (error) {
        console.log(`⚠️ Selector ${selector} failed for customer: ${customerName}`);
      }
    }
    
    console.log(`❌ Could not select customer: ${customerName} with any selector`);
    throw new Error(`Customer selection failed for: ${customerName}`);
  }

  async dismissCustomerDropdown() {
    try {
      // First, check if the dropdown is actually visible
      const dropdownMenu = this.page.locator('.dropdown-menu.ks-wb-dropdown-menu.show, .dropdown-menu.show, [role="listbox"], [role="combobox"]').first();
      
      if (!(await dropdownMenu.isVisible({ timeout: 1000 }))) {
        console.log('ℹ️ Customer dropdown is not visible, no need to dismiss');
        return;
      }

      console.log('🔍 Attempting to dismiss customer dropdown...');
      
      // Try multiple ways to dismiss the dropdown
      const dismissMethods = [
        // Press Escape key (most common way to close dropdowns)
        // async () => {
        //   await this.page.keyboard.press('Escape');
        //   console.log('✅ Dismissed customer dropdown using Escape key');
        // },
        // // Click on the customer input field again to toggle dropdown
        // async () => {
        //   await this.customerNameDropdown.click();
        //   console.log('✅ Dismissed customer dropdown by clicking input field');
        // },
        // Click outside the dropdown area
        async () => {
          await this.page.mouse.click(0, 0);
          console.log('✅ Dismissed customer dropdown by clicking outside');
        },
        // Press Tab key to move focus away
        // async () => {
        //   await this.page.keyboard.press('Tab');
        //   console.log('✅ Dismissed customer dropdown using Tab key');
        // },
        // // Press Enter key
        // async () => {
        //   await this.page.keyboard.press('Enter');
        //   console.log('✅ Dismissed customer dropdown using Enter key');
        // },
        // // Click on a different form element to move focus
        // async () => {
        //   const otherInput = this.page.locator('input[type="text"], textarea, button').first();
        //   if (await otherInput.isVisible({ timeout: 1000 })) {
        //     await otherInput.click();
        //     console.log('✅ Dismissed customer dropdown by clicking another element');
        //   }
        // }
      ];

      for (const method of dismissMethods) {
        try {
          await method();
          await this.page.waitForTimeout(1000); // Wait longer for dropdown to close
          
          // Check if dropdown is still visible
          const dropdownStillVisible = await dropdownMenu.isVisible({ timeout: 1000 });
          if (!dropdownStillVisible) {
            console.log('✅ Customer dropdown successfully dismissed');
            return;
          } else {
            console.log('⚠️ Dropdown still visible, trying next method...');
          }
        } catch (error) {
          console.log(`⚠️ Dismiss method failed: ${error.message}`);
        }
      }
      
      console.log('⚠️ Could not dismiss customer dropdown with any method');
    } catch (error) {
      console.log(`❌ Error dismissing customer dropdown: ${error.message}`);
    }
  }

  async selectItemFromDropdown(itemName: string) {
    console.log(`🔍 Looking for item option: ${itemName}`);
    
    // Wait for dropdown to appear after typing
    await this.page.waitForTimeout(2000);
    
    // Simple approach: look for the item text and click it
    const itemOption = this.page.locator(`*:has-text("${itemName}")`).first();
    
    try {
      if (await itemOption.isVisible({ timeout: 3000 })) {
        console.log(`🎯 Found item option: ${itemName}`);
        await itemOption.click();
        console.log(`✅ Successfully selected item: ${itemName}`);
        await this.page.waitForTimeout(500);
        return;
      } else {
        console.log(`⚠️ Item option not visible: ${itemName}`);
        throw new Error(`Item option not found: ${itemName}`);
      }
    } catch (error) {
      console.log(`❌ Error selecting item: ${error.message}`);
      throw error;
    }
  }

  // Utility methods
  async getBillsCount(): Promise<number> {
    const rows = this.page.locator('tbody tr, .bill-row');
    return await rows.count();
  }

  async selectBillByNumber(billNumber: string) {
    const checkbox = this.page.locator(`tr:has-text("${billNumber}") input[type="checkbox"]`);
    await checkbox.check();
  }

  async deleteSelectedBills() {
    const deleteButton = this.page.locator('button:has-text("Delete"), button[aria-label*="delete"]');
    await deleteButton.click();
    
    // Handle confirmation dialog if it appears
    const confirmButton = this.page.locator('button:has-text("Confirm"), button:has-text("Delete"), button:has-text("Yes")');
    if (await confirmButton.isVisible()) {
      await confirmButton.click();
    }
    
    await this.page.waitForLoadState('networkidle');
  }

  async searchCustomerInBillForm(customerName: string) {
    try {
      // Wait for the bill creation dialog to be visible
      await this.page.waitForSelector('[role="dialog"]:has-text("New Tax Bill"), dialog:has-text("New Tax Bill")', { timeout: 10000 });
      
      // Find the customer name input field in the dialog using specific placeholder
      const customerNameInput = this.page.locator('input[placeholder="Enter Customer Name"], input[placeholder*="Customer Name"], label:has-text("Customer Name") input[type="text"]');
      
      await customerNameInput.waitFor({ state: 'visible', timeout: 5000 });
      
      // Clear and fill the customer name
      await customerNameInput.clear();
      await customerNameInput.fill(customerName);
      
      // Wait for search results to appear
      await this.page.waitForTimeout(1000);
      
      // Look for customer option in dropdown
      const customerOption = this.page.locator(`[role="option"]:has-text("${customerName}"), .customer-option:has-text("${customerName}"), [class*="option"]:has-text("${customerName}")`).first();
      if (await customerOption.isVisible({ timeout: 3000 })) {
        await customerOption.click();
        console.log(`✅ Successfully selected customer: ${customerName}`);
      } else {
        console.log(`⚠️ Customer option not found for: ${customerName}`);
      }
    } catch (error) {
      console.log(`❌ Error searching for customer ${customerName}:`, error.message);
      
      // Fallback: try different selectors for customer input
      const fallbackSelectors = [
        'textbox:has-text("Customer Name")',
        'input[placeholder*="Customer"]',
        '[data-testid*="customer"]',
        'textbox[name="Customer Name"]',
        'input[name="customer_name"]',
        '[aria-label*="Customer Name"]',
        '[aria-label*="Customer"]',
        'input[type="text"]',
        'textbox'
      ];
      
      for (const selector of fallbackSelectors) {
        try {
          const customerInput = this.page.locator(selector).first();
          if (await customerInput.isVisible({ timeout: 2000 })) {
            console.log(`✅ Found customer input using fallback selector: ${selector}`);
            await customerInput.clear();
            await customerInput.fill(customerName);
            break;
          }
        } catch (fallbackError) {
          console.log(`❌ Fallback selector ${selector} failed`);
        }
      }
    }
  }
}
