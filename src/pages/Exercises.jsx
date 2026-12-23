import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import ExerciseCard from '../components/ExerciseCard.jsx';
import { EXERCISES, CATEGORIES, MUSCLES } from '../data/dummyData';
import { useAuth } from '../context/AuthContext.jsx';

export default function Exercises() {
  const nav = useNavigate();
  const { notify } = useAuth();
  const [q, setQ] = useState(''), [cat, setCat] = useState(''), [mus, setMus] = useState('');
  const list = EXERCISES.filter((e) => e.name.toLowerCase().includes(q.toLowerCase()) && (!cat || e.category === cat) && (!mus || e.muscle === mus));
  const add = (ex) => { sessionStorage.setItem('ft_draft', ex.name); notify(ex.name + ' added to a new workout.'); nav('/log'); };
  return (
    <div className="page space-y-6">
      <h1 className="text-2xl font-extrabold">Exercise Library</h1>
      <div className="card grid md:grid-cols-3 gap-3">
        <div className="relative"><Search size={18} className="absolute left-3 top-3 text-slate-400" /><input className="input pl-10" placeholder="Search exercises" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="input" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <select className="input" value={mus} onChange={(e) => setMus(e.target.value)}><option value="">All muscle groups</option>{MUSCLES.map((m) => <option key={m}>{m}</option>)}</select>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{list.map((ex) => <ExerciseCard key={ex.name} ex={ex} onAdd={add} />)}</div>
      {list.length === 0 && <p className="text-slate-500">No exercises match your filters.</p>}
    </div>
  );
}
