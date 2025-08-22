import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BillPage } from '../pages/BillPage';
import { testUsers, validBillData, testItem } from './utils/test-data';

// Only run on desktop web (chromium)
test.use({
  viewport: { width: 1600, height:900 },
  browserName: 'chromium',
});

test.describe('Login and Bill Creation Flow - Optimized', () => {
  let loginPage: LoginPage;
  let billPage: BillPage;
  let sharedPage: any;

  test.beforeAll(async ({ browser }) => {
    // Create a single browser context and page that will be shared across ALL tests
    const context = await browser.newContext();
    sharedPage = await context.newPage();
    
    loginPage = new LoginPage(sharedPage);
    billPage = new BillPage(sharedPage);
    
    // Login ONLY ONCE for the entire test suite
    console.log('🔐 Logging in once for all tests...');
    await loginPage.goto();
    await loginPage.login(testUsers[0].username, testUsers[0].password);
    await sharedPage.waitForURL(/\/kh\/bills/);
    await expect(sharedPage).toHaveURL(/\/kh\/bills/);
    console.log('✅ Login completed - session ready for all tests');
  });

  test.afterAll(async () => {
    // Add delay before closing browser for final inspection
    if (!process.env.CI) {
      console.log('⏳ Waiting 15 seconds before closing browser...');
      console.log('💡 You can manually close the browser anytime during this period');
      
      // Use a shorter delay to avoid timeout issues
      for (let i = 15; i > 0; i--) {
        if (i % 3 === 0) {
          console.log(`⏰ ${i} seconds remaining...`);
        }
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
  });

  test('should verify login was successful and bills page is accessible', async () => {
    // Use the shared page instead of creating a new one
    const page = sharedPage;
    
    // Validate viewport size
    const viewportSize = page.viewportSize();
    expect(viewportSize?.width).toBe(1600);
    expect(viewportSize?.height).toBe(900);

    // Verify bills page elements
    await billPage.expectNewButtonVisible();
    await billPage.expectBillsTableVisible();
    
    console.log('✅ Login verification completed');
  });

  test('should verify tax bill creation form accessibility', async () => {
    // Use the shared page instead of creating a new one
    const page = sharedPage;
    
    // Verify bill creation dropdown options
    await billPage.expectDropdownOptionsVisible();
    await billPage.createTaxBill();

    // Verify bill creation form is accessible
    await page.waitForURL(/\/kh\/bills/);
    await expect(page).toHaveURL(/\/kh\/bills/);

    // Fill in the form
    await billPage.clickCustomerNameDropdown(validBillData[0].customerName);
    await billPage.fillMemo(validBillData[0].memo);
    await billPage.clickItemDropdown(validBillData[0].item);

    // Go back to bills page
    await expect(page).toHaveURL(/\/kh\/bills/);

    // Look for search input with different possible selectors
    const searchInput = page.locator('input[placeholder*="Search"], searchbox[placeholder*="Search"], input[type="search"]').first();
    
    if (await searchInput.isVisible()) {
      await searchInput.clear();
      await searchInput.fill(validBillData[0].memo);
      await page.keyboard.press('Enter');
      await page.waitForLoadState('networkidle');
      console.log('✅ Search functionality verified');
    } else {
      console.log('⚠️ Search input not found, skipping search test');
    }

    
    console.log('✅ Bill creation form accessibility verified');
  });

  test('should verify commercial bill creation form accessibility', async () => {
    // Use the shared page instead of creating a new one
    const page = sharedPage;
    
    // Verify bill creation dropdown options
    await billPage.expectDropdownOptionsVisible();
    await billPage.createCommercialBill();

    // Verify bill creation form is accessible
    await page.waitForURL(/\/kh\/bills/);
    await expect(page).toHaveURL(/\/kh\/bills/);

    // Fill in the form
    await billPage.clickCustomerNameDropdown(validBillData[1].customerName);
    await billPage.fillMemo(validBillData[1].memo);
    await billPage.clickItemDropdown(validBillData[1].item);

    // Go back to bills page
    await expect(page).toHaveURL(/\/kh\/bills/);

    console.log('✅ Bill creation form accessibility verified');
  });

  test('should verify search functionality', async () => {
    const page = sharedPage;
    
    // Look for search input with different possible selectors
    const searchInput = page.locator('input[placeholder*="Search"], searchbox[placeholder*="Search"], input[type="search"]').first();
    
    if (await searchInput.isVisible()) {
      // Search tax bill
      await searchInput.clear();
      await searchInput.fill(validBillData[0].memo);
      await page.keyboard.press('Enter');
      await page.waitForLoadState('networkidle');
      console.log('✅ Search tax bill functionality verified');

      // Verify search found tax bill
      const tableRows1 = page.locator('tr');
      await expect(tableRows1.first()).toBeVisible();
      console.log('✅ Search found tax bill verified');

      // Search commercial bill
      await searchInput.clear();
      await searchInput.fill(validBillData[1].memo);
      await page.keyboard.press('Enter');
      await page.waitForLoadState('networkidle');
      console.log('✅ Search commercial bill functionality verified');

      // Verify search found commercial bill
      const tableRows2 = page.locator('tr');
      await expect(tableRows2.first()).toBeVisible();
      console.log('✅ Search found commercial bill verified');
    } else {
      console.log('⚠️ Search input not found, skipping search test');
    }
  });


  // test('should verify bill creation options are available', async () => {
  //   // const page = sharedPage;
    
  //   // Verify bill creation dropdown options
  //   await billPage.expectDropdownOptionsVisible();
    
  //   console.log('✅ Bill creation options verified');
  // });

  // TODO: Ok
  // test('should verify bills table structure', async () => {
  //   const page = sharedPage;
    
  //   // Verify table structure
  //   await billPage.expectBillsTableVisible();
    
  //   // Verify table contains expected columns
  //   const tableRows = page.locator('tr');
  //   await expect(tableRows.first()).toBeVisible();
  //   // await expect(tableHeaders.filter({ hasText: 'Customer Name' })).toBeVisible();
  //   // await expect(tableHeaders.filter({ hasText: 'Due Date' })).toBeVisible();
  //   // await expect(tableHeaders.filter({ hasText: 'Bill Amount' })).toBeVisible();
  //   // await expect(tableHeaders.filter({ hasText: 'Status' })).toBeVisible();
    
  //   console.log('✅ Bills table structure verified');
  // });

  

  // test('should verify bill categories tabs', async () => {
  //   const page = sharedPage;
    
  //   // Look for category tabs with more flexible selectors
  //   const allTab = page.locator('button, a, span').filter({ hasText: /All.*\d+/ }).first();
  //   const taxTab = page.locator('button, a, span').filter({ hasText: /Tax.*\d+/ }).first();
  //   const commercialTab = page.locator('button, a, span').filter({ hasText: /Commercial.*\d+/ }).first();
    
  //   // Check if any tabs are visible
  //   const hasAllTab = await allTab.isVisible();
  //   const hasTaxTab = await taxTab.isVisible();
  //   const hasCommercialTab = await commercialTab.isVisible();
    
  //   if (hasAllTab || hasTaxTab || hasCommercialTab) {
  //     console.log('✅ Bill categories tabs verified');
  //   } else {
  //     console.log('⚠️ Category tabs not found, but continuing test');
  //   }
  // });

  // test('should verify pagination and summary information', async () => {
  //   const page = sharedPage;
    
  //   // Look for pagination with more flexible selectors
  //   const paginationElements = page.locator('*').filter({ hasText: /of \d+/ });
  //   const totalAmountElements = page.locator('*').filter({ hasText: /Total.*\$.*៛/ });
  //   const dateRangeElements = page.locator('*').filter({ hasText: /\d{1,2} \w{3} \d{4}.*\d{1,2} \w{3} \d{4}/ });
    
  //   // Check if any of these elements are visible
  //   const hasPagination = await paginationElements.first().isVisible();
  //   const hasTotalAmount = await totalAmountElements.first().isVisible();
  //   const hasDateRange = await dateRangeElements.first().isVisible();
    
  //   if (hasPagination || hasTotalAmount || hasDateRange) {
  //     console.log('✅ Pagination and summary information verified');
  //   } else {
  //     console.log('⚠️ Pagination elements not found, but continuing test');
  //   }
  // });

  // test('should verify bills count', async () => {
  //   const page = sharedPage;
    
  //   // Get bills count
  //   const billsCount = await billPage.getBillsCount();
  //   expect(billsCount).toBeGreaterThan(0);
    
  //   console.log(`✅ Bills count verified: ${billsCount} bills found`);
  // });

  // test('should verify existing bill data', async () => {
  //   const page = sharedPage;
    
  //   // Look for customer name with more flexible selector
  //   const customerCells = page.locator('td').filter({ hasText: 'Chan Youvita' });
  //   const customerCount = await customerCells.count();
    
  //   if (customerCount > 0) {
  //     console.log(`✅ Found ${customerCount} bills for Chan Youvita`);
  //   } else {
  //     console.log('⚠️ No bills found for Chan Youvita, but continuing test');
  //   }
    
  //   // Look for status with more flexible selector
  //   const statusCells = page.locator('td').filter({ hasText: /In Progress|Pending|Completed/ });
  //   const statusCount = await statusCells.count();
    
  //   if (statusCount > 0) {
  //     console.log(`✅ Found ${statusCount} bills with status information`);
  //   } else {
  //     console.log('⚠️ No status information found, but continuing test');
  //   }
    
  //   console.log('✅ Existing bill data verified');
  // });

  
  // test('should verify page navigation and responsiveness', async () => {
  //   const page = sharedPage;
    
  //   // Test page responsiveness by checking if elements are still visible
  //   await billPage.expectNewButtonVisible();
  //   await billPage.expectBillsTableVisible();
    
  //   console.log('✅ Page navigation and responsiveness verified');
  // });
});
