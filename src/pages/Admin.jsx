import { useEffect, useState } from 'react';
import Button from '../components/Button.jsx';
import { listUsers } from '../services/adminService.js';

export default function Admin() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    listUsers(page)
      .then(setData)
      .catch((error) => setError(error.message));
  }, [page]);

  return (
    <>
      <h1>Admin</h1>
      {error && <div className="error-banner" role="alert">{error}</div>}
      {data && (
        <>
          <div className="card table-wrap">
            <table>
              <thead><tr><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
              <tbody>
                {data.users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="actions">
            <Button variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
            <span>Page {data.page} of {data.totalPages}</span>
            <Button variant="secondary" disabled={page >= data.totalPages} onClick={() => setPage(page + 1)}>Next</Button>
          </div>
        </>
      )}
    </>
  );
}
