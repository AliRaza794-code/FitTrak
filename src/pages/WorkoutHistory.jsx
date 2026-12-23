import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import WorkoutCard from '../components/WorkoutCard.jsx';
import Modal from '../components/Modal.jsx';
import { CATEGORIES } from '../data/dummyData';
import { vol } from '../utils/storage';

export default function WorkoutHistory() {
  const { workouts, deleteWorkout, notify } = useAuth();
  const nav = useNavigate();
  const [q, setQ] = useState(''), [date, setDate] = useState(''), [cat, setCat] = useState('');
  const [view, setView] = useState(null), [del, setDel] = useState(null);
  const list = [...workouts]
    .filter((w) => w.name.toLowerCase().includes(q.toLowerCase()) && (!date || w.date === date) && (!cat || w.category === cat))
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="page space-y-6">
      <h1 className="text-2xl font-extrabold">Workout History</h1>
      <div className="card grid md:grid-cols-4 gap-3">
        <div className="relative md:col-span-2"><Search size={18} className="absolute left-3 top-3 text-slate-400" /><input className="input pl-10" placeholder="Search workouts" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <select className="input" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">All types</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div className="space-y-3">
        {list.map((w) => <WorkoutCard key={w.id} w={w} onView={setView} onEdit={(x) => nav('/log/' + x.id)} onDelete={setDel} />)}
        {list.length === 0 && <p className="text-slate-500">No workouts found.</p>}
      </div>
      <Modal open={!!view} title={view?.name} onClose={() => setView(null)}>
        {view && (
          <div className="space-y-3">
            <p className="text-sm text-slate-500">{view.date} - {view.category} - {view.duration} min - {vol(view)} kg volume</p>
            {view.exercises.map((e) => (
              <div key={e.id} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                <p className="font-semibold">{e.name}</p>
                {e.sets.map((s, i) => <p key={i} className="text-sm">Set {i + 1}: {s.weight} kg x {s.reps} reps</p>)}
              </div>
            ))}
          </div>
        )}
      </Modal>
      <Modal open={!!del} title="Delete workout?" onClose={() => setDel(null)}>
        <p className="mb-5">Are you sure you want to delete "{del?.name}"? This cannot be undone.</p>
        <div className="flex gap-3 justify-end">
          <button className="btn-o" onClick={() => setDel(null)}>Cancel</button>
          <button className="btn-d" onClick={() => { deleteWorkout(del.id); setDel(null); notify('Workout deleted.'); }}>Delete</button>
        </div>
      </Modal>
    </div>
  );
}
