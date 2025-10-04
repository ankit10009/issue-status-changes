/**
 * Application configuration
 */

export const config = {
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api',
    defaultProjectKey: process.env.NEXT_PUBLIC_DEFAULT_PROJECT_KEY || 'ABC',
  },
  endpoints: {
    issues: (projectKey: string) => `/issues?projectKey=${projectKey}`,
  },
} as const;
