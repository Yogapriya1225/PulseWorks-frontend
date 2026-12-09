const TOKEN_STORAGE_KEY = 'pulseworks_token';

let onUnauthorized = () => {};
export const setUnauthorizedHandler = (fn) => (onUnauthorized = fn);

export function getAuthToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  try {
    if (token) window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    else window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
}

const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const apiBaseUrl = rawBaseUrl
  ? rawBaseUrl.endsWith('/api/v1')
    ? rawBaseUrl
    : `${rawBaseUrl}/api/v1`
  : '/api/v1';

export async function request(path, { method = 'GET', body } = {}) {
  const isFormData = body instanceof FormData;
  const headers = {};
  const token = getAuthToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body && !isFormData) headers['Content-Type'] = 'application/json';

  const response = await fetch(`${apiBaseUrl}${path}`, {
    method,
    credentials: 'include',
    headers: Object.keys(headers).length ? headers : undefined,
    body: body && !isFormData ? JSON.stringify(body) : body,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith('/auth/')) {
      setAuthToken(null);
      onUnauthorized();
    }
    throw Object.assign(new Error(data.message || 'Request failed'), { status: response.status });
  }
  return data;
}

