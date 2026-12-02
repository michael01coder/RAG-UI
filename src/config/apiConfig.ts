const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').trim()

export const API_CONFIG = {
  baseUrl: rawBaseUrl.replace(/\/+$/, ''), 
  defaultAskLimit: 4,
  defaultMinSimilarity: 0.2,
} as const