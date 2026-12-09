let onUnauthorized = () => {};
export const setUnauthorizedHandler = (fn) => (onUnauthorized = fn);

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api/v1';

export async function request(path, { method = 'GET', body } = {}) {
  const isFormData = body instanceof FormData;
  const response = await fetch(`${apiBaseUrl}${path}`, {
    method,
    credentials: 'include',
    headers: body && !isFormData ? { 'Content-Type': 'application/json' } : undefined,
    body: body && !isFormData ? JSON.stringify(body) : body,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith('/auth/')) onUnauthorized();
    throw Object.assign(new Error(data.message || 'Request failed'), { status: response.status });
  }
  return data;
}

