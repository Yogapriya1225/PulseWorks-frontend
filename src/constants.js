export const STATUSES = ['To do', 'Doing', 'Done'];
export const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];
export const TITLE_ERROR = 'Title must be 3-120 characters';
export const isValidTitle = (title) => title.trim().length >= 3 && title.trim().length <= 120;
