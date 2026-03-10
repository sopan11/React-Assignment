import { Link } from 'react-router-dom';
import { useTasksContext } from '../context/TasksContext';
import './Dashboard.css';

export default function Dashboard() {
  const { allTasks, loading } = useTasksContext();

  const pendingCount = allTasks.filter((t) => t.status === 'pending').length;
  const completedCount = allTasks.filter((t) => t.status === 'completed').length;

  const recentTasks = allTasks.slice(0, 5);

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-state">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p className="dashboard-subtitle">Overview of your tasks</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-number">{allTasks.length}</span>
          <span className="stat-label">Total Tasks</span>
        </div>
        <div className="stat-card stat-pending">
          <span className="stat-number">{pendingCount}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card stat-completed">
          <span className="stat-number">{completedCount}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      <section className="recent-tasks">
        <div className="section-header">
          <h2>Recent Tasks</h2>
          <Link to="/tasks" className="link-view-all">
            View all →
          </Link>
        </div>
        {recentTasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Add your first task!</p>
        ) : (
          <ul className="task-preview-list">
            {recentTasks.map((task) => (
              <li key={task.id} className="task-preview-item">
                <Link to={`/tasks/${task.id}`} className="task-preview-link">
                  <span
                    className={`task-status-dot status-${task.status}`}
                    title={task.status}
                  />
                  <span className="task-preview-title">{task.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
