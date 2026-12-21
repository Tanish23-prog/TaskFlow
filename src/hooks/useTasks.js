import { useEffect, useState } from 'react';
import { readTasks } from '../utils/taskHelpers';

export function useTasks() {
  const [tasks, setTasks] = useState(readTasks);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try { localStorage.setItem('taskflow.tasks.v1', JSON.stringify(tasks)); setStorageError(false); }
    catch { setStorageError(true); }
  }, [tasks]);
  const saveTask = (values, id) => setTasks(previous => id
    ? previous.map(task => task.id === id ? { ...task, ...values } : task)
    : [{ ...values, id: globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}-${Math.random().toString(36).slice(2)}`, completed: false }, ...previous]);
  const deleteTask = id => setTasks(previous => previous.filter(task => task.id !== id));
  const toggleTask = id => setTasks(previous => previous.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  return { tasks, saveTask, deleteTask, toggleTask, storageError };
}
