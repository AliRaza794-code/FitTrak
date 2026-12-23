import { Dumbbell, Plus } from 'lucide-react';
const lv = { Beginner: 'bg-green-100 text-green-700', Intermediate: 'bg-amber-100 text-amber-700', Advanced: 'bg-red-100 text-red-700' };
export default function ExerciseCard({ ex, onAdd }) {
  return (
    <div className="card flex flex-col">
      <div className="flex items-start justify-between mb-3">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-navy to-teal text-white grid place-items-center"><Dumbbell size={20} /></div>
        <span className={'text-xs px-2 py-1 rounded-full font-semibold ' + lv[ex.level]}>{ex.level}</span>
      </div>
      <h4 className="font-bold text-lg">{ex.name}</h4>
      <p className="text-sm text-slate-500 mb-2">{ex.category} - {ex.muscle} - {ex.equipment}</p>
      <p className="text-sm flex-1">{ex.desc}</p>
      <button className="btn mt-4" onClick={() => onAdd(ex)}><Plus size={16} /> Add to workout</button>
    </div>
  );
}
