import { request } from './http.js';

export const listUsers = (page) => request(`/admin/users?page=${page}&limit=10`);
