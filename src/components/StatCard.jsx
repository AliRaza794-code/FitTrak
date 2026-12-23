export default function StatCard({ icon: Icon, label, value, color = '#0F9D8A' }) {
  return (
    <div className="card flex items-center gap-4">
      <div className="w-12 h-12 rounded-2xl grid place-items-center text-white" style={{ background: 'linear-gradient(135deg,' + color + ',#14213D)' }}><Icon size={22} /></div>
      <div><p className="text-sm text-slate-500">{label}</p><p className="text-2xl font-extrabold">{value}</p></div>
    </div>
  );
}
