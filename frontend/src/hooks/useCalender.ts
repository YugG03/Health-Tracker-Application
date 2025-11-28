import { eachDayOfInterval, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, format } from 'date-fns'

export const buildMonthGrid = (date: Date) => {
  const start = startOfWeek(startOfMonth(date), { weekStartsOn: 0 })
  const end = endOfWeek(endOfMonth(date), { weekStartsOn: 0 })
  const days = eachDayOfInterval({ start, end })
  return days
}

export const dateToKey = (d: Date) => format(d, 'yyyy-MM-dd')
