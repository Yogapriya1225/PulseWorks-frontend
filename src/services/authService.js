import { request } from './http.js';

export const signup = (credentials) => request('/auth/signup', { method: 'POST', body: credentials });
export const login = (credentials) => request('/auth/login', { method: 'POST', body: credentials });
export const logout = () => request('/auth/logout', { method: 'POST' });
export const me = () => request('/auth/me');
