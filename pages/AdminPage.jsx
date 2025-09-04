import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000';

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    axios.get(`${API}/users`).then(res => setUsers(res.data));
    axios.get(`${API}/tickets?_expand=user`).then(res => setTickets(res.data));
  }, []);

  const delUser = id => axios.delete(`${API}/users/${id}`).then(() => setUsers(prev => prev.filter(u => u.id !== id)));
  const delTicket = id => axios.delete(`${API}/tickets/${id}`).then(() => setTickets(prev => prev.filter(t => t.id !== id)));

  return (
    <div>
      <h2>Panel Admina</h2>

      <h3>Użytkownicy</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.email} – {u.role}
            <button onClick={() => delUser(u.id)} style={{ marginLeft: 8 }}>Usuń</button>
          </li>
        ))}
      </ul>

      <h3>Tickety</h3>
      <ul>
        {tickets.map(t => (
          <li key={t.id}>
            {t.title} – {t.status} – user: {t.user?.email}
            <button onClick={() => delTicket(t.id)} style={{ marginLeft: 8 }}>Usuń</button>
          </li>
        ))}
      </ul>
    </div>
  );
}