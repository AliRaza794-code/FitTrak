import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Dumbbell, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export function AuthShell({ title, sub, children }) {
  return (
    <div className="min-h-screen grid place-items-center p-4 bg-gradient-to-br from-navy via-[#1b3a5c] to-teal relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-orange/30 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-teal/40 blur-3xl" />
      <div className="relative w-full max-w-md bg-white/95 backdrop-blur rounded-3xl shadow-2xl p-8 page text-navy">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal to-navy text-white"><Dumbbell /></div>
          <span className="text-2xl font-extrabold">FitTrack</span>
        </div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-slate-500 mb-6">{sub}</p>
        {children}
      </div>
    </div>
  );
}
export function PwdInput({ value, onChange, placeholder, error }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <div className="relative">
        <input className="input pr-11" type={show ? 'text' : 'password'} value={value} onChange={onChange} placeholder={placeholder} />
        <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-slate-400">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
      </div>
      {error && <p className="err">{error}</p>}
    </div>
  );
}
export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ email: '', password: '', remember: true });
  const [err, setErr] = useState({});
  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email address.';
    if (!f.password) er.password = 'Password is required.';
    setErr(er);
    if (Object.keys(er).length) return;
    const msg = await login(f);
    if (msg) setErr({ form: msg }); else nav('/');
  };
  return (
    <AuthShell title="Welcome back" sub="Log in to continue your training.">
      <form onSubmit={submit} className="space-y-4">
        {err.form && <p className="err bg-orange/10 p-3 rounded-xl">{err.form}</p>}
        <div>
          <input className="input" type="email" placeholder="Email address" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          {err.email && <p className="err">{err.email}</p>}
        </div>
        <PwdInput placeholder="Password" value={f.password} error={err.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={f.remember} onChange={(e) => setF({ ...f, remember: e.target.checked })} /> Remember me
        </label>
        <button className="btn w-full">Login</button>
        <p className="text-center text-sm text-slate-500">New here? <Link to="/signup" className="text-teal font-semibold">Create an account</Link></p>
      </form>
    </AuthShell>
  );
}
