import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { AuthShell, PwdInput } from './Login.jsx';

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email address.';
    if (f.password.length < 6) er.password = 'Password must be at least 6 characters.';
    if (f.confirm !== f.password) er.confirm = 'Passwords do not match.';
    setErr(er);
    if (Object.keys(er).length) return;
    const msg = await signup(f);
    if (msg) setErr({ form: msg }); else nav('/');
  };
  return (
    <AuthShell title="Create your account" sub="Start tracking your workouts today.">
      <form onSubmit={submit} className="space-y-4">
        {err.form && <p className="err bg-orange/10 p-3 rounded-xl">{err.form}</p>}
        <div><input className="input" placeholder="Full name" value={f.name} onChange={set('name')} />{err.name && <p className="err">{err.name}</p>}</div>
        <div><input className="input" type="email" placeholder="Email address" value={f.email} onChange={set('email')} />{err.email && <p className="err">{err.email}</p>}</div>
        <PwdInput placeholder="Password" value={f.password} error={err.password} onChange={set('password')} />
        <PwdInput placeholder="Confirm password" value={f.confirm} error={err.confirm} onChange={set('confirm')} />
        <button className="btn w-full">Create Account</button>
        <p className="text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="text-teal font-semibold">Login</Link></p>
      </form>
    </AuthShell>
  );
}
