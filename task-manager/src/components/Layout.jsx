import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

export function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <header className="layout-header">
        <Link to="/dashboard" className="layout-brand">
          Task Manager
        </Link>
        <nav className="layout-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tasks">Tasks</Link>
        </nav>
        <div className="layout-user">
          <span className="user-name">{user?.username}</span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </header>
      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
}
