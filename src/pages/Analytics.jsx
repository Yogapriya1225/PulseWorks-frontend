import { useEffect, useState } from 'react';
import { STATUSES, PRIORITIES } from '../constants.js';
import { listTasks } from '../services/taskService.js';

function BreakdownCard({ title, items, total }) {
  return (
    <section className="card analytics-card" aria-label={title}>
      <h2>{title}</h2>
      <div className="analytics-list">
        {items.map(({ label, count }) => {
          const percentage = total ? (count / total) * 100 : 0;

          return (
            <div className="analytics-row" key={label}>
              <span>{label}</span>
              <div
                className="analytics-track"
                role="progressbar"
                aria-label={`${label} tasks`}
                aria-valuemin={0}
                aria-valuemax={total || 1}
                aria-valuenow={count}
              >
                <div className="analytics-bar" style={{ width: `${percentage}%` }} />
              </div>
              <span className="analytics-count">{count}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Analytics() {
  const [tasks, setTasks] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    listTasks()
      .then(({ tasks: loadedTasks }) => setTasks(loadedTasks))
      .catch((requestError) => setError(requestError.message));
  }, []);

  const statusCounts = tasks
    ? STATUSES.map((status) => ({
        label: status,
        count: tasks.filter((task) => task.status === status).length,
      }))
    : [];
  const priorityCounts = tasks
    ? PRIORITIES.map((priority) => ({
        label: priority,
        count: tasks.filter((task) => task.priority === priority).length,
      }))
    : [];

  return (
    <>
      <h1>Analytics</h1>
      {error && <div className="error-banner" role="alert">{error}</div>}
      {!tasks && !error && <p className="muted">Loading analytics…</p>}
      {tasks && (
        <>
          <p className="muted analytics-summary">
            {tasks.length} task{tasks.length === 1 ? '' : 's'} in your workspace.
          </p>
          <div className="analytics-grid">
            <BreakdownCard title="By status" items={statusCounts} total={tasks.length} />
            <BreakdownCard title="By priority" items={priorityCounts} total={tasks.length} />
          </div>
        </>
      )}
    </>
  );
}
