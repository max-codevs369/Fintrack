export const API_URL = (import.meta.env.VITE_API_URL || 'https://shifty-carey-pentahydroxy.ngrok-free.dev').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data || {};
    this.offline = status === 0 || status === 502 || status === 503 || status === 504;
  }
}

export const OFFLINE_MESSAGE = 'Server FinTrack sedang offline. Coba lagi beberapa saat lagi.';

export function getToken() {
  return localStorage.getItem('token');
}

export function setSession(token, user) {
  localStorage.setItem('token', token);
  if (user?.name) localStorage.setItem('ft_username', user.name);
}

export function clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('ft_username');
}

export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'ngrok-skip-browser-warning': '1' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = getToken();
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(API_URL + path, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(OFFLINE_MESSAGE, 0);
  }

  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const data = isJson ? await res.json().catch(() => ({})) : {};

  if (!isJson && !res.ok) throw new ApiError(OFFLINE_MESSAGE, res.status >= 500 ? res.status : 503);
  if (res.status === 401 && auth) {
    clearSession();
    window.dispatchEvent(new Event('ft:logout'));
  }
  if (!res.ok) throw new ApiError(data.error || 'Terjadi kesalahan. Coba lagi.', res.status, data);
  return data;
}
