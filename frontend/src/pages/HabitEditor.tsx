import React, { useState } from 'react'
import API from '../api/client'
import { useMutation, useQueryClient } from '@tanstack/react-query'

type Props = { onClose: ()=>void; editing?: any }

const HabitEditor: React.FC<Props> = ({ onClose, editing }) => {
  const [name, setName] = useState(editing?.name || '')
  const [category, setCategory] = useState(editing?.category || 'Personal')
  const [frequency, setFrequency] = useState(editing?.frequency || 'daily')
  const [reminderTime, setReminderTime] = useState(editing?.reminderTime || '')

  const qc = useQueryClient()
  // create mutation (creates a new habit)
  const create = useMutation<any, Error, any>({
    mutationFn: async (payload) => (await API.post('/habits', payload)).data,
  })

  // update mutation: accept { id, payload } so we don't rely on editing at hook init
  const update = useMutation<any, Error, { id: string; payload: any }>({
    mutationFn: async ({ id, payload }) => (await API.put(`/habits/${id}`, payload)).data,
  })

  const onSubmit = async () => {
    const payload = { name, category, frequency, reminderTime }
    try {
      if (editing && editing._id) {
        await update.mutateAsync({ id: editing._id, payload })
      } else {
        await create.mutateAsync(payload)
      }
      // invalidate after mutation completes
      qc.invalidateQueries({ queryKey: ['habits'] })
      onClose()
    } catch (e) {
      alert('Error saving')
    }
  }

  return (
    <div className="p-4 bg-white dark:bg-slate-800 rounded shadow max-w-md">
      <h3 className="font-semibold mb-2">{editing ? 'Edit Habit' : 'New Habit'}</h3>
      <input className="w-full p-2 border mb-2 rounded" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" />
      <select className="w-full p-2 border mb-2 rounded" value={category} onChange={(e)=>setCategory(e.target.value)}>
        <option>Health</option>
        <option>Study</option>
        <option>Work</option>
        <option>Personal</option>
        <option>Custom</option>
      </select>
      <select className="w-full p-2 border mb-2 rounded" value={frequency} onChange={(e)=>setFrequency(e.target.value)}>
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
      </select>
      <input type="time" className="w-full p-2 border mb-2 rounded" value={reminderTime || ''} onChange={(e)=>setReminderTime(e.target.value)} />
      <div className="flex gap-2">
        <button onClick={onSubmit} className="px-3 py-1 bg-indigo-600 text-white rounded">Save</button>
        <button onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>
      </div>
    </div>
  )
}

export default HabitEditor
