export type Frequency = 'daily' | 'weekly'

export interface Habit {
  _id: string
  user: string
  name: string
  category: 'Health' | 'Study' | 'Work' | 'Personal' | 'Custom'
  frequency: Frequency
  reminderTime?: string | null
  startDate: string
  archived: boolean
  createdAt: string
  history: string[] // ISO yyyy-mm-dd strings
  streaks?: { currentStreak: number; longestStreak: number }
}

export interface User {
  id: string
  email: string
  name?: string
}
