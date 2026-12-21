import { CalendarDays, Check, Pencil, Trash2, Search, ListFilter, ArrowDownUp, ClipboardList, BriefcaseBusiness, Palette, UserRound, BookOpen, Folder } from 'lucide-react';
import { formatDate, isOverdue } from '../utils/taskHelpers';

const categoryIcons = { Work: BriefcaseBusiness, Design: Palette, Personal: UserRound, Learning: BookOpen, Other: Folder };
export function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const Icon = categoryIcons[task.category] || Folder;
  return <article className={`task-card ${task.completed ? 'completed' : ''}`}>
    <button className="check-button" role="checkbox" aria-checked={task.completed} aria-label={`Mark ${task.title} ${task.completed ? 'pending' : 'completed'}`} onClick={() => onToggle(task.id)}>{task.completed && <Check size={15} strokeWidth={3}/>}</button>
    <div className="task-content"><div className="task-title-line"><h3>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}><i/>{task.priority}</span></div>
      {task.description && <p>{task.description}</p>}
      <div className="task-meta"><span className={`category ${task.category.toLowerCase()}`}><Icon size={14}/>{task.category}</span><span className={isOverdue(task) ? 'overdue' : ''}><CalendarDays size={14}/>{formatDate(task.dueDate)}{isOverdue(task) ? ' · Overdue' : ''}</span><span className="status-text">{task.completed ? 'Completed' : 'Pending'}</span></div>
    </div><div className="task-actions"><button className="icon-button" aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}><Pencil size={17}/></button><button className="icon-button delete-icon" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task)}><Trash2 size={17}/></button></div>
  </article>;
}
export function TaskList({ tasks, total, filters, setFilters, onToggle, onEdit, onDelete, onAdd }) {
  const update = (key, value) => setFilters(previous => ({ ...previous, [key]: value }));
  return <section className="task-section"><div className="section-heading"><div><h2>Task List <span className="count-badge">{tasks.length}</span></h2><p>Manage and track your tasks</p></div></div>
    <div className="toolbar"><div className="search-field"><Search size={18}/><input aria-label="Search tasks" placeholder="Search tasks..." value={filters.search} onChange={e => update('search', e.target.value)}/></div>
      <div className="select-field"><ListFilter size={16}/><select aria-label="Filter by status" value={filters.status} onChange={e => update('status', e.target.value)}>{['All','Pending','Completed'].map(v => <option key={v} value={v}>{v === 'All' ? 'All statuses' : v}</option>)}</select></div>
      <div className="select-field"><select aria-label="Filter by priority" value={filters.priority} onChange={e => update('priority', e.target.value)}>{['All','High','Medium','Low'].map(v => <option key={v} value={v}>{v === 'All' ? 'All priorities' : v}</option>)}</select></div>
      <div className="select-field"><ArrowDownUp size={16}/><select aria-label="Sort tasks" value={filters.sort} onChange={e => update('sort', e.target.value)}><option value="Due date">Due date</option><option value="Priority">Priority</option></select></div>
    </div>
    <div className="task-stack">{tasks.length ? tasks.map(task => <TaskCard key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete}/>) : <div className="empty-state"><span><ClipboardList size={25}/></span><h3>{total ? 'No matching tasks' : 'No tasks yet'}</h3><p>{total ? 'Try changing your search or filters.' : 'Add your first task to get started.'}</p>{!total && <button className="primary-button" onClick={onAdd}>Add New Task</button>}</div>}</div>
  </section>;
}
