import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import HabitsPage from "./pages/Habits";
import Navbar from "./components/Navbar";
import { useMe } from "./hooks/useAuth";
import { useStore } from "./store/useStore";
import { useNotifications } from "./hooks/useNotifications";
import UserDetails from "./pages/UserDetails";

const Private = ({ children }: any) => {
  const token = localStorage.getItem("token");
  const { data, isLoading } = useMe();
  console.log("Private route - user data:", data);
  console.log("Private route - isLoading:", isLoading);
  debugger;
  console.log(token);
  debugger;
  // if no token at all, force login
  if (!token) {
    console.log("Entered No Token If");
    debugger;
    return <Navigate to="/login" replace />;
  }

  // if token exists but user is loading from /auth/me
  if (isLoading) {
    console.log("Entered isLoading If");
    debugger;
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // if user fetch failed or null, remove token and redirect
  if (!data) {
    console.log("Entered No Data If");
    debugger;
    localStorage.removeItem("token");
    return <Navigate to="/login" replace />;
  }

  return children;
};

const App: React.FC = () => {
  const dark = useStore((s: { dark: any }) => s.dark);
  const { scheduleTodayReminders } = useNotifications();

  // schedule simple reminders when landing
  React.useEffect(() => {
    scheduleTodayReminders();
  }, []);

  React.useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <Private>
              <UserDetails />
            </Private>
          }
        />
        <Route
          path="/dashboard"
          element={
            <Private>
              <Dashboard />
            </Private>
          }
        />
        <Route
          path="/habits"
          element={
            <Private>
              <HabitsPage />
            </Private>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App;
