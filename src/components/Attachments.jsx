import { useEffect, useRef, useState } from 'react';
import { uploadAttachment, deleteAttachment } from '../services/taskService.js';
import { formatSize } from '../utils.js';

const MAX_SIZE = 5 * 1024 * 1024;
const TYPES = ['image/png', 'image/jpeg'];

export default function Attachments({ task, onChange }) {
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const input = useRef(null);

  // Stop a near-miss drop from navigating the browser to the file.
  useEffect(() => {
    const block = (e) => e.preventDefault();
    window.addEventListener('dragover', block);
    window.addEventListener('drop', block);
    return () => {
      window.removeEventListener('dragover', block);
      window.removeEventListener('drop', block);
    };
  }, []);

  async function upload(files) {
    if (busy || !files.length) return;
    setBusy(true);
    const problems = [];
    for (const file of files) {
      if (!TYPES.includes(file.type)) problems.push(`${file.name}: only PNG and JPG files are allowed`);
      else if (file.size > MAX_SIZE) problems.push(`${file.name}: file exceeds the 5 MB limit`);
      else {
        try {
          onChange((await uploadAttachment(task._id, file)).task);
        } catch (err) {
          problems.push(`${file.name}: ${err.message}`);
        }
      }
    }
    setBusy(false);
    if (problems.length) window.alert(problems.join('\n'));
  }

  async function remove(id) {
    try {
      onChange((await deleteAttachment(task._id, id)).task);
    } catch (err) {
      window.alert(err.message);
    }
  }

  return (
    <section>
      <h2>Attachments</h2>
      <ul className="file-list">
        {task.attachments.map((a) => (
          <li key={a._id}>
            <span>{a.originalName} <span className="muted">{formatSize(a.size)}</span></span>
            <button type="button" aria-label={`Remove ${a.originalName}`} onClick={() => remove(a._id)}>x</button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={`dropzone ${dragging ? 'dragging' : ''}`}
        onClick={() => input.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); upload(Array.from(e.dataTransfer.files)); }}
      >
        {busy ? 'Uploading…' : 'Drop PNG / JPG here (max 5 MB)'}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/png,image/jpeg"
        multiple
        hidden
        onChange={(e) => { upload(Array.from(e.target.files)); e.target.value = ''; }}
      />
    </section>
  );
}
