import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTasksContext } from '../context/TasksContext';
import { TaskForm } from '../components/TaskForm';
import './TaskDetail.css';

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTask, deleteTask } = useTasksContext();
  const [isEditing, setIsEditing] = useState(false);

  const task = getTaskById(id);

  if (!task) {
    return (
      <div className="task-detail">
        <div className="task-not-found">
          <h2>Task not found</h2>
          <p>The task you're looking for doesn't exist or may have been deleted.</p>
          <Link to="/tasks" className="btn-back">← Back to Tasks</Link>
        </div>
      </div>
    );
  }

  const handleUpdate = (updates) => {
    updateTask(task.id, updates);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      navigate('/tasks');
    }
  };

  return (
    <div className="task-detail">
      <Link to="/tasks" className="back-link">← Back to Tasks</Link>

      {isEditing ? (
        <div className="task-detail-edit">
          <h2>Edit Task</h2>
          <TaskForm
            task={task}
            onSubmit={handleUpdate}
            onCancel={() => setIsEditing(false)}
          />
        </div>
      ) : (
        <article className="task-detail-card">
          <div className="task-detail-header">
            <div className="task-badges">
              <span className={`task-badge status-${task.status}`}>
                {task.status}
              </span>
              <span className={`task-badge priority-${task.priority}`}>
                {task.priority}
              </span>
            </div>
            <div className="task-detail-actions">
              <button onClick={() => setIsEditing(true)} className="btn-edit">
                Edit
              </button>
              <button onClick={handleDelete} className="btn-delete">
                Delete
              </button>
            </div>
          </div>
          <h1 className="task-detail-title">{task.title}</h1>
          {task.description && (
            <p className="task-detail-description">{task.description}</p>
          )}
          {!task.description && (
            <p className="task-detail-description empty">No description</p>
          )}
        </article>
      )}
    </div>
  );
}
