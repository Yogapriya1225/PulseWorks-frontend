export default function ActivityFeed({ tasks }) {
  const entries = tasks
    .flatMap((task) => task.activity.map((activity) => ({ ...activity, title: task.title })))
    .sort((first, second) => new Date(second.at) - new Date(first.at))
    .slice(0, 20);

  return (
    <aside className="card activity">
      <h2>Activity</h2>
      {!entries.length && <p className="muted">No activity yet.</p>}
      <ul>
        {entries.map((entry) => (
          <li key={entry._id}>
            <strong>{entry.title}</strong>
            <span>{entry.message}</span>
            <small className="muted">
              {entry.actor} · {new Date(entry.at).toLocaleString()}
            </small>
          </li>
        ))}
      </ul>
    </aside>
  );
}
