/**
 * Maps JSONPlaceholder API response to our custom task model
 * API returns: { id, userId, title, completed }
 * We need: { id, title, description, status, priority }
 */
export function mapApiToTask(apiTodo) {
  return {
    id: apiTodo.id,
    title: apiTodo.title,
    description: apiTodo.body || '',
    status: apiTodo.completed ? 'completed' : 'pending',
    priority: 'medium',
  };
}

export function mapApiToTasks(apiTodos) {
  return Array.isArray(apiTodos) ? apiTodos.map(mapApiToTask) : [];
}
