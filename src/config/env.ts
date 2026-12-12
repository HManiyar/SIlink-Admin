/**
 * Single source of truth for environment configuration.
 * Values come from Vite env files (.env.local, .env.staging, .env.production).
 */
function required(name: string, value: string | undefined): string {
  if (!value || value.trim() === '') {
    throw new Error(`Missing required environment variable ${name}. See .env.example.`);
  }
  return value.replace(/\/+$/, '');
}

export const env = {
  apiBaseUrl: required('VITE_API_BASE_URL', import.meta.env.VITE_API_BASE_URL),
  appEnv: (import.meta.env.VITE_APP_ENV ?? 'local') as 'local' | 'staging' | 'production',
} as const;
