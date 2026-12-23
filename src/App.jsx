import { useState } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import LogWorkout from './pages/LogWorkout.jsx';
import Exercises from './pages/Exercises.jsx';
import WorkoutHistory from './pages/WorkoutHistory.jsx';
import Analytics from './pages/Analytics.jsx';
import Settings from './pages/Settings.jsx';

function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen lg:pl-64">
      <Sidebar open={open} close={() => setOpen(false)} />
      <Navbar onMenu={() => setOpen(true)} />
      <main className="p-4 md:p-8"><Outlet /></main>
    </div>
  );
}
function Public({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : children;
}
export default function App() {
  const { toast } = useAuth();
  return (
    <>
      <Routes>
        <Route path="/login" element={<Public><Login /></Public>} />
        <Route path="/signup" element={<Public><Signup /></Public>} />
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/log" element={<LogWorkout />} />
          <Route path="/log/:id" element={<LogWorkout />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/history" element={<WorkoutHistory />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {toast && <div className="fixed bottom-5 right-5 z-[60] bg-navy text-white px-5 py-3 rounded-xl shadow-2xl page">{toast}</div>}
    </>
  );
}
