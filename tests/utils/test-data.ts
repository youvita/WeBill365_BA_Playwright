export interface TestUser {
  username: string;
  password: string;
  description: string;
}

export interface TestScenario {
  name: string;
  username: string;
  password: string;
  expectedResult: 'success' | 'failure' | 'validation_error';
  description: string;
}

export interface TestItem {
  name: string;
  uom: string;
  qty: string;
  price: string;
  memo: string;
}

// Test users for different scenarios
export const testUsers: TestUser[] = [
  {
    username: '070922049',
    password: 'Youvita02@',
    description: 'UAT test user'
  },
  {
    username: '087322208',
    password: 'PO Account !@#',
    description: 'Production test user'
  }
];

// Invalid credentials for negative testing
export const invalidCredentials: TestUser[] = [
  {
    username: 'invaliduser',
    password: 'wrongpassword',
    description: 'Completely invalid credentials'
  },
  {
    username: '070922049',
    password: 'wrongpassword',
    description: 'Valid username, wrong password'
  },
  {
    username: 'invaliduser',
    password: 'Youvita02@',
    description: 'Wrong username, valid password'
  }
];

export const testItem: TestItem[] = [
  {
    name: 'AI Generated',
    uom: 'Test UOM',
    qty: '1',
    price: '1.00',
    memo: 'Test item for automation'
  }
]

// Edge cases for input validation
export const edgeCaseInputs: TestScenario[] = [
  {
    name: 'Empty username',
    username: '',
    password: 'somepassword',
    expectedResult: 'validation_error',
    description: 'Should show validation error for empty username'
  },
  {
    name: 'Empty password',
    username: 'someuser',
    password: '',
    expectedResult: 'validation_error',
    description: 'Should show validation error for empty password'
  },
  {
    name: 'Both fields empty',
    username: '',
    password: '',
    expectedResult: 'validation_error',
    description: 'Should show validation error for both empty fields'
  },
  {
    name: 'Very long username',
    username: 'a'.repeat(1000),
    password: 'password',
    expectedResult: 'validation_error',
    description: 'Should handle very long username gracefully'
  },
  {
    name: 'Very long password',
    username: 'user',
    password: 'a'.repeat(1000),
    expectedResult: 'validation_error',
    description: 'Should handle very long password gracefully'
  },
  {
    name: 'Special characters in username',
    username: '<script>alert("xss")</script>',
    password: 'password',
    expectedResult: 'validation_error',
    description: 'Should sanitize special characters'
  },
  {
    name: 'SQL injection attempt',
    username: "' OR '1'='1",
    password: "' OR '1'='1",
    expectedResult: 'failure',
    description: 'Should not be vulnerable to SQL injection'
  },
  {
    name: 'Unicode characters',
    username: '用户',
    password: '密码',
    expectedResult: 'validation_error',
    description: 'Should handle Unicode characters properly'
  }
];

// Performance test data
export const performanceTestData = {
  rapidSubmissions: 10,
  concurrentUsers: 5,
  loadTestDuration: 30000, // 30 seconds
  acceptableLoadTime: 5000, // 5 seconds
};

// Security test data
export const securityTestData = {
  bruteForceAttempts: 10,
  rateLimitDelay: 1000, // 1 second between attempts
  sessionTimeout: 30000, // 30 seconds
  maxPasswordLength: 128,
  minPasswordLength: 8
};



// Accessibility test data
export const accessibilityTestData = {
  requiredAriaLabels: [
    'username',
    'password',
    'login',
    'create account',
    'reset password'
  ],
  requiredRoles: [
    'button',
    'textbox',
    'link',
    'alert'
  ],
  keyboardNavigationOrder: [
    'username',
    'password',
    'login',
    'create account',
    'reset password'
  ]
};

// Helper functions
export function generateRandomString(length: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function generateTestEmail(): string {
  return `test-${Date.now()}@example.com`;
}

export function generateStrongPassword(): string {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  let password = '';
  password += uppercase.charAt(Math.floor(Math.random() * uppercase.length));
  password += lowercase.charAt(Math.floor(Math.random() * lowercase.length));
  password += numbers.charAt(Math.floor(Math.random() * numbers.length));
  password += symbols.charAt(Math.floor(Math.random() * symbols.length));
  
  // Fill the rest with random characters
  const allChars = uppercase + lowercase + numbers + symbols;
  for (let i = 4; i < 12; i++) {
    password += allChars.charAt(Math.floor(Math.random() * allChars.length));
  }
  
  return password;
}

// Customer test data
export interface CustomerTestData {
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
  expectedResult: 'success' | 'validation_error' | 'failure';
  description: string;
}

export const validCustomerData: CustomerTestData[] = [
  {
    englishName: 'John Doe',
    khmerName: 'ចន ដូ',
    identificationNo: 'Tax ID E001-123456789',
    gender: 'Male',
    mobileNumber: '8557 092 2049',
    email: 'john.doe@example.com',
    telegram: 'johndoe_telegram',
    address: '123 Main Street, Phnom Penh',
    group: 'QA Test 1',
    memo: 'Test customer for automation',
    expectedResult: 'success',
    description: 'Complete valid customer data'
  },
  {
    englishName: 'Jane Smith',
    gender: 'Female',
    mobileNumber: '8559 123 4567',
    email: 'jane.smith@example.com',
    address: '456 Oak Avenue, Siem Reap',
    expectedResult: 'success',
    description: 'Minimal valid customer data'
  },
  {
    englishName: 'Test Customer',
    identificationNo: 'Tax ID E002-987654321',
    gender: 'Other',
    mobileNumber: '8556 789 0123',
    group: 'QA Test 2',
    expectedResult: 'success',
    description: 'Customer with Other gender'
  }
];

export const invalidCustomerData: CustomerTestData[] = [
  {
    englishName: '',
    expectedResult: 'validation_error',
    description: 'Empty English name should show validation error'
  },
  {
    englishName: 'a'.repeat(1000),
    expectedResult: 'validation_error',
    description: 'Very long English name should be rejected'
  },
  {
    englishName: 'Test Customer',
    email: 'invalid-email',
    expectedResult: 'validation_error',
    description: 'Invalid email format should show validation error'
  },
  {
    englishName: 'Test Customer',
    mobileNumber: '123',
    expectedResult: 'validation_error',
    description: 'Invalid mobile number format should show validation error'
  },
  {
    englishName: '<script>alert("xss")</script>',
    expectedResult: 'validation_error',
    description: 'XSS attempt in name should be sanitized'
  }
];

export function generateCustomerName(): string {
  const names = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Lisa', 'Tom', 'Emma'];
  const surnames = ['Doe', 'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller'];
  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomSurname = surnames[Math.floor(Math.random() * surnames.length)];
  return `${randomName} ${randomSurname} ${Date.now()}`;
}

export function generateCustomerEmail(): string {
  return `customer-${Date.now()}@example.com`;
}

export function generateMobileNumber(): string {
  const prefixes = ['8557', '8559', '8556', '8558'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const number = Math.floor(Math.random() * 900000000) + 100000000;
  return `${prefix} ${number.toString().slice(0, 3)} ${number.toString().slice(3, 6)}`;
}

// Bill test data
export interface BillTestData {
  billType: 'Tax Bill' | 'Commercial Bill';
  customerName: string;
  issueDate: string;
  dueDate: string;
  memo?: string;
  item?: TestItem;
  uom?: string;
  qty?: string;
  price?: string;
  description?: string;
  expectedResult: 'success' | 'validation_error' | 'failure';
  testDescription: string;
}

export const validBillData: BillTestData[] = [
  {
    billType: 'Tax Bill',
    customerName: 'Chan Youvita',
    issueDate: '2025-08-18',
    dueDate: '2025-08-25',
    memo: 'Test tax bill for automation',
    item: testItem[0],
    description: 'Complete valid tax bill data',
    expectedResult: 'success',
    testDescription: 'Complete valid tax bill data'
  },
  {
    billType: 'Commercial Bill',
    customerName: 'Chan Youvita',
    issueDate: '2025-08-18',
    dueDate: '2025-08-25',
    memo: 'Test commercial bill for automation',
    item: testItem[0],
    description: 'Complete valid commercial bill data',
    expectedResult: 'success',
    testDescription: 'Complete valid commercial bill data'
  }
];

export function generateBillNumber(billType: 'Tax Bill' | 'Commercial Bill'): string {
  const prefix = billType === 'Tax Bill' ? 'TAX' : 'COM';
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${date}${random}`;
}

export function generateBillAmount(): string {
  const amount = (Math.random() * 1000 + 1).toFixed(2);
  return amount;
}

export function generateFutureDate(daysFromNow: number = 7): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().slice(0, 10);
}

export function generatePastDate(daysAgo: number = 0): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().slice(0, 10);
} 