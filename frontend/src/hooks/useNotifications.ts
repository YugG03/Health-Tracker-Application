import { useEffect } from 'react'
import API from '../api/client'
import { Habit } from '../types'
import { format } from 'date-fns'

export const useNotifications = () => {
  useEffect(() => {
    if (!('Notification' in window)) return
    if (Notification.permission === 'default') Notification.requestPermission()
  }, [])

  const notify = (title: string, options?: NotificationOptions) => {
    if (!('Notification' in window)) return
    if (Notification.permission === 'granted') new Notification(title, options)
  }

  // schedule reminders for today's habits that have reminderTime
  const scheduleTodayReminders = async () => {
    if (!('Notification' in window)) return
    if (Notification.permission !== 'granted') return
    try {
      const res = await API.get('/habits')
      const habits: Habit[] = res.data
      const today = format(new Date(), 'yyyy-MM-dd')
      habits.forEach((h) => {
        if (h.reminderTime) {
          // For simplicity, we trigger immediately if time is equal or passed (no background scheduling)
          const [hh, mm] = h.reminderTime.split(':').map(Number)
          const now = new Date()
          if (now.getHours() === hh && now.getMinutes() === mm) {
            notify(`Reminder: ${h.name}`, { body: `It's time for your ${h.name} habit.` })
          }
        }
      })
    } catch (e) {
      // ignore
    }
  }

  return { notify, scheduleTodayReminders }
}
