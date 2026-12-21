import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, PanelsTopLeft, Check, X } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { Header, Stats, Progress } from './components/DashboardParts';
import { TaskList } from './components/TaskList';
import { TaskModal, ConfirmDialog } from './components/TaskModal';
import { useTasks } from './hooks/useTasks';
import { selectTasks } from './utils/taskHelpers';

const initialFilters = { search: '', status: 'All', priority: 'All', sort: 'Due date' };
export default function App() {
  const { tasks, saveTask, deleteTask, toggleTask, storageError } = useTasks();
  const [page, setPage] = useState('Dashboard');
  const [navOpen, setNavOpen] = useState(false);
  const [filters, setFilters] = useState(initialFilters);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 3500); return () => clearTimeout(timer); }, [toast]);
  const navigate = next => {
    setPage(next);
    setFilters({ ...initialFilters, status: next === 'Pending Tasks' ? 'Pending' : next === 'Completed Tasks' ? 'Completed' : 'All', priority: next === 'Priority Tasks' ? 'High' : 'All' });
  };
  const visible = useMemo(() => selectTasks(tasks, filters), [tasks, filters]);
  const add = () => setModal({ type: 'edit', task: null });
  const close = () => setModal(null);
  return <div className="app-shell"><Sidebar page={page} navigate={navigate} open={navOpen} setOpen={setNavOpen} tasks={tasks}/>
    <main className="main"><div className="topbar"><div className="breadcrumb"><PanelsTopLeft size={17}/><span>Workspace</span><ChevronRight size={15}/><strong>{page}</strong></div><span className="workspace-pill"><span/> Personal workspace</span></div>
      <div className="page-content"><Header page={page} onAdd={add}/>
        {storageError && <p className="storage-warning" role="alert">Changes could not be saved to browser storage.</p>}
        {page === 'Dashboard' && <><Stats tasks={tasks}/><Progress tasks={tasks}/></>}
        <TaskList tasks={visible} total={tasks.length} filters={filters} setFilters={setFilters} onAdd={add} onToggle={id => { toggleTask(id); setToast('Task status updated'); }} onEdit={task => setModal({ type: 'edit', task })} onDelete={task => setModal({ type: 'delete', task })}/>
      </div>
    </main>
    {modal?.type === 'edit' && <TaskModal task={modal.task} onClose={close} onSave={values => { saveTask(values, modal.task?.id); setToast(modal.task ? 'Task updated successfully' : 'Task added successfully'); close(); }}/>}
    {modal?.type === 'delete' && <ConfirmDialog task={modal.task} onClose={close} onConfirm={() => { deleteTask(modal.task.id); setToast('Task deleted successfully'); close(); }}/>}
    {toast && <div className="toast" role="status"><Check size={17}/>{toast}<button aria-label="Dismiss notification" onClick={() => setToast('')}><X size={15}/></button></div>}
  </div>;
}
