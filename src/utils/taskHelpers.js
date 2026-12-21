export const priorities = ['Low', 'Medium', 'High'];
export const categories = ['Work', 'Design', 'Personal', 'Learning', 'Other'];
export const dateKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export const formatDate = value => {
  if (!value) return 'No due date';
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? 'No due date' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
export const isOverdue = task => !task.completed && Boolean(task.dueDate) && task.dueDate < dateKey();
export function selectTasks(tasks, { search, status, priority, sort }) {
  const rank = { High: 3, Medium: 2, Low: 1 };
  return tasks.filter(task => task.title.toLowerCase().includes(search.trim().toLowerCase())
    && (status === 'All' || task.completed === (status === 'Completed'))
    && (priority === 'All' || task.priority === priority))
    .sort((a, b) => sort === 'Priority' ? rank[b.priority] - rank[a.priority] : (a.dueDate || '9999').localeCompare(b.dueDate || '9999'));
}
export function readTasks() {
  try {
    const saved = localStorage.getItem('taskflow.tasks.v1');
    if (saved === null) return starterTasks();
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(t => t && typeof t.id === 'string' && typeof t.title === 'string' && t.title.trim() && priorities.includes(t.priority) && categories.includes(t.category) && typeof t.completed === 'boolean' && typeof t.dueDate === 'string' && (!t.dueDate || /^\d{4}-\d{2}-\d{2}$/.test(t.dueDate))).map(t => ({ ...t, description: typeof t.description === 'string' ? t.description : '' }));
  } catch { return []; }
}

function starterTasks() {
  const offset = days => { const date = new Date(); date.setDate(date.getDate() + days); return dateKey(date); };
  return [
    ['Review project proposal', 'Review the scope and provide feedback on the proposal.', 'High', 'Work', 0, false],
    ['Design dashboard wireframes', 'Finalize the initial layout and key dashboard screens.', 'High', 'Design', 1, false],
    ['Prepare weekly status update', 'Summarize progress, blockers, and next steps.', 'Medium', 'Work', 2, false],
    ['Read product research notes', 'Review the latest customer interview findings.', 'Low', 'Learning', 3, false],
    ['Organize project files', 'Tidy up the shared project workspace.', 'Medium', 'Work', -1, true],
    ['Update personal schedule', 'Plan upcoming appointments and commitments.', 'Low', 'Personal', -2, true],
  ].map(([title, description, priority, category, days, completed], index) => ({ id: `starter-${index}`, title, description, priority, category, dueDate: offset(days), completed }));
}
