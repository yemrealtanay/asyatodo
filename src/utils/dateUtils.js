import { format, isToday, isBefore, startOfDay, getISOWeek, getYear } from 'date-fns'
import { tr } from 'date-fns/locale'

export function getTodayKey() {
  return format(new Date(), 'yyyy-MM-dd')
}

export function getISOWeekKey(date = new Date()) {
  const week = getISOWeek(date)
  const year = getYear(date)
  return `${year}-W${String(week).padStart(2, '0')}`
}

export function getTurkishDayName() {
  return format(new Date(), 'EEEE', { locale: tr })
}

export function getTurkishDateLong() {
  return format(new Date(), 'd MMMM yyyy, EEEE', { locale: tr })
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr + 'T00:00:00')
  return format(date, 'd MMM yyyy', { locale: tr })
}

export function isOverdue(dateStr) {
  if (!dateStr) return false
  const date = startOfDay(new Date(dateStr + 'T00:00:00'))
  return isBefore(date, startOfDay(new Date()))
}

export function isDueToday(dateStr) {
  if (!dateStr) return false
  return isToday(new Date(dateStr + 'T00:00:00'))
}

export function isDueSoon(dateStr) {
  if (!dateStr) return false
  const date = startOfDay(new Date(dateStr + 'T00:00:00'))
  const today = startOfDay(new Date())
  const diffMs = date - today
  const diffDays = diffMs / (1000 * 60 * 60 * 24)
  return diffDays >= 0 && diffDays <= 2
}

export function getDaysUntil(dateStr) {
  if (!dateStr) return null
  const date = startOfDay(new Date(dateStr + 'T00:00:00'))
  const today = startOfDay(new Date())
  const diffMs = date - today
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

export function getTodayDayOfWeek() {
  return new Date().getDay() // 0=Sun, 1=Mon, ..., 6=Sat
}

export function isDailyTaskDueToday(daysOfWeek) {
  if (!daysOfWeek || daysOfWeek.length === 0) return true // Every day
  const todayDow = getTodayDayOfWeek()
  return daysOfWeek.includes(todayDow)
}

export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Günaydın'
  if (hour < 18) return 'İyi günler'
  return 'İyi akşamlar'
}
