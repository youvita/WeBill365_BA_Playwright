# WeBill365 Login Page Test Suite

A comprehensive Playwright test suite for the WeBill365 login page following industry best practices.

## 🚀 Features

- **Comprehensive Test Coverage**: UI elements, form validation, security, accessibility, and mobile responsiveness
- **Page Object Model**: Clean, maintainable test structure
- **Cross-browser Testing**: Chrome, Firefox, Safari, and mobile browsers
- **Security Testing**: Password security, brute force protection, input validation
- **Accessibility Testing**: ARIA labels, keyboard navigation, screen reader support
- **Mobile Testing**: Touch interactions, responsive design, mobile performance
- **Performance Testing**: Load time measurements, concurrent user simulation
- **Data-Driven Testing**: Multiple test scenarios with reusable test data
- **Environment Configuration**: Easy switching between different environments (dev, staging, test, production)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd webill365_ba_playwright
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npx playwright install
   ```

## 🏃‍♂️ Running Tests

### Environment Configuration

The test suite supports multiple environments that can be easily switched:

- **Test**: `https://test-ba.webill365.com` (default)
- **Production**: `https://ba.webill365.com`

### Basic Test Execution

```bash
# Run all tests (default: test environment)
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests with UI mode
npm run test:ui

# Show test report
npm run test:report
```

### Running Tests Against Different Environments

```bash
# Development environment
npm run test:dev
npm run test:dev:headed

# Staging environment
npm run test:staging
npm run test:staging:headed

# Test environment (default)
npm run test:test
npm run test:test:headed

# Production environment
npm run test:prod
npm run test:prod:headed
```

### Using Environment Variables

You can also set the environment using the `TEST_ENV` environment variable:

```bash
# Set environment variable and run tests
TEST_ENV=development npx playwright test
TEST_ENV=staging npx playwright test --headed
TEST_ENV=production npx playwright test --project=chromium
```

### Running Specific Test Suites

```bash
# Run only login functionality tests
npx playwright test login.spec.ts

# Run only security tests
npx playwright test login-security.spec.ts

# Run only mobile tests
npx playwright test login-mobile.spec.ts

# Run tests on specific browser
npx playwright test --project=chromium

# Run tests on mobile devices
npx playwright test --project="Mobile Chrome"
```

### Running Tests in Parallel

```bash
# Run tests in parallel (default)
npx playwright test

# Run tests sequentially
npx playwright test --workers=1
```

## 📁 Project Structure

```
webill365_ba_playwright/
├── config/
│   └── environments.ts      # Environment configuration
├── pages/
│   └── LoginPage.ts         # Page Object Model for login page
├── tests/
│   ├── login.spec.ts        # Main login functionality tests
│   ├── login-security.spec.ts # Security-focused tests
│   ├── login-mobile.spec.ts # Mobile responsiveness tests
│   ├── debug.spec.ts        # Debug test for troubleshooting
│   └── utils/
│       └── test-data.ts     # Test data and utilities
├── playwright.config.ts     # Playwright configuration
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🧪 Test Categories

### 1. **UI and Functionality Tests** (`login.spec.ts`)
- Page load and navigation
- Form validation
- Password visibility toggle
- Navigation links (Create Account, Reset Password)
- Accessibility features
- Performance metrics
- Error handling
- Cross-browser compatibility

### 2. **Security Tests** (`login-security.spec.ts`)
- Password masking and security
- Brute force protection
- Session management
- Input validation and sanitization
- HTTPS and security headers
- CSRF protection

### 3. **Mobile Tests** (`login-mobile.spec.ts`)
- Mobile responsiveness
- Touch interactions
- Mobile keyboard handling
- Mobile navigation
- Mobile performance
- Mobile accessibility

## 🎯 Best Practices Implemented

### **Page Object Model (POM)**
- Encapsulates page elements and actions
- Promotes code reusability and maintainability
- Separates test logic from page interactions

### **Environment Configuration**
- Centralized environment management
- Easy switching between environments
- Environment-specific URLs and paths
- Clear environment information display

### **Test Data Management**
- Centralized test data in `test-data.ts`
- Reusable test scenarios and edge cases
- Helper functions for generating test data

### **Comprehensive Test Coverage**
- **Happy Path**: Valid login scenarios
- **Negative Testing**: Invalid credentials, edge cases
- **Security Testing**: Vulnerability assessments
- **Accessibility Testing**: WCAG compliance
- **Performance Testing**: Load time and responsiveness
- **Mobile Testing**: Cross-device compatibility

### **Error Handling and Validation**
- Proper error message verification
- Form validation testing
- Network error handling
- Graceful degradation testing

### **Cross-Browser Testing**
- Multiple browser support (Chrome, Firefox, Safari)
- Mobile browser testing
- Consistent behavior across platforms

## 🔧 Configuration

### Environment Configuration (`config/environments.ts`)

```typescript
export const environments: Record<string, EnvironmentConfig> = {
  development: {
    name: 'Development',
    baseURL: 'https://dev-ba.webill365.com',
    loginPath: '/kh/login',
    dashboardPath: '/kh/bills',
    description: 'Development environment for testing'
  },
  test: {
    name: 'Test',
    baseURL: 'https://test-ba.webill365.com',
    loginPath: '/kh/login',
    dashboardPath: '/kh/bills',
    description: 'Test environment for QA testing'
  },
  // ... other environments
};
```

### Playwright Configuration (`playwright.config.ts`)

```typescript
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: getCurrentEnvironment().baseURL,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
  ],
});
```

## 📊 Test Reports

After running tests, you can view detailed reports:

```bash
# Open HTML report
npx playwright show-report

# Generate JUnit XML report (for CI/CD)
npx playwright test --reporter=junit
```

## 🚀 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test-development:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test:dev
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report-dev
          path: playwright-report/
          retention-days: 30

  test-staging:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test:staging
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report-staging
          path: playwright-report/
          retention-days: 30
```

## 🔍 Debugging Tests

### Debug Mode
```bash
npx playwright test --debug
```

### UI Mode
```bash
npx playwright test --ui
```

### Trace Viewer
```bash
npx playwright show-trace trace.zip
```

### Environment Debug
```bash
# Run debug test to see environment info
npx playwright test debug.spec.ts
```

## 📝 Writing New Tests

### Adding New Test Cases

1. **Create test in appropriate spec file**:
   ```typescript
   test('should handle new scenario', async ({ page }) => {
     const loginPage = new LoginPage(page);
     await loginPage.goto();
     // Test implementation
   });
   ```

2. **Add test data to `test-data.ts`**:
   ```typescript
   export const newTestScenario: TestScenario = {
     name: 'New Test Case',
     username: 'testuser',
     password: 'testpass',
     expectedResult: 'success',
     description: 'Description of the test case'
   };
   ```

3. **Update LoginPage class if needed**:
   ```typescript
   async newMethod() {
     // Implementation
   }
   ```

### Best Practices for New Tests

- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)
- Use data-driven testing for multiple scenarios
- Include both positive and negative test cases
- Test edge cases and error conditions
- Ensure tests are independent and can run in any order

## 🐛 Troubleshooting

### Common Issues

1. **Tests failing due to timing**:
   - Add explicit waits: `await page.waitForSelector()`
   - Use `waitForLoadState()` for page loads
   - Increase timeouts in configuration

2. **Element not found**:
   - Check if selectors are correct
   - Verify element is visible before interaction
   - Use `page.waitForSelector()` for dynamic content

3. **Cross-browser issues**:
   - Test on specific browsers: `--project=chromium`
   - Check browser-specific selectors
   - Verify CSS compatibility

4. **Environment issues**:
   - Check environment configuration in `config/environments.ts`
   - Verify `TEST_ENV` environment variable is set correctly
   - Run debug test to see current environment info

### Getting Help

- Check Playwright documentation: https://playwright.dev/
- Review test reports for detailed error information
- Use debug mode to step through tests
- Check browser developer tools for element inspection

## 📈 Performance Monitoring

The test suite includes performance monitoring:

```bash
# Run performance tests
npx playwright test --grep "Performance"

# Monitor load times
npx playwright test --grep "should load within"
```

## 🔒 Security Considerations

- Never commit real credentials to version control
- Use environment variables for sensitive data
- Run security tests in isolated environments
- Regularly update dependencies for security patches

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Note**: This test suite is designed for the WeBill365 login page. The environment configuration allows easy switching between different environments (development, staging, test, production) by setting the `TEST_ENV` environment variable or using the provided npm scripts. 