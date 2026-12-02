export const PRODUCTION_FRONTEND_URL = 'https://rastramanthan.onrender.com';
export const PRODUCTION_BACKEND_URL = 'https://rastramanthan-api.onrender.com';
export const PRODUCTION_API_URL = `${PRODUCTION_BACKEND_URL}/api/v1`;

const stripTrailingSlashes = (value = '') => String(value).trim().replace(/\/+$/, '');

export const API_BASE_URL = stripTrailingSlashes(
  import.meta.env.VITE_API_URL || (import.meta.env.PROD ? PRODUCTION_API_URL : '/api/v1')
);

export const BACKEND_ORIGIN = /^https?:\/\//i.test(API_BASE_URL)
  ? API_BASE_URL.replace(/\/api\/v1$/i, '')
  : import.meta.env.PROD
    ? PRODUCTION_BACKEND_URL
    : '';

export const SITE_URL = stripTrailingSlashes(
  import.meta.env.VITE_SITE_URL ||
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : PRODUCTION_FRONTEND_URL)
);

export const resolveMediaUrl = (url, fallback = '/images/editorial-fallback.svg') => {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/uploads/') && BACKEND_ORIGIN) {
    return `${BACKEND_ORIGIN}${trimmed}`;
  }
  return trimmed;
};
