import { useEffect, useRef, useState } from 'react';
import { X, Plus, Save, Trash2 } from 'lucide-react';
import { categories, priorities } from '../utils/taskHelpers';

export function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} className="dialog" onCancel={onClose} onClick={event => { if (event.target === ref.current) onClose(); }}>
    <div className="dialog-inner"><div className="dialog-heading"><h2>{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={20}/></button></div>{children}</div>
  </dialog>;
}
export function TaskModal({ task, onClose, onSave }) {
  const [form, setForm] = useState(task ? { ...task } : { title: '', description: '', dueDate: '', priority: 'Medium', category: 'Work' });
  const [error, setError] = useState('');
  const change = event => setForm(previous => ({ ...previous, [event.target.name]: event.target.value }));
  return <Dialog title={task ? 'Edit task' : 'Add new task'} onClose={onClose}>
    <form onSubmit={event => { event.preventDefault(); if (!form.title.trim()) { setError('Please enter a task title.'); return; } onSave({ title: form.title.trim(), description: form.description.trim(), dueDate: form.dueDate, priority: form.priority, category: form.category }); }}>
      <label>Task title <span className="required">*</span><input autoFocus name="title" value={form.title} onChange={change} maxLength={120} placeholder="Enter task title" required/></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <label>Description<textarea name="description" value={form.description} onChange={change} placeholder="Add a short description" rows={3} maxLength={1000}/></label>
      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
      <div className="form-grid"><label>Priority<select name="priority" value={form.priority} onChange={change}>{priorities.map(p => <option key={p}>{p}</option>)}</select></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c => <option key={c}>{c}</option>)}</select></label></div>
      <div className="dialog-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" type="submit">{task ? <Save size={17}/> : <Plus size={17}/>} {task ? 'Save changes' : 'Add task'}</button></div>
    </form>
  </Dialog>;
}
export function ConfirmDialog({ task, onClose, onConfirm }) {
  return <Dialog title="Delete task?" onClose={onClose}><p className="confirm-copy">“{task.title}” will be permanently removed from your workspace.</p>
    <div className="dialog-actions"><button className="secondary-button" onClick={onClose}>Cancel</button><button className="danger-button" onClick={onConfirm}><Trash2 size={17}/> Delete task</button></div></Dialog>;
}
