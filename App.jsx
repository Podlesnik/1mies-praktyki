// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

import TasksPage   from './pages/TasksPage';
import TicketsPage from './pages/TicketsPage';
import Login       from './pages/Login';
import Register    from './pages/Register';
import AdminPage   from './pages/AdminPage';
import './App.css';

function App() {
  const { user, logout } = useAuth();

  return (
    <Router>
      <nav style={{ padding: 8, background: '#eee' }}>
        <Link to="/"        style={{ marginRight: 12 }}>Zadania</Link>
        <Link to="/tickets" style={{ marginRight: 12 }}>Help-Desk</Link>
        {user?.role === 'admin' && (
          <Link to="/admin" style={{ marginRight: 12 }}>Admin</Link>
        )}
        {!user ? (
          <Link to="/login" style={{ marginRight: 12 }}>Login</Link>
        ) : (
          <button onClick={logout} style={{ marginLeft: 'auto' }}>Wyloguj</button>
        )}
      </nav>

      <Routes>
        <Route path="/"         element={<TasksPage />} />
        <Route path="/tickets"  element={<TicketsPage />} />
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin"    element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;