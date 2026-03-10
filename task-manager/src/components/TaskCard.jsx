import { Link } from 'react-router-dom';
import './TaskCard.css';

export function TaskCard({ task, onDelete }) {
  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  return (
    <article className="task-card">
      <Link to={`/tasks/${task.id}`} className="task-card-link">
        <div className="task-card-header">
          <span className={`task-badge status-${task.status}`}>{task.status}</span>
          <span className={`task-badge priority-${task.priority}`}>
            {task.priority}
          </span>
        </div>
        <h3 className="task-card-title">{task.title}</h3>
        {task.description && (
          <p className="task-card-description">{task.description}</p>
        )}
      </Link>
      <div className="task-card-actions">
        <Link to={`/tasks/${task.id}`} className="btn-edit">
          View / Edit
        </Link>
        <button onClick={handleDelete} className="btn-delete">
          Delete
        </button>
      </div>
    </article>
  );
}
