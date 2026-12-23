import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { CATEGORIES, EXERCISES } from '../data/dummyData';
import { uid, today } from '../utils/storage';

const newEx = (name) => ({ id: uid(), name, sets: [{ weight: '', reps: '' }] });

export default function LogWorkout() {
  const { id } = useParams();
  const nav = useNavigate();
  const { workouts, saveWorkout, notify } = useAuth();
  const [f, setF] = useState(() => {
    const ex = id && workouts.find((w) => w.id === id);
    if (ex) return JSON.parse(JSON.stringify(ex));
    const d = sessionStorage.getItem('ft_draft');
    return { name: '', date: today(), category: 'Strength', duration: '', exercises: d ? [newEx(d)] : [] };
  });
  const [pick, setPick] = useState(EXERCISES[0].name);
  const [err, setErr] = useState({});
  useEffect(() => { sessionStorage.removeItem('ft_draft'); }, []);

  const setEx = (i, fn) => setF({ ...f, exercises: f.exercises.map((e, j) => (j === i ? fn(e) : e)) });
  const setSet = (i, k, key, val) => setEx(i, (e) => ({ ...e, sets: e.sets.map((s, j) => (j === k ? { ...s, [key]: val } : s)) }));

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Workout name is required.';
    if (!f.date) er.date = 'Date is required.';
    if (!(Number(f.duration) > 0)) er.duration = 'Enter a duration in minutes.';
    if (f.exercises.length === 0) er.ex = 'Add at least one exercise.';
    else if (f.exercises.some((x) => x.sets.length === 0 || x.sets.some((s) => !(Number(s.reps) > 0) || Number(s.weight) < 0 || s.weight === '')))
      er.ex = 'Every set needs weight (0 for bodyweight) and reps above 0.';
    setErr(er);
    if (Object.keys(er).length) return;
    saveWorkout({ ...f, id: f.id || uid(), duration: Number(f.duration) });
    notify(id ? 'Workout updated.' : 'Workout saved.');
    nav('/history');
  };

  return (
    <form onSubmit={submit} className="page space-y-6 max-w-4xl">
      <h1 className="text-2xl font-extrabold">{id ? 'Edit Workout' : 'Log Workout'}</h1>
      <div className="card grid sm:grid-cols-2 gap-4">
        <div><label className="text-sm font-semibold">Workout name</label><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Push Day" />{err.name && <p className="err">{err.name}</p>}</div>
        <div><label className="text-sm font-semibold">Date</label><input className="input" type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />{err.date && <p className="err">{err.date}</p>}</div>
        <div><label className="text-sm font-semibold">Category</label><select className="input" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="text-sm font-semibold">Duration (minutes)</label><input className="input" type="number" min="1" value={f.duration} onChange={(e) => setF({ ...f, duration: e.target.value })} />{err.duration && <p className="err">{err.duration}</p>}</div>
      </div>
      <div className="card flex flex-col sm:flex-row gap-3">
        <select className="input" value={pick} onChange={(e) => setPick(e.target.value)}>{EXERCISES.map((x) => <option key={x.name}>{x.name}</option>)}</select>
        <button type="button" className="btn whitespace-nowrap" onClick={() => setF({ ...f, exercises: [...f.exercises, newEx(pick)] })}><Plus size={16} /> Add exercise</button>
      </div>
      {err.ex && <p className="err">{err.ex}</p>}
      {f.exercises.map((ex, i) => (
        <div key={ex.id} className="card">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-lg">{ex.name}</h3>
            <button type="button" className="text-orange" onClick={() => setF({ ...f, exercises: f.exercises.filter((_, j) => j !== i) })}><Trash2 size={18} /></button>
          </div>
          {ex.sets.map((s, k) => (
            <div key={k} className="flex items-center gap-2 mb-2">
              <span className="w-12 text-sm text-slate-500">Set {k + 1}</span>
              <input className="input" type="number" min="0" placeholder="Weight (kg)" value={s.weight} onChange={(e) => setSet(i, k, 'weight', e.target.value)} />
              <input className="input" type="number" min="1" placeholder="Reps" value={s.reps} onChange={(e) => setSet(i, k, 'reps', e.target.value)} />
              <button type="button" className="text-orange p-2" onClick={() => setEx(i, (x) => ({ ...x, sets: x.sets.filter((_, j) => j !== k) }))}><Trash2 size={16} /></button>
            </div>
          ))}
          <button type="button" className="btn-o mt-2" onClick={() => setEx(i, (x) => ({ ...x, sets: [...x.sets, { weight: '', reps: '' }] }))}><Plus size={16} /> Add set</button>
        </div>
      ))}
      <button className="btn"><Save size={18} /> Save workout</button>
    </form>
  );
}
