import React from 'react'
import { Habit } from '../types'
import { format } from 'date-fns'

const HabitCard: React.FC<{ habit: Habit; onToggleToday: () => void; onEdit: () => void; onArchive: () => void }> = ({ habit, onToggleToday, onEdit, onArchive }) => {
  const todayKey = format(new Date(), 'yyyy-MM-dd')
  const doneToday = habit.history.includes(todayKey)
  return (
    <div className="p-3 bg-white dark:bg-slate-800 rounded shadow">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold">{habit.name}</h4>
          <div className="text-xs text-slate-500">{habit.category} • {habit.frequency}</div>
          <div className="text-xs mt-2">Created: {new Date(habit.createdAt).toLocaleDateString()}</div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button onClick={onToggleToday} className={`px-2 py-1 rounded ${doneToday ? 'bg-green-500 text-white' : 'bg-slate-200'}`}>
            {doneToday ? 'Done' : 'Mark Done'}
          </button>
          <button onClick={onEdit} className="text-sm text-indigo-600">Edit</button>
          <button onClick={onArchive} className="text-sm text-red-600">Archive</button>
        </div>
      </div>
    </div>
  )
}

export default HabitCard
