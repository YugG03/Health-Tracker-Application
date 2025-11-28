import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLogout } from '../hooks/useAuth'
import { useStore } from '../store/useStore'
import ToggleDark from './ToggleDark'

const Navbar: React.FC = () => {
  const logout = useLogout()
  const navigate = useNavigate()
  const user = useStore((s) => s.user)
  return (
    <nav className="w-full bg-white dark:bg-slate-800 border-b dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-lg font-bold">HabitTracker</Link>
          <Link to="/habits" className="text-sm text-slate-600 dark:text-slate-300">Habits</Link>
          <Link to="/dashboard" className="text-sm text-slate-600 dark:text-slate-300">Dashboard</Link>
        </div>
        <div className="flex items-center gap-3">
          <ToggleDark />
          {user ? (
            <>
              <div className="text-sm">{user.name || user.email}</div>
              <button
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
                className="text-sm px-3 py-1 bg-red-500 text-white rounded"
              >Logout</button>
            </>
          ) : (
            <Link to="/login" className="text-sm px-3 py-1 bg-indigo-600 text-white rounded">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
