import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, LogOut, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const GOALS = ['Build Muscle', 'Lose Weight', 'Improve Endurance', 'Stay Active'];
export default function Settings() {
  const { user, updateUser, logout, notify } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: user.name, email: user.email, goal: user.goal, weight: user.weight, height: user.height, dailyGoal: user.dailyGoal });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email.';
    if (!(Number(f.dailyGoal) > 0)) er.dailyGoal = 'Enter minutes above 0.';
    setErr(er);
    if (Object.keys(er).length) return;
    const msg = updateUser({ ...f, name: f.name.trim(), dailyGoal: Number(f.dailyGoal) });
    if (msg) setErr({ email: msg }); else notify('Settings saved.');
  };
  return (
    <form onSubmit={submit} className="page space-y-6 max-w-3xl">
      <h1 className="text-2xl font-extrabold">Settings</h1>
      <div className="card grid sm:grid-cols-2 gap-4">
        <h3 className="font-bold sm:col-span-2">Profile</h3>
        <div><label className="text-sm font-semibold">Full name</label><input className="input" value={f.name} onChange={set('name')} />{err.name && <p className="err">{err.name}</p>}</div>
        <div><label className="text-sm font-semibold">Email</label><input className="input" value={f.email} onChange={set('email')} />{err.email && <p className="err">{err.email}</p>}</div>
        <div><label className="text-sm font-semibold">Weight (kg)</label><input className="input" type="number" value={f.weight} onChange={set('weight')} /></div>
        <div><label className="text-sm font-semibold">Height (cm)</label><input className="input" type="number" value={f.height} onChange={set('height')} /></div>
      </div>
      <div className="card grid sm:grid-cols-2 gap-4">
        <h3 className="font-bold sm:col-span-2">Fitness Goals</h3>
        <div><label className="text-sm font-semibold">Main goal</label><select className="input" value={f.goal} onChange={set('goal')}>{GOALS.map((g) => <option key={g}>{g}</option>)}</select></div>
        <div><label className="text-sm font-semibold">Daily workout goal (min)</label><input className="input" type="number" value={f.dailyGoal} onChange={set('dailyGoal')} />{err.dailyGoal && <p className="err">{err.dailyGoal}</p>}</div>
      </div>
      <div className="card">
        <h3 className="font-bold mb-3">Theme</h3>
        <div className="flex gap-3">
          <button type="button" className={user.theme !== 'dark' ? 'btn' : 'btn-o'} onClick={() => updateUser({ theme: 'light' })}><Sun size={18} /> Light</button>
          <button type="button" className={user.theme === 'dark' ? 'btn' : 'btn-o'} onClick={() => updateUser({ theme: 'dark' })}><Moon size={18} /> Dark</button>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <button className="btn"><Save size={18} /> Save settings</button>
        <button type="button" className="btn-d" onClick={() => { logout(); nav('/login'); }}><LogOut size={18} /> Logout</button>
      </div>
    </form>
  );
}
