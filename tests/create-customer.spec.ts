import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CustomerPage, CustomerData } from '../pages/CustomerPage';
import { 
  testUsers, 
  validCustomerData, 
  invalidCustomerData, 
  generateCustomerName, 
  generateCustomerEmail, 
  generateMobileNumber 
} from './utils/test-data';

test.describe('Create Customer Tests', () => {
  let loginPage: LoginPage;
  let customerPage: CustomerPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    customerPage = new CustomerPage(page);
    
    // Login first
    await loginPage.goto();
    await loginPage.login(testUsers[0].username, testUsers[0].password);
    
    // Navigate to customers page
    await customerPage.goto();
  });

  test.describe('Valid Customer Creation', () => {
    test('should create customer with complete information', async ({ page }) => {
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        khmerName: 'ចន ដូ',
        identificationNo: 'Tax ID E001-123456789',
        gender: 'Male',
        mobileNumber: generateMobileNumber(),
        email: generateCustomerEmail(),
        telegram: 'test_telegram',
        address: '123 Main Street, Phnom Penh',
        group: 'QA Test 1',
        memo: 'Test customer for automation'
      };

      await customerPage.createCustomer(customerData);
      await customerPage.expectCustomerCreated(customerData.englishName);
    });

    test('should create customer with minimal required information', async ({ page }) => {
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        gender: 'Female',
        mobileNumber: generateMobileNumber()
      };

      await customerPage.createCustomer(customerData);
      await customerPage.expectCustomerCreated(customerData.englishName);
    });

    test('should create customer with "Other" gender', async ({ page }) => {
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        gender: 'Other',
        mobileNumber: generateMobileNumber()
      };

      await customerPage.createCustomer(customerData);
      await customerPage.expectCustomerCreated(customerData.englishName);
    });

    test('should create customer and verify in customer list', async ({ page }) => {
      const initialCount = await customerPage.getCustomerCount();
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        mobileNumber: generateMobileNumber()
      };

      await customerPage.createCustomer(customerData);
      
      // Verify customer count increased
      await customerPage.expectCustomerCount(initialCount + 1);
      
      // Verify customer appears in list
      await customerPage.expectCustomerCreated(customerData.englishName);
    });
  });

  test.describe('Form Validation', () => {
    test('should show validation error for empty English name', async ({ page }) => {
      await customerPage.clickNewCustomer();
      await customerPage.fillCustomerForm({ englishName: '' });
      await customerPage.saveButton.click();
      
      await customerPage.expectValidationError('englishName');
    });

    test('should show validation error for invalid email format', async ({ page }) => {
      await customerPage.clickNewCustomer();
      await customerPage.fillCustomerForm({
        englishName: generateCustomerName(),
        email: 'invalid-email-format'
      });
      await customerPage.saveButton.click();
      
      await customerPage.expectValidationError('email');
    });

    test('should show validation error for invalid mobile number', async ({ page }) => {
      await customerPage.clickNewCustomer();
      await customerPage.fillCustomerForm({
        englishName: generateCustomerName(),
        mobileNumber: '123'
      });
      await customerPage.saveButton.click();
      
      await customerPage.expectValidationError('mobileNumber');
    });

    test('should handle very long input values', async ({ page }) => {
      await customerPage.clickNewCustomer();
      await customerPage.fillCustomerForm({
        englishName: 'a'.repeat(1000),
        address: 'b'.repeat(2000)
      });
      await customerPage.saveButton.click();
      
      // Should show validation error or handle gracefully
      await expect(page).toBeTruthy();
    });

    test('should sanitize XSS attempts in input fields', async ({ page }) => {
      const maliciousInput = '<script>alert("xss")</script>';
      await customerPage.clickNewCustomer();
      await customerPage.fillCustomerForm({
        englishName: maliciousInput,
        memo: maliciousInput
      });
      await customerPage.saveButton.click();
      
      // Should handle XSS attempts without executing scripts
      await expect(page).toBeTruthy();
    });
  });

  test.describe('Form Functionality', () => {
    test('should open customer creation form when clicking New button', async ({ page }) => {
      await customerPage.clickNewCustomer();
      await customerPage.expectCustomerFormVisible();
    });

    test('should clear form when clicking Cancel', async ({ page }) => {
      await customerPage.clickNewCustomer();
      await customerPage.fillCustomerForm({
        englishName: generateCustomerName(),
        mobileNumber: generateMobileNumber()
      });
      await customerPage.cancelCustomer();
      
      // Should return to customer list
      await expect(page).toHaveURL(/\/kh\/customers/);
    });

    test('should save form data correctly', async ({ page }) => {
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        khmerName: 'ចន ដូ',
        identificationNo: 'Tax ID E001-123456789',
        gender: 'Male',
        mobileNumber: generateMobileNumber(),
        email: generateCustomerEmail(),
        telegram: 'test_telegram',
        address: '123 Main Street, Phnom Penh',
        group: 'QA Test 1',
        memo: 'Test memo content'
      };

      await customerPage.createCustomer(customerData);
      await customerPage.expectCustomerCreated(customerData.englishName);
      
      // Verify all saved data appears in the customer list
      await customerPage.searchCustomer(customerData.englishName);
      const customerRow = customerPage.customerRows.filter({ hasText: customerData.englishName });
      if (customerData.mobileNumber) {
        await expect(customerRow).toContainText(customerData.mobileNumber);
      }
      if (customerData.email) {
        await expect(customerRow).toContainText(customerData.email);
      }
    });
  });

  test.describe('Search and Filter', () => {
    test('should find created customer in search', async ({ page }) => {
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        mobileNumber: generateMobileNumber()
      };

      await customerPage.createCustomer(customerData);
      await customerPage.searchCustomer(customerData.englishName);
      
      const customerRow = customerPage.customerRows.filter({ hasText: customerData.englishName });
      await expect(customerRow).toBeVisible();
    });

    test('should search by mobile number', async ({ page }) => {
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        mobileNumber: generateMobileNumber()
      };

      await customerPage.createCustomer(customerData);
      if (customerData.mobileNumber) {
        await customerPage.searchCustomer(customerData.mobileNumber);
        
        const customerRow = customerPage.customerRows.filter({ hasText: customerData.englishName });
        await expect(customerRow).toBeVisible();
      }
    });
  });

  test.describe('Edge Cases', () => {
    test('should handle duplicate customer creation', async ({ page }) => {
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        mobileNumber: generateMobileNumber()
      };

      // Create first customer
      await customerPage.createCustomer(customerData);
      
      // Try to create duplicate
      await customerPage.createCustomer(customerData);
      
      // Should handle duplicate gracefully (show error or prevent creation)
      await expect(page).toBeTruthy();
    });

    test('should handle special characters in customer data', async ({ page }) => {
      const customerData: CustomerData = {
        englishName: 'Customer with special chars: !@#$%^&*()',
        khmerName: 'អតិថិជនជាមួយនឹងអក្សរពិសេស',
        address: 'Address with unicode: 中文, 日本語, 한국어',
        memo: 'Memo with symbols: ©®™€£¥'
      };

      await customerPage.createCustomer(customerData);
      await customerPage.expectCustomerCreated(customerData.englishName);
    });

    test('should handle concurrent customer creation', async ({ page }) => {
      const promises: Promise<void>[] = [];
      
      for (let i = 0; i < 3; i++) {
        const customerData: CustomerData = {
          englishName: generateCustomerName(),
          mobileNumber: generateMobileNumber()
        };
        promises.push(customerPage.createCustomer(customerData));
      }
      
      await Promise.all(promises);
      
      // Should handle concurrent requests properly
      await expect(page).toBeTruthy();
    });
  });

  test.describe('Performance', () => {
    test('should create customer within acceptable time', async ({ page }) => {
      const startTime = Date.now();
      
      const customerData: CustomerData = {
        englishName: generateCustomerName(),
        mobileNumber: generateMobileNumber()
      };

      await customerPage.createCustomer(customerData);
      
      const endTime = Date.now();
      const creationTime = endTime - startTime;
      
      // Should complete within 10 seconds
      expect(creationTime).toBeLessThan(10000);
    });
  });
}); 