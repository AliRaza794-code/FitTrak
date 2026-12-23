import { createContext, useContext, useEffect, useState } from 'react';
import { load, save, uid, hash } from '../utils/storage';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
const getSid = () => localStorage.getItem('ft_session') || sessionStorage.getItem('ft_session');

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => load('ft_users', []));
  const [sid, setSid] = useState(getSid);
  const [workouts, setWorkouts] = useState(() => { const s = getSid(); return s ? load('ft_workouts_' + s, []) : []; });
  const [toast, setToast] = useState(null);
  const user = users.find((u) => u.id === sid) || null;

  useEffect(() => { document.documentElement.classList.toggle('dark', user?.theme === 'dark'); }, [user?.theme]);

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };
  const startSession = (id, remember) => {
    localStorage.removeItem('ft_session'); sessionStorage.removeItem('ft_session');
    (remember ? localStorage : sessionStorage).setItem('ft_session', id);
    setWorkouts(load('ft_workouts_' + id, []));
    setSid(id);
  };
  const signup = async ({ name, email, password }) => {
    const mail = email.trim().toLowerCase();
    if (users.some((u) => u.email === mail)) return 'This email is already registered.';
    const u = { id: uid(), name: name.trim(), email: mail, pass: await hash(password), goal: 'Build Muscle', weight: '', height: '', dailyGoal: 45, theme: 'light' };
    const list = [...users, u];
    setUsers(list); save('ft_users', list);
    startSession(u.id, true);
    return null;
  };
  const login = async ({ email, password, remember }) => {
    const u = users.find((x) => x.email === email.trim().toLowerCase());
    if (!u || u.pass !== (await hash(password))) return 'Invalid email or password.';
    startSession(u.id, remember);
    return null;
  };
  const logout = () => {
    localStorage.removeItem('ft_session'); sessionStorage.removeItem('ft_session');
    setSid(null); setWorkouts([]); notify('You have been logged out successfully.');
  };
  const updateUser = (patch) => {
    if (patch.email && users.some((u) => u.id !== user.id && u.email === patch.email.trim().toLowerCase())) return 'Email already in use.';
    const list = users.map((u) => (u.id === user.id ? { ...u, ...patch, ...(patch.email ? { email: patch.email.trim().toLowerCase() } : {}) } : u));
    setUsers(list); save('ft_users', list);
    return null;
  };
  const persist = (list) => { setWorkouts(list); save('ft_workouts_' + user.id, list); };
  const saveWorkout = (w) => persist(workouts.some((x) => x.id === w.id) ? workouts.map((x) => (x.id === w.id ? w : x)) : [w, ...workouts]);
  const deleteWorkout = (id) => persist(workouts.filter((w) => w.id !== id));
  const addMany = (list) => persist([...list, ...workouts]);

  return (
    <Ctx.Provider value={{ user, workouts, toast, notify, signup, login, logout, updateUser, saveWorkout, deleteWorkout, addMany }}>
      {children}
    </Ctx.Provider>
  );
}
