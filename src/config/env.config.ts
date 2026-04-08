export type EnvName = 'qa' | 'staging' | 'production';

export interface EnvConfig {
  baseURL: string;
  timeout: number;
  expectTimeout: number;
}

const environments: Record<EnvName, EnvConfig> = {
  qa: {
    baseURL: 'https://www.saucedemo.com',
    timeout: 30000,
    expectTimeout: 5000,
  },
  staging: {
    baseURL: 'https://www.saucedemo.com',
    timeout: 30000,
    expectTimeout: 5000,
  },
  production: {
    baseURL: 'https://www.saucedemo.com',
    timeout: 60000,
    expectTimeout: 10000,
  },
};

export function getConfig(envName: EnvName = (process.env.TEST_ENV as EnvName) || 'qa'): EnvConfig {
  const config = environments[envName];
  if (!config) {
    throw new Error(`Unknown environment: "${envName}". Available: ${Object.keys(environments).join(', ')}`);
  }
  return config;
}
