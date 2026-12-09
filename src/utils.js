// Due dates are calendar dates stored at UTC midnight, so format in UTC.
export function formatDue(value) {
  if (!value) return 'No due date';
  const dueDate = new Date(value);
  const month = dueDate.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  const day = String(dueDate.getUTCDate()).padStart(2, '0');
  return `Due ${day}-${month}`;
}

export function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kilobytes = bytes / 1024;
  if (kilobytes < 1024) return `${kilobytes.toFixed(1)} KB`;
  return `${(kilobytes / 1024).toFixed(1)} MB`;
}
