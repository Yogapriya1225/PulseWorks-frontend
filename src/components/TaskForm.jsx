import { useState } from 'react';
import Button from './Button.jsx';
import Input from './Input.jsx';
import Select from './Select.jsx';
import { STATUSES, PRIORITIES, TITLE_ERROR, isValidTitle } from '../constants.js';

export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'To do',
    priority: task?.priority || 'Medium',
    dueDate: task?.dueDate?.slice(0, 10) || '',
  });
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  function fieldProps(name) {
    return {
      value: form[name],
      onChange: (event) => setForm({ ...form, [name]: event.target.value }),
    };
  }

  async function submit(event) {
    event.preventDefault();
    setTouched(true);
    if (!isValidTitle(form.title)) return;
    setSaving(true);
    setError('');
    try {
      await onSave({ ...form, title: form.title.trim(), dueDate: form.dueDate || null });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      {error && <div className="error-banner" role="alert">{error}</div>}
      <Input
        label="Title"
        {...fieldProps('title')}
        onBlur={(event) => event.relatedTarget?.dataset.cancel === undefined && setTouched(true)}
        error={touched && !isValidTitle(form.title) ? TITLE_ERROR : ''}
      />
      <Input label="Description" as="textarea" rows={5} {...fieldProps('description')} />
      <div className="meta-grid">
        <Select label="Status" options={STATUSES} {...fieldProps('status')} />
        <Select label="Priority" options={PRIORITIES} {...fieldProps('priority')} />
        <Input
          label="Due date"
          type="date"
          lang="en-GB"
          max="9999-12-31"
          {...fieldProps('dueDate')}
        />
      </div>
      <div className="actions">
        <Button variant="secondary" onClick={onCancel} data-cancel="">Cancel</Button>
        <Button type="submit" disabled={saving}>Save task</Button>
      </div>
    </form>
  );
}
