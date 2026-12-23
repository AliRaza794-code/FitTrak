import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Sun, Moon, LogOut, Settings as Cog } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar({ onMenu }) {
  const { user, logout, updateUser } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const dark = user.theme === 'dark';
  const doLogout = () => { logout(); nav('/login'); };
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-4 md:px-8 py-3 bg-white/80 dark:bg-[#0c1424]/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <button className="lg:hidden p-2" onClick={onMenu}><Menu /></button>
      <p className="hidden lg:block font-semibold text-slate-500">Welcome back, {user.name.split(' ')[0]}</p>
      <div className="flex items-center gap-3 relative">
        <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700" onClick={() => updateUser({ theme: dark ? 'light' : 'dark' })}>
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button onClick={() => setOpen(!open)} className="flex items-center gap-2">
          <span className="w-10 h-10 rounded-full bg-gradient-to-br from-teal to-navy text-white grid place-items-center font-bold">{user.name[0].toUpperCase()}</span>
        </button>
        {open && (
          <div className="absolute right-0 top-14 w-56 card !p-2 page" onClick={() => setOpen(false)}>
            <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-700 mb-1">
              <p className="font-semibold truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
            <Link to="/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"><Cog size={16} /> Settings</Link>
            <button onClick={doLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-orange hover:bg-slate-100 dark:hover:bg-slate-700"><LogOut size={16} /> Logout</button>
          </div>
        )}
      </div>
    </header>
  );
}
