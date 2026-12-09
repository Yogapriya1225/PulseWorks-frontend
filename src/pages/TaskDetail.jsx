import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Modal from '../components/Modal.jsx';
import TaskForm from '../components/TaskForm.jsx';
import Attachments from '../components/Attachments.jsx';
import AiPanels from '../components/AiPanels.jsx';
import { StatusBadge, PriorityBadge } from '../components/Badge.jsx';
import { getTask, updateTask, deleteTask } from '../services/taskService.js';
import { formatDue } from '../utils.js';

export default function TaskDetail() {
  const { id: taskId } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setTask(null);
    setError('');
    getTask(taskId)
      .then(({ task: loadedTask }) => setTask(loadedTask))
      .catch((error) => setError(error.message));
  }, [taskId]);

  async function save(updates) {
    setTask((await updateTask(taskId, updates)).task);
    setEditing(false);
  }

  async function remove() {
    if (!window.confirm('Delete this task and its attachments?')) return;
    try {
      await deleteTask(taskId);
      navigate('/tasks');
    } catch (err) {
      window.alert(err.message);
    }
  }

  if (error) return <><div className="error-banner" role="alert">{error}</div><Link to="/tasks">Back to Tasks</Link></>;
  if (!task) return <p className="muted">Loading…</p>;

  return (
    <div className="detail">
      <div className="card">
        <Link to="/tasks">← Tasks</Link>
        <h1>{task.title}</h1>
        <div className="pills">
          <StatusBadge value={task.status} />
          <PriorityBadge value={task.priority} />
          <span className="muted">{formatDue(task.dueDate)}</span>
        </div>
        <div className="actions">
          <Button variant="secondary" onClick={() => setEditing(true)}>Edit</Button>
          <Button variant="danger" onClick={remove}>Delete</Button>
        </div>
        <p className="description">{task.description || 'No description.'}</p>
        <Attachments task={task} onChange={setTask} />
      </div>
      <div className="context">
        <AiPanels key={task._id} task={task} />
      </div>
      {editing && (
        <Modal title="Edit Task" onClose={() => setEditing(false)}>
          <TaskForm task={task} onSave={save} onCancel={() => setEditing(false)} />
        </Modal>
      )}
    </div>
  );
}
