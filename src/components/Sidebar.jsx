import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Dumbbell, History, BarChart3, Settings as Cog, X } from 'lucide-react';

const links = [
  ['/', 'Dashboard', LayoutDashboard], ['/log', 'Log Workout', PlusCircle], ['/exercises', 'Exercise Library', Dumbbell],
  ['/history', 'Workout History', History], ['/analytics', 'Analytics', BarChart3], ['/settings', 'Settings', Cog]
];
export default function Sidebar({ open, close }) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={close} />}
      <aside className={'fixed inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-navy to-[#0b1328] text-white p-5 flex flex-col transition-transform lg:translate-x-0 ' + (open ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-teal to-orange"><Dumbbell size={22} /></div>
            <span className="text-2xl font-extrabold">FitTrack</span>
          </div>
          <button className="lg:hidden" onClick={close}><X /></button>
        </div>
        <nav className="space-y-1">
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={close}
              className={({ isActive }) => 'flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ' + (isActive ? 'bg-teal text-white shadow-lg' : 'text-slate-300 hover:bg-white/10')}>
              <Icon size={20} /> {label}
            </NavLink>
          ))}
        </nav>
        <p className="mt-auto text-xs text-slate-400">Train hard. Track smart.</p>
      </aside>
    </>
  );
}
