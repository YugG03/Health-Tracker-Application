import React from 'react'

const Achievements: React.FC<{ items: string[] }> = ({ items }) => {
  return (
    <div className="p-3 bg-white dark:bg-slate-800 rounded shadow">
      <h3 className="font-semibold">Achievements</h3>
      {items.length === 0 ? <div className="text-sm text-slate-500 mt-2">No achievements yet</div> : (
        <ul className="mt-2 space-y-2">
          {items.map((a, i) => (
            <li key={i} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">🏅</div>
              <div>{a}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Achievements
