import { Calendar, Clock, Flame, Eye, Pencil, Trash2 } from 'lucide-react';
import { cal, vol } from '../utils/storage';
export default function WorkoutCard({ w, onView, onEdit, onDelete }) {
  return (
    <div className="card flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
      <div>
        <div className="flex items-center gap-2">
          <h4 className="font-bold text-lg">{w.name}</h4>
          <span className="text-xs px-2 py-0.5 rounded-full bg-teal/15 text-teal font-semibold">{w.category}</span>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-500 mt-1">
          <span className="flex items-center gap-1"><Calendar size={14} /> {w.date}</span>
          <span className="flex items-center gap-1"><Clock size={14} /> {w.duration} min</span>
          <span className="flex items-center gap-1"><Flame size={14} /> {cal(w)} kcal</span>
          <span>{vol(w)} kg volume</span>
        </div>
      </div>
      <div className="flex gap-2">
        {onView && <button className="btn-o !px-3" onClick={() => onView(w)}><Eye size={16} /></button>}
        {onEdit && <button className="btn-o !px-3" onClick={() => onEdit(w)}><Pencil size={16} /></button>}
        {onDelete && <button className="btn-o !px-3 text-orange" onClick={() => onDelete(w)}><Trash2 size={16} /></button>}
      </div>
    </div>
  );
}
