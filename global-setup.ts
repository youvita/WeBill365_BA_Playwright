import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  console.log('🚀 Global setup started');
  
  // This setup runs once before all tests
  // We can use this to set up any global state if needed
  
  console.log('✅ Global setup completed');
}

export default globalSetup;
