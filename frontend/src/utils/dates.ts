import { format } from 'date-fns'
export const formatIso = (d: Date) => format(d, 'yyyy-MM-dd')
export const todayKey = () => format(new Date(), 'yyyy-MM-dd')
