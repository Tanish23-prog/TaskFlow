import { LayoutDashboard, ListTodo, Clock3, CircleCheck, Flag, Layers3, Menu, X } from 'lucide-react';

const items = [
  ['Dashboard', LayoutDashboard], ['All Tasks', ListTodo], ['Pending Tasks', Clock3],
  ['Completed Tasks', CircleCheck], ['Priority Tasks', Flag],
];
export function Sidebar({ page, navigate, open, setOpen, tasks }) {
  return <>
    <button className="mobile-menu" aria-label="Open navigation" onClick={() => setOpen(true)}><Menu size={21}/></button>
    {open && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setOpen(false)}/>}
    <aside className={`sidebar ${open ? 'is-open' : ''}`}>
      <div className="brand"><span className="brand-mark"><Layers3 size={23} strokeWidth={2.4}/></span><span>TaskFlow</span><button className="close-nav" aria-label="Close navigation" onClick={() => setOpen(false)}><X size={20}/></button></div>
      <div className="nav-label">WORKSPACE</div>
      <nav aria-label="Main navigation">{items.map(([label, Icon]) => <button key={label} className={`nav-item ${page === label ? 'active' : ''}`} onClick={() => { navigate(label); setOpen(false); }}>
        <Icon size={19} strokeWidth={1.9}/><span>{label}</span>{label === 'All Tasks' && <span className="nav-count">{tasks.length}</span>}
      </button>)}</nav>
      <div className="sidebar-bottom"><div className="workspace-icon"><Layers3 size={18}/></div><div><strong>Personal workspace</strong><small>TaskFlow workspace</small></div></div>
    </aside>
  </>;
}
