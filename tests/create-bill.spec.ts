import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BillPage, BillData } from '../pages/BillPage';
import { 
  testUsers, 
  validBillData, 
  invalidBillData,
  generateBillNumber,
  generateBillAmount,
  generateFutureDate,
  generatePastDate
} from './utils/test-data';

// Only run on desktop web (chromium)
test.use({
  viewport: { width: 1280, height: 720 },
  browserName: 'chromium',
});

test.describe('Bill Creation Flow', () => {
  let loginPage: LoginPage;
  let billPage: BillPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    billPage = new BillPage(page);

    // Ensure every test starts from the Bills dashboard
    await loginPage.goto();
    await loginPage.login(testUsers[0].username, testUsers[0].password);
    await page.waitForURL(/\/kh\/bills/);
    await expect(page).toHaveURL(/\/kh\/bills/);
  });

  test('should login successfully and navigate to bills page', async ({ page }) => {
    // Validate viewport size
    const viewportSize = page.viewportSize();
    expect(viewportSize?.width).toBe(1280);
    expect(viewportSize?.height).toBe(720);

    // Verify bills page elements
    await billPage.expectNewButtonVisible();
    await billPage.expectBillsTableVisible();
  });

  // test('should display all bill creation options in dropdown', async ({ page }) => {
  //   // Step 2: Verify dropdown options
  //   await billPage.expectDropdownOptionsVisible();
  // });

  // test('should create a tax bill successfully', async ({ page }) => {
  //   // Step 2: Create tax bill
  //   await billPage.createTaxBill();
  //   // Step 3: Verify we're on the tax bill creation form
  //   await expect(page).toHaveURL(/\/kh\/bills\/create/);
  // });

  // test('should create a commercial bill successfully', async ({ page }) => {
  //   // Step 2: Create commercial bill
  //   await billPage.createCommercialBill();
  //   // Step 3: Verify we're on the commercial bill creation form
  //   await expect(page).toHaveURL(/\/kh\/bills\/create/);
  // });

  // test('should access bulk upload functionality', async ({ page }) => {
  //   // Step 2: Access bulk upload
  //   await billPage.selectBulkUpload();
  //   // Step 3: Verify we're on the bulk upload page
  //   await expect(page).toHaveURL(/\/kh\/bills\/bulk-upload/);
  // });

  // test('should search bills by customer name', async ({ page }) => {
  //   // Step 2: Search for bills by customer name
  //   await billPage.searchBills('Chan Youvita');
  //   // Step 3: Verify search results contain the customer name
  //   await billPage.expectBillInTable({ customerName: 'Chan Youvita' });
  // });

  // test('should filter bills by status', async ({ page }) => {
  //   // Step 2: Filter by "In Progress" status
  //   await billPage.filterByStatus('In Progress');
  //   // Step 3: Verify filtered results
  //   // This will be implemented once we see the actual filter behavior
  // });

  // test('should filter bills by issue date', async ({ page }) => {
  //   // Step 2: Filter by issue date
  //   await billPage.filterByIssueDate('Last 30 days');
  //   // Step 3: Verify filtered results
  //   // This will be implemented once we see the actual filter behavior
  // });

  // test('should create multiple bills of different types', async ({ page }) => {
  //   // Step 2: Create tax bill
  //   await billPage.createTaxBill();
  //   await expect(page).toHaveURL(/\/kh\/bills\/create/);
  //   // Navigate back to bills list
  //   await page.goBack();
  //   await page.waitForURL(/\/kh\/bills/);
  //   // Step 3: Create commercial bill
  //   await billPage.createCommercialBill();
  //   await expect(page).toHaveURL(/\/kh\/bills\/create/);
  // });

  // test('should verify bill table structure and data', async ({ page }) => {
  //   // Step 2: Verify table structure
  //   await billPage.expectBillsTableVisible();
  //   // Step 3: Verify table contains expected columns
  //   const tableHeaders = page.locator('th, .table-header');
  //   await expect(tableHeaders.filter({ hasText: 'Bill No.' })).toBeVisible();
  //   await expect(tableHeaders.filter({ hasText: 'Customer Name' })).toBeVisible();
  //   await expect(tableHeaders.filter({ hasText: 'Due Date' })).toBeVisible();
  //   await expect(tableHeaders.filter({ hasText: 'Bill Amount' })).toBeVisible();
  //   await expect(tableHeaders.filter({ hasText: 'Received' })).toBeVisible();
  //   await expect(tableHeaders.filter({ hasText: 'Remaining' })).toBeVisible();
  //   await expect(tableHeaders.filter({ hasText: 'Status' })).toBeVisible();
  // });

  // test('should verify bill categories tabs', async ({ page }) => {
  //   // Step 2: Verify category tabs exist
  //   const allTab = page.locator('text=All 279');
  //   const taxTab = page.locator('text=Tax 104');
  //   const commercialTab = page.locator('text=Commercial 175');
  //   await expect(allTab).toBeVisible();
  //   await expect(taxTab).toBeVisible();
  //   await expect(commercialTab).toBeVisible();
  // });

  // test('should test bill creation with valid data', async ({ page }) => {
  //   // Step 2: Test with each valid bill data
  //   for (const billData of validBillData) {
  //     if (billData.billType === 'Tax Bill') {
  //       await billPage.createTaxBill();
  //     } else {
  //       await billPage.createCommercialBill();
  //     }
  //     await expect(page).toHaveURL(/\/kh\/bills\/create/);
  //     await billPage.fillBillForm(billData);
  //     // Navigate back to bills list for next iteration
  //     await page.goBack();
  //     await page.waitForURL(/\/kh\/bills/);
  //   }
  // });

  // test('should verify date range picker functionality', async ({ page }) => {
  //   // Step 2: Verify date range picker is visible
  //   const dateRangePicker = page.locator('input[type="date"], .date-range-picker');
  //   await expect(dateRangePicker).toBeVisible();
  //   // Step 3: Verify current date range is displayed
  //   const dateRangeText = page.locator('text=18 Jul 2025 — 18 Aug 2025');
  //   await expect(dateRangeText).toBeVisible();
  // });

  // test('should verify view toggle functionality', async ({ page }) => {
  //   // Step 2: Verify view toggle button is visible
  //   await expect(billPage.viewToggleButton).toBeVisible();
  //   // Step 3: Click view toggle and verify it works
  //   await billPage.viewToggleButton.click();
  //   await page.waitForTimeout(1000); // Wait for view change
  // });

  // test('should verify bills count and pagination', async ({ page }) => {
  //   // Step 2: Get bills count
  //   const billsCount = await billPage.getBillsCount();
  //   expect(billsCount).toBeGreaterThan(0);
  //   // Step 3: Verify pagination controls if they exist
  //   const paginationControls = page.locator('.pagination, [role="navigation"]');
  //   if (await paginationControls.isVisible()) {
  //     await expect(paginationControls).toBeVisible();
  //   }
  // });
});
