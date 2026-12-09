import { useEffect, useState } from 'react';
import Button from '../components/Button.jsx';
import Modal from '../components/Modal.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskCard from '../components/TaskCard.jsx';
import ActivityFeed from '../components/ActivityFeed.jsx';
import { listTasks, createTask } from '../services/taskService.js';
import { STATUSES } from '../constants.js';

export default function Tasks() {
  const [tasks, setTasks] = useState(null);
  const [filter, setFilter] = useState('All');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    listTasks()
      .then(({ tasks: loadedTasks }) => setTasks(loadedTasks))
      .catch((error) => setError(error.message));
  }, []);

  async function create(taskData) {
    const { task } = await createTask(taskData);
    setTasks((current) => [task, ...(current || [])]);
    setCreating(false);
  }

  const visibleTasks = (tasks || []).filter(
    (task) => filter === 'All' || task.status === filter
  );

  return (
    <>
      <div className="page-header">
        <h1>Tasks</h1>
        <Button onClick={() => setCreating(true)}>+ New Task</Button>
      </div>
      <div className="tabs" role="tablist">
        {['All', ...STATUSES].map((status) => (
          <button
            key={status}
            type="button"
            role="tab"
            aria-selected={filter === status}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>
      {error && <div className="error-banner" role="alert">{error}</div>}
      <div className="dashboard">
        <div>
          {!tasks && !error && <p className="muted">Loading…</p>}
          {tasks && !visibleTasks.length && <p className="muted">No tasks to show.</p>}
          <div className="grid">
            {visibleTasks.map((task) => <TaskCard key={task._id} task={task} />)}
          </div>
        </div>
        <ActivityFeed tasks={tasks || []} />
      </div>
      {creating && (
        <Modal title="New Task" onClose={() => setCreating(false)}>
          <TaskForm onSave={create} onCancel={() => setCreating(false)} />
        </Modal>
      )}
    </>
  );
}
