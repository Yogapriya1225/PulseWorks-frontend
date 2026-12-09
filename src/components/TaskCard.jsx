import { Link } from 'react-router-dom';
import { StatusBadge, PriorityBadge } from './Badge.jsx';
import { formatDue } from '../utils.js';

export default function TaskCard({ task }) {
  return (
    <Link to={`/tasks/${task._id}`} className="card task-card">
      <h3 title={task.title}>{task.title}</h3>
      <div className="pills">
        <StatusBadge value={task.status} />
        <PriorityBadge value={task.priority} />
      </div>
      <p className="muted">{formatDue(task.dueDate)}</p>
    </Link>
  );
}
