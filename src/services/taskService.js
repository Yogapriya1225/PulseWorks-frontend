import { request } from './http.js';

export const listTasks = () => request('/tasks');
export const getTask = (id) => request(`/tasks/${id}`);
export const createTask = (task) => request('/tasks', { method: 'POST', body: task });
export const updateTask = (id, updates) => request(`/tasks/${id}`, { method: 'PATCH', body: updates });
export const deleteTask = (id) => request(`/tasks/${id}`, { method: 'DELETE' });

export const uploadAttachment = (id, file) => {
  const formData = new FormData();
  formData.append('file', file);
  return request(`/tasks/${id}/attachments`, { method: 'POST', body: formData });
};
export const deleteAttachment = (id, attachmentId) =>
  request(`/tasks/${id}/attachments/${attachmentId}`, { method: 'DELETE' });
