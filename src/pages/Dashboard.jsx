import { Link, useNavigate } from 'react-router-dom';
import { Dumbbell, Clock, Flame, Zap, PlusCircle, Library, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import StatCard from '../components/StatCard.jsx';
import WorkoutCard from '../components/WorkoutCard.jsx';
import ProgressChart from '../components/ProgressChart.jsx';
import { cal, vol, streak, last7, today, daysAgo } from '../utils/storage';
import { makeSample } from '../data/dummyData';

export default function Dashboard() {
  const { user, workouts, addMany } = useAuth();
  const nav = useNavigate();
  const mins = workouts.reduce((a, w) => a + Number(w.duration), 0);
  const cals = workouts.reduce((a, w) => a + cal(w), 0);
  const todayMin = workouts.filter((w) => w.date === today()).reduce((a, w) => a + Number(w.duration), 0);
  const weekCount = workouts.filter((w) => w.date >= daysAgo(6)).length;
  const sorted = [...workouts].sort((a, b) => b.date.localeCompare(a.date));
  const trend = [...sorted].reverse().slice(-10).map((w) => ({ date: w.date.slice(5), volume: vol(w) }));
  const goals = [['Workout minutes today', todayMin, user.dailyGoal || 45], ['Workouts this week', weekCount, 4], ['Workout logged today', todayMin > 0 ? 1 : 0, 1]];
  return (
    <div className="page space-y-6">
      <div className="rounded-3xl p-6 md:p-8 text-white bg-gradient-to-r from-navy via-[#1b3a5c] to-teal shadow-soft">
        <h1 className="text-2xl md:text-3xl font-extrabold">Welcome back, {user.name.split(' ')[0]}!</h1>
        <p className="text-slate-200 mt-1">Goal: {user.goal}. Let's crush today's session.</p>
        <div className="flex flex-wrap gap-3 mt-5">
          <Link to="/log" className="btn !bg-none !bg-orange"><PlusCircle size={18} /> Log Workout</Link>
          <Link to="/exercises" className="btn-o !text-white !border-white/50 hover:!bg-white/10"><Library size={18} /> Exercises</Link>
          <Link to="/analytics" className="btn-o !text-white !border-white/50 hover:!bg-white/10"><BarChart3 size={18} /> Analytics</Link>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={Dumbbell} label="Total Workouts" value={workouts.length} />
        <StatCard icon={Clock} label="Total Duration" value={mins + ' min'} color="#14213D" />
        <StatCard icon={Flame} label="Calories Burned" value={cals} color="#E4572E" />
        <StatCard icon={Zap} label="Current Streak" value={streak(workouts) + ' days'} color="#0F9D8A" />
      </div>
      {workouts.length === 0 && (
        <div className="card text-center">
          <p className="mb-3">No workouts yet. Log your first one, or load sample data to explore the app.</p>
          <button className="btn" onClick={() => addMany(makeSample())}>Load sample workouts</button>
        </div>
      )}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card"><h3 className="font-bold mb-3">Weekly Activity (minutes)</h3><ProgressChart data={last7(workouts)} x="day" y="minutes" /></div>
        <div className="card"><h3 className="font-bold mb-3">Workout Progress (volume kg)</h3><ProgressChart type="line" data={trend} x="date" y="volume" color="#E4572E" /></div>
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-bold">Recent Workouts</h3>
          {sorted.slice(0, 3).map((w) => <WorkoutCard key={w.id} w={w} onView={() => nav('/history')} />)}
          {sorted.length === 0 && <p className="text-slate-500">Nothing logged yet.</p>}
        </div>
        <div className="card">
          <h3 className="font-bold mb-4">Today's Goals</h3>
          {goals.map(([label, v, g]) => (
            <div key={label} className="mb-4">
              <div className="flex justify-between text-sm mb-1"><span>{label}</span><span>{v}/{g}</span></div>
              <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-gradient-to-r from-teal to-orange transition-all" style={{ width: Math.min(100, (v / g) * 100) + '%' }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
