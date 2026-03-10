import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { useFetch } from './useFetch';
import { useDebounce } from './useDebounce';
import { API_URL } from '../utils/constants';
import { mapApiToTasks } from '../utils/api';

/**
 * Custom hook encapsulating all task logic: CRUD, filter, search
 * Fetches initial data from API once, then manages local state
 */
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const hasInitialized = useRef(false);

  const transformTasks = useCallback((apiData) => mapApiToTasks(apiData), []);

  const { data, loading, error } = useFetch(API_URL, {
    transform: transformTasks,
  });

  // Initialize tasks from API when data is fetched (only once)
  useEffect(() => {
    if (data !== null && data !== undefined && !hasInitialized.current) {
      setTasks(Array.isArray(data) ? data : []);
      hasInitialized.current = true;
    }
  }, [data]);

  const addTask = useCallback((task) => {
    const newTask = {
      ...task,
      id: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const getTaskById = useCallback(
    (id) => tasks.find((t) => t.id === Number(id)),
    [tasks]
  );

  // Filtered and searched tasks (computed)
  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (statusFilter !== 'all') {
      result = result.filter((t) => t.status === statusFilter);
    }

    if (debouncedSearch.trim()) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter((t) =>
        t.title.toLowerCase().includes(query)
      );
    }

    return result;
  }, [tasks, statusFilter, debouncedSearch]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    loading,
    error,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    addTask,
    updateTask,
    deleteTask,
    getTaskById,
  };
}
