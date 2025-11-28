import React from 'react'
import { format } from 'date-fns'

type Props = {
  days: Date[]
  historySet: Set<string>
  onToggle: (dateStr: string) => void
}

const CalendarGrid: React.FC<Props> = ({ days, historySet, onToggle }) => {
  return (
    <div>
      <div className="grid grid-cols-7 gap-1">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>(
          <div key={d} className="text-xs text-center text-slate-500">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 mt-2">
        {days.map((d) => {
          const key = format(d, 'yyyy-MM-dd')
          const completed = historySet.has(key)
          const isFuture = d > new Date()
          const cls = completed ? 'bg-green-400 text-white' : isFuture ? 'bg-slate-200 text-slate-600 dark:bg-slate-700' : 'bg-red-200 text-red-800'
          return (
            <button
              key={key}
              onClick={() => onToggle(key)}
              className={`p-2 h-14 rounded flex items-start justify-start ${cls}`}
            >
              <div className="text-xs">{format(d, 'd')}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CalendarGrid
