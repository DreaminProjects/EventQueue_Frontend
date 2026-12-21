// Central runtime configuration.
//
// VITE_API_URL may be set with or without a trailing "/api":
//   VITE_API_URL=https://your-backend.example.com
//   VITE_API_URL=https://your-backend.example.com/api
// Both normalize to API_BASE_URL = "https://your-backend.example.com/api".
// With no env var set (local dev), it defaults to the local backend.

// Local dev defaults to the local backend; a production build without
// VITE_API_URL falls back to a same-origin /api instead of localhost.
const DEFAULT_API_BASE_URL = import.meta.env.DEV ? 'http://localhost:3000/api' : '/api';

function normalizeApiBaseUrl(rawValue) {
  const value = (rawValue || '').trim().replace(/\/+$/, '');
  if (!value) return DEFAULT_API_BASE_URL;
  return value.endsWith('/api') ? value : `${value}/api`;
}

export const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL);

// Origin without the /api suffix, e.g. for backend-hosted images/uploads.
export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '');

// Socket.io connects to the backend origin (not /api). Override with
// VITE_SOCKET_URL only if sockets are served from a different origin.
const rawSocketUrl = (import.meta.env.VITE_SOCKET_URL || '').trim().replace(/\/+$/, '');
export const SOCKET_URL = rawSocketUrl ? rawSocketUrl.replace(/\/api$/, '') : API_ORIGIN; // '' = same origin

export const GOOGLE_AUTH_URL = `${API_BASE_URL}/auth/google`;

// Resolve a backend-relative asset path (e.g. "/uploads/event.jpg") to a
// full URL. Absolute URLs are returned unchanged.
export function resolveAssetUrl(path) {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}
