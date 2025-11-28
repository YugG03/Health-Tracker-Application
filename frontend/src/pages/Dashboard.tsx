import React, { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import API from '../api/client'
import { Habit } from '../types'
import { weeklyPerformance, habitSuccessPercent } from '../utils/stats'
import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import Achievements from '../components/Achievements'

const COLORS = ['#4ade80','#60a5fa','#f97316','#f472b6','#f87171']

const Dashboard: React.FC = () => {
  const { data: habits = [] as Habit[] } = useQuery<Habit[], Error>({
    queryKey: ['habits'],
    queryFn: async () => (await API.get('/habits')).data
  })
  const weekly = useMemo(()=> weeklyPerformance(habits), [habits])
  const pieData = useMemo(()=> habits.map((h, idx)=> ({ name: h.name, value: habitSuccessPercent(h) })), [habits])
  const top = habits.slice().sort((a,b)=> (b.streaks?.currentStreak||0) - (a.streaks?.currentStreak||0)).slice(0,3)
  // achievements: backend could provide; emulate via simple checks
  const achievements = useMemo(()=> {
    const items: string[] = []
    habits.forEach(h => {
      if ((h.streaks?.currentStreak || 0) >= 7) items.push(`${h.name}: 7-day streak`)
      if ((h.streaks?.currentStreak || 0) >= 30) items.push(`${h.name}: 30-day streak`)
    })
    // perfect week - at least one habit completed all 7 days
    const perfectWeek = habits.find(h=> {
      const last7 = new Date()
      const keys = h.history.slice(-7)
      return keys.length >= 7
    })
    if (perfectWeek) items.push('Perfect Week')
    return Array.from(new Set(items)).slice(0,6)
  },[habits])

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-4 mt-4">
        <div className="md:col-span-2 bg-white dark:bg-slate-800 p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Weekly Performance</h3>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={weekly}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#4ade80" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Top Habits</h3>
          <ul className="space-y-2">
            {top.map(h => <li key={h._id} className="flex justify-between"><span>{h.name}</span><span className="text-sm text-slate-500">{h.streaks?.currentStreak || 0} days</span></li>)}
          </ul>
        </div>

        <div className="md:col-span-1 bg-white dark:bg-slate-800 p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Habit Success</h3>
          <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={40} outerRadius={70} paddingAngle={3}>
                  {pieData.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="bg-white dark:bg-slate-800 p-4 rounded shadow">
              <h4 className="font-semibold">Total Habits</h4>
              <div className="text-2xl mt-2">{habits.length}</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded shadow">
              <h4 className="font-semibold">Avg Success</h4>
              <div className="text-2xl mt-2">{Math.round((pieData.reduce((acc,d)=>acc+d.value,0) / (pieData.length || 1))) || 0}%</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded shadow">
              <h4 className="font-semibold">Top Streak</h4>
              <div className="text-2xl mt-2">{habits.reduce((acc,h)=> Math.max(acc, h.streaks?.currentStreak || 0),0)}</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-1 mt-4">
          <Achievements items={achievements} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
