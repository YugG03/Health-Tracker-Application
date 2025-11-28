import React, { useEffect } from 'react'
import { useStore } from '../store/useStore'

const ToggleDark: React.FC = () => {
  const dark = useStore((s) => s.dark)
  const toggle = useStore((s) => s.toggleDark)
  useEffect(() => {
    if (dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [dark])
  return (
    <button onClick={toggle} className="px-2 py-1 border rounded">
      {dark ? '🌙 Dark' : '☀️ Light'}
    </button>
  )
}

export default ToggleDark
