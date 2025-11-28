import { Habit } from '../types'
import { differenceInCalendarDays, parseISO, subDays, eachDayOfInterval, format } from 'date-fns'

export const computeStreaks = (history: string[], today = new Date()) => {
  const set = new Set(history)
  // compute current streak: count backwards from today
  let current = 0
  let day = today
  while (true) {
    const key = format(day, 'yyyy-MM-dd')
    if (set.has(key)) {
      current++
      day = subDays(day, 1)
    } else break
  }
  // longest streak - scan sorted
  const sorted = Array.from(set).sort()
  let longest = 0
  let streak = 0
  let prev = null as Date | null
  for (const s of sorted) {
    const d = parseISO(s)
    if (!prev) {
      streak = 1
    } else {
      const diff = differenceInCalendarDays(d, prev)
      if (diff === 1) streak += 1
      else streak = 1
    }
    prev = d
    longest = Math.max(longest, streak)
  }
  return { currentStreak: current, longestStreak: longest }
}

export const weeklyPerformance = (habits: Habit[]) => {
  const days = eachDayOfInterval({ start: subDays(new Date(), 6), end: new Date() })
  return days.map((d) => {
    const key = format(d, 'yyyy-MM-dd')
    const total = habits.length
    const completed = habits.reduce((acc, h) => acc + (h.history.includes(key) ? 1 : 0), 0)
    const pct = total ? Math.round((completed / total) * 100) : 0
    return { day: format(d, 'EEE'), value: pct }
  })
}

export const habitSuccessPercent = (h: Habit) => {
  const totalDays = Math.max(1, Math.max(1, Math.round((new Date().getTime() - new Date(h.startDate).getTime()) / (1000 * 60 * 60 * 24))))
  const completed = h.history.length
  return Math.round((completed / totalDays) * 100)
}
