import { useState } from 'react';
import { useTasksContext } from '../context/TasksContext';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import './Tasks.css';

export default function Tasks() {
  const {
    tasks,
    loading,
    error,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    addTask,
    deleteTask,
  } = useTasksContext();

  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddTask = (taskData) => {
    addTask(taskData);
    setShowAddForm(false);
  };

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <h1>Tasks</h1>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-add-task"
        >
          {showAddForm ? 'Cancel' : '+ Add Task'}
        </button>
      </div>

      {showAddForm && (
        <div className="add-task-section">
          <h2>New Task</h2>
          <TaskForm
            onSubmit={handleAddTask}
            onCancel={() => setShowAddForm(false)}
          />
        </div>
      )}

      <div className="tasks-toolbar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search tasks by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <label>Filter by status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="loading-state">Loading tasks...</div>
      )}

      {error && (
        <div className="error-state">
          <p>Error: {error}</p>
        </div>
      )}

      {!loading && !error && (
        <TaskList tasks={tasks} onDelete={deleteTask} />
      )}
    </div>
  );
}
