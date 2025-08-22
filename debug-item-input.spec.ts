import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { BillPage } from './pages/BillPage';
import { testUsers } from './tests/utils/test-data';

test.describe('Debug Item Input', () => {
  let loginPage: LoginPage;
  let billPage: BillPage;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    loginPage = new LoginPage(page);
    billPage = new BillPage(page);
    
    // Login
    console.log('🔐 Logging in...');
    await loginPage.goto();
    await loginPage.login(testUsers[0].username, testUsers[0].password);
    await page.waitForURL(/\/kh\/bills/);
    console.log('✅ Login completed');
  });

  test('should debug item input locator', async ({ page }) => {
    console.log('🔍 Starting item input debug...');
    
    // Create tax bill to get to the form
    await billPage.createTaxBill();
    await page.waitForLoadState('networkidle');
    
    // Wait for form to be visible
    await page.waitForSelector('[role="dialog"]:has-text("New Tax Bill")', { timeout: 10000 });
    console.log('✅ Tax bill form opened');
    
    // Try different locators for item input
    const locators = [
      'input[name="items.0.name"]',
      'input[placeholder=" Item Name"]',
      'input[placeholder*="Item"]',
      'input[class*="item_name_inp"]',
      'input[type="text"]',
      'input'
    ];
    
    for (const locator of locators) {
      try {
        console.log(`🔍 Trying locator: ${locator}`);
        const element = page.locator(locator);
        const count = await element.count();
        console.log(`   Found ${count} elements`);
        
        if (count > 0) {
          const firstElement = element.first();
          const isVisible = await firstElement.isVisible();
          console.log(`   First element visible: ${isVisible}`);
          
          if (isVisible) {
            const placeholder = await firstElement.getAttribute('placeholder');
            const name = await firstElement.getAttribute('name');
            const className = await firstElement.getAttribute('class');
            console.log(`   Placeholder: "${placeholder}"`);
            console.log(`   Name: "${name}"`);
            console.log(`   Class: "${className}"`);
            
            // Try to fill it
            console.log(`   Attempting to fill with "AI Generated"...`);
            await firstElement.clear();
            await firstElement.fill('AI Generated');
            console.log(`   ✅ Successfully filled input`);
            
            // Wait for dropdown
            await page.waitForTimeout(2000);
            
            // Look for dropdown options
            const dropdownOptions = page.locator('[role="option"], li, div, a, span');
            const optionCount = await dropdownOptions.count();
            console.log(`   Found ${optionCount} dropdown options`);
            
            if (optionCount > 0) {
              // Show first few options
              for (let i = 0; i < Math.min(optionCount, 5); i++) {
                const text = await dropdownOptions.nth(i).textContent();
                console.log(`     Option ${i + 1}: "${text?.trim()}"`);
              }
              
              // Try to click first option
              const firstOption = dropdownOptions.first();
              await firstOption.click();
              console.log(`   ✅ Clicked first option`);
              break;
            }
          }
        }
      } catch (error) {
        console.log(`   ❌ Error with locator ${locator}: ${error.message}`);
      }
    }
    
    console.log('🔍 Debug completed');
  });
});
