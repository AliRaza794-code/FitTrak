export const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
export const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
// Demo only: passwords are hashed (SHA-256) before saving, never stored as plain text.
export const hash = async (s) => {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('fittrack:' + s));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
};
export const today = () => new Date().toLocaleDateString('en-CA');
export const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toLocaleDateString('en-CA'); };
export const vol = (w) => w.exercises.reduce((a, e) => a + e.sets.reduce((b, s) => b + (+s.weight || 0) * (+s.reps || 0), 0), 0);
export const cal = (w) => Math.round(w.duration * (w.category === 'Cardio' ? 10 : 6));
export const streak = (ws) => {
  const set = new Set(ws.map((w) => w.date));
  let n = 0, i = set.has(today()) ? 0 : 1;
  while (set.has(daysAgo(i))) { n++; i++; }
  return n;
};
export const last7 = (ws) => Array.from({ length: 7 }, (_, k) => {
  const d = daysAgo(6 - k);
  return { day: new Date(d + 'T00:00').toLocaleDateString('en', { weekday: 'short' }), minutes: ws.filter((w) => w.date === d).reduce((a, w) => a + Number(w.duration), 0) };
});
