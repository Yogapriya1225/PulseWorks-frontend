// Simulated locally: the spec lists no AI endpoint. Replace these with API calls to use a real model.
export function summarise(task) {
  const sentences = task.description.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
  const summary = sentences.slice(0, 2).join(' ') || 'No description has been added yet.';
  const attachmentCount = task.attachments.length;
  const attachmentLabel = attachmentCount === 1 ? 'attachment' : 'attachments';
  return `${task.title} is "${task.status}" with ${task.priority} priority and ${attachmentCount} ${attachmentLabel}. ${summary}`;
}

export function askDocuments(question, task) {
  const searchWords = question.toLowerCase().match(/[a-z0-9]{3,}/g) || [];
  const containsSearchWord = (text) =>
    searchWords.some((word) => text.toLowerCase().includes(word));
  const matchingSentences = task.description
    .split(/(?<=[.!?])\s+|\n+/)
    .filter((sentence) => sentence && containsSearchWord(sentence));
  const matchingFiles = task.attachments
    .map((attachment) => attachment.originalName)
    .filter(containsSearchWord);
  const sources = [
    ...(matchingSentences.length ? ['Task description'] : []),
    ...matchingFiles,
  ];
  const answer = matchingSentences.length
    ? matchingSentences.slice(0, 2).join(' ')
    : matchingFiles.length
      ? 'A file name matches your question. File contents are not analysed in this simulation.'
      : 'No matching information was found.';
  return { answer, sources };
}
