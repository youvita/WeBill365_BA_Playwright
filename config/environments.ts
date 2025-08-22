export interface EnvironmentConfig {
  name: string;
  baseURL: string;
  loginPath: string;
  dashboardPath: string;
  description: string;
}

export const environments: Record<string, EnvironmentConfig> = {
  test: {
    name: 'Test',
    baseURL: 'https://test-ba.webill365.com',
    loginPath: '/kh/login',
    dashboardPath: '/kh/bills',
    description: 'Test environment for QA testing'
  },
  production: {
    name: 'Production',
    baseURL: 'https://ba.webill365.com',
    loginPath: '/kh/login',
    dashboardPath: '/kh/bills',
    description: 'Production environment'
  }
};

// Default environment (can be overridden by environment variable)
export const DEFAULT_ENVIRONMENT = 'test';

// Get current environment from environment variable or use default
export function getCurrentEnvironment(): EnvironmentConfig {
  const envName = process.env.TEST_ENV || DEFAULT_ENVIRONMENT;
  const config = environments[envName];
  
  if (!config) {
    console.warn(`Environment "${envName}" not found, using "${DEFAULT_ENVIRONMENT}"`);
    return environments[DEFAULT_ENVIRONMENT];
  }
  
  return config;
}

// Helper function to get full URL for a path
export function getFullURL(path: string): string {
  const env = getCurrentEnvironment();
  return `${env.baseURL}${path}`;
}

// Helper function to get login URL
export function getLoginURL(): string {
  const env = getCurrentEnvironment();
  return `${env.baseURL}${env.loginPath}`;
}

// Helper function to get dashboard URL
export function getDashboardURL(): string {
  const env = getCurrentEnvironment();
  return `${env.baseURL}${env.dashboardPath}`;
}

// Print current environment info
export function printEnvironmentInfo(): void {
  const env = getCurrentEnvironment();
  console.log(`🚀 Running tests against: ${env.name}`);
  console.log(`📍 Base URL: ${env.baseURL}`);
  console.log(`🔗 Login URL: ${getLoginURL()}`);
  console.log(`📊 Dashboard URL: ${getDashboardURL()}`);
  console.log(`📝 Description: ${env.description}`);
} 