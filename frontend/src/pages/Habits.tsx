import React, { useEffect, useMemo, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import API from '../api/client'
import { Habit } from '../types'
import CalendarGrid from '../components/CalenderGrid'
import HabitCard from '../components/HabitCard'
import { buildMonthGrid } from '../hooks/useCalender'
import { format } from 'date-fns'

const HabitsPage: React.FC = () => {
  const qc = useQueryClient()

  const { data: habits = [] as Habit[] } = useQuery({
    queryKey: ['habits'],
    queryFn: async (): Promise<Habit[]> => {
      const res = await API.get<Habit[]>('/habits')
      return res.data
    },
  })

  const toggleMutation = useMutation({
    mutationFn: async ({ id, date }: { id: string; date: string }) => {
      const res = await API.post(`/habits/${id}/toggle`, { date })
      return res.data
    },
  })

  const archiveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await API.post(`/habits/${id}/archive`)
      return res.data
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await API.delete(`/habits/${id}`)
      return res.data
    },
  })

  // invalidate when mutations succeed
  useEffect(() => {
    if (toggleMutation.isSuccess) qc.invalidateQueries({ queryKey: ['habits'] })
  }, [toggleMutation.isSuccess, qc])

  useEffect(() => {
    if (archiveMutation.isSuccess) qc.invalidateQueries({ queryKey: ['habits'] })
  }, [archiveMutation.isSuccess, qc])

  useEffect(() => {
    if (deleteMutation.isSuccess) qc.invalidateQueries({ queryKey: ['habits'] })
  }, [deleteMutation.isSuccess, qc])

  const [selected, setSelected] = useState<Habit | null>(null)
  const [filter, setFilter] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('createdAt')
  useEffect(()=>{ if (habits.length && !selected) setSelected(habits[0]) },[habits])

  const filtered = useMemo(()=>{
    let arr = [...habits] // copy before sorting
    if (filter) arr = arr.filter(h=>h.name.toLowerCase().includes(filter.toLowerCase()))
    if (category !== 'All') arr = arr.filter(h=>h.category === category)
    if (sortBy === 'streak') arr = arr.sort((a:any,b:any)=> (b.streaks?.currentStreak || 0) - (a.streaks?.currentStreak || 0))
    if (sortBy === 'createdAt') arr = arr.sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    return arr
  },[habits, filter, category, sortBy])

  const monthDays = useMemo(()=> buildMonthGrid(new Date()), [])

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <div className="flex gap-2">
            <input className="p-2 border rounded flex-1" placeholder="Search habits" value={filter} onChange={(e)=>setFilter(e.target.value)} />
            <select value={category} onChange={(e)=>setCategory(e.target.value)} className="p-2 border rounded">
              <option>All</option>
              <option>Health</option>
              <option>Study</option>
              <option>Work</option>
              <option>Personal</option>
              <option>Custom</option>
            </select>
          </div>
          <div className="mt-3 space-y-2">
            {filtered.map(h=>(
              <div key={h._id} onClick={()=>setSelected(h)} className={`p-2 rounded cursor-pointer ${selected?._id===h._id ? 'border-2 border-indigo-500' : 'border'}`}>
                <div className="flex justify-between">
                  <div className="font-semibold">{h.name}</div>
                  <div className="text-xs text-slate-500">{h.streaks?.currentStreak || 0}⭐</div>
                </div>
                <div className="text-xs text-slate-500">{h.category} • {h.frequency}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          {!selected && <div>Select a habit</div>}
          {selected && (
            <div className="space-y-4">
              <HabitCard habit={selected}
                onToggleToday={()=>{
                  const date = format(new Date(), 'yyyy-MM-dd')
                  toggleMutation.mutate({ id: selected._id, date })
                }}
                onEdit={()=>alert('Open editor (implement modal)')}
                onArchive={()=>archiveMutation.mutate(selected._id)}
              />
              <div className="bg-white dark:bg-slate-800 p-3 rounded shadow">
                <h4 className="font-semibold mb-2">Monthly view</h4>
                <CalendarGrid days={monthDays} historySet={new Set(selected.history)} onToggle={(d)=> toggleMutation.mutate({ id: selected._id, date: d })} />
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={()=>deleteMutation.mutate(selected._id)}>Delete Habit</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default HabitsPage
