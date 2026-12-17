const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const ENABLED_FLAG_VALUE = 'true';

export const apiConfig = {
  baseUrl: process.env.EXPO_PUBLIC_API_URL ?? DEFAULT_API_BASE_URL,
  useSampleData: process.env.EXPO_PUBLIC_USE_SAMPLE_DATA === ENABLED_FLAG_VALUE,
} as const;
