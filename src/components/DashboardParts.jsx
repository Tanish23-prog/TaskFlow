import { ListChecks, CircleCheck, Clock3, Flag, TrendingUp, Plus } from 'lucide-react';

export function Header({ page, onAdd }) {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  return <header className="page-header"><div><div className="date-label">{date}</div><h1>{page === 'Dashboard' ? 'Good morning!' : page}</h1><p>{page === 'Dashboard' ? 'Here’s your productivity overview for today.' : 'Manage and organize your tasks in one place.'}</p></div>
    <button className="primary-button" onClick={onAdd}><Plus size={19}/> Add New Task</button></header>;
}
export function Stats({ tasks }) {
  const completed = tasks.filter(t => t.completed).length;
  const stats = [
    ['Total Tasks', tasks.length, ListChecks, 'blue'], ['Completed Tasks', completed, CircleCheck, 'green'],
    ['Pending Tasks', tasks.length - completed, Clock3, 'amber'], ['High Priority', tasks.filter(t => t.priority === 'High').length, Flag, 'purple'],
  ];
  return <section className="stats-grid" aria-label="Task statistics">{stats.map(([label, value, Icon, color]) => <div className="stat-card" key={label}>
    <span className={`stat-icon ${color}`}><Icon size={21}/></span><div className="stat-value">{value}</div><div className="stat-label">{label}</div>
  </div>)}</section>;
}
export function Progress({ tasks }) {
  const done = tasks.filter(t => t.completed).length;
  const percent = tasks.length ? Math.round(done / tasks.length * 100) : 0;
  return <section className="progress-card"><div className="progress-top"><div className="progress-title"><span className="progress-icon"><TrendingUp size={19}/></span><div><h2>Task Progress</h2><p>Your overall completion rate</p></div></div><strong>{percent}%</strong></div>
    <div className="progress-track" role="progressbar" aria-label="Task completion" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><div style={{ width: `${percent}%` }}/></div>
    <div className="progress-caption"><span>{done} of {tasks.length} tasks completed</span><span>{tasks.length - done} remaining</span></div></section>;
}
