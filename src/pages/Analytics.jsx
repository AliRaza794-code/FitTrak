import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import ProgressChart from '../components/ProgressChart.jsx';
import { vol, last7, today } from '../utils/storage';

export default function Analytics() {
  const { workouts } = useAuth();
  const names = [...new Set(workouts.flatMap((w) => w.exercises.map((e) => e.name)))];
  const [sel, setSel] = useState('');
  const ex = sel || names[0] || '';
  const monthly = Array.from({ length: 6 }, (_, k) => {
    const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - (5 - k));
    const key = d.toLocaleDateString('en-CA').slice(0, 7);
    return { month: d.toLocaleDateString('en', { month: 'short' }), workouts: workouts.filter((w) => w.date.startsWith(key)).length };
  });
  const prog = workouts.filter((w) => w.exercises.some((e) => e.name === ex)).sort((a, b) => a.date.localeCompare(b.date)).map((w) => {
    const sets = w.exercises.filter((e) => e.name === ex).flatMap((e) => e.sets);
    return { date: w.date.slice(5), maxWeight: Math.max(...sets.map((s) => Number(s.weight) || 0)), volume: sets.reduce((a, s) => a + (Number(s.weight) || 0) * (Number(s.reps) || 0), 0) };
  });
  const total = workouts.reduce((a, w) => a + vol(w), 0);
  const first = workouts.length ? workouts.reduce((m, w) => (w.date < m ? w.date : m), today()) : today();
  const weeks = Math.max(1, Math.ceil((new Date(today()) - new Date(first)) / 864e5 / 7));
  const counts = {};
  workouts.forEach((w) => w.exercises.forEach((e) => { counts[e.name] = (counts[e.name] || 0) + 1; }));
  const fav = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const stats = [
    ['Total training volume', total + ' kg'],
    ['Workout frequency', (workouts.length / weeks).toFixed(1) + ' / week'],
    ['Average duration', workouts.length ? Math.round(workouts.reduce((a, w) => a + Number(w.duration), 0) / workouts.length) + ' min' : '0 min'],
    ['Best session volume', workouts.length ? Math.max(...workouts.map(vol)) + ' kg' : '0 kg'],
    ['Longest workout', workouts.length ? Math.max(...workouts.map((w) => Number(w.duration))) + ' min' : '0 min'],
    ['Most trained exercise', fav ? fav[0] : '-']
  ];
  return (
    <div className="page space-y-6">
      <h1 className="text-2xl font-extrabold">Progress Analytics</h1>
      {workouts.length === 0 && <p className="card">Log some workouts to see your analytics.</p>}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {stats.map(([l, v]) => <div key={l} className="card"><p className="text-sm text-slate-500">{l}</p><p className="text-2xl font-extrabold text-teal">{v}</p></div>)}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card"><h3 className="font-bold mb-3">Weekly Workout Minutes</h3><ProgressChart data={last7(workouts)} x="day" y="minutes" /></div>
        <div className="card"><h3 className="font-bold mb-3">Monthly Workouts</h3><ProgressChart data={monthly} x="month" y="workouts" color="#14213D" /></div>
      </div>
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h3 className="font-bold">Exercise Progress</h3>
          <select className="input !w-auto" value={ex} onChange={(e) => setSel(e.target.value)}>{names.map((n) => <option key={n}>{n}</option>)}</select>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div><p className="text-sm text-slate-500 mb-1">Weight progression (max kg)</p><ProgressChart type="line" data={prog} x="date" y="maxWeight" color="#E4572E" /></div>
          <div><p className="text-sm text-slate-500 mb-1">Volume per workout (kg)</p><ProgressChart data={prog} x="date" y="volume" /></div>
        </div>
      </div>
    </div>
  );
}
