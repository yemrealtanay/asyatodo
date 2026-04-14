import { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { loadFromStorage, saveToStorage } from '../utils/storage'
import { STORAGE_KEYS } from '../utils/constants'
import { getTodayKey, getISOWeekKey } from '../utils/dateUtils'

const AppContext = createContext(null)

function dailyTasksReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const task = {
        id: uuidv4(),
        title: action.payload.title,
        emoji: action.payload.emoji || '⭐',
        daysOfWeek: action.payload.daysOfWeek || [],
        completions: {},
        createdAt: new Date().toISOString(),
      }
      return [...state, task]
    }
    case 'UPDATE': {
      return state.map(t =>
        t.id === action.payload.id ? { ...t, ...action.payload } : t
      )
    }
    case 'DELETE': {
      return state.filter(t => t.id !== action.payload.id)
    }
    case 'TOGGLE': {
      const today = getTodayKey()
      return state.map(t => {
        if (t.id !== action.payload.id) return t
        const completions = { ...t.completions }
        completions[today] = !completions[today]
        return { ...t, completions }
      })
    }
    default:
      return state
  }
}

function weeklyTasksReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const task = {
        id: uuidv4(),
        title: action.payload.title,
        emoji: action.payload.emoji || '⭐',
        weeklyCompletions: {},
        createdAt: new Date().toISOString(),
      }
      return [...state, task]
    }
    case 'UPDATE': {
      return state.map(t =>
        t.id === action.payload.id ? { ...t, ...action.payload } : t
      )
    }
    case 'DELETE': {
      return state.filter(t => t.id !== action.payload.id)
    }
    case 'TOGGLE': {
      const week = getISOWeekKey()
      return state.map(t => {
        if (t.id !== action.payload.id) return t
        const weeklyCompletions = { ...t.weeklyCompletions }
        weeklyCompletions[week] = !weeklyCompletions[week]
        return { ...t, weeklyCompletions }
      })
    }
    default:
      return state
  }
}

function homeworkReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const hw = {
        id: uuidv4(),
        subject: action.payload.subject,
        subjectEmoji: action.payload.subjectEmoji || '📝',
        subjectColor: action.payload.subjectColor || '#E5E7EB',
        title: action.payload.title,
        description: action.payload.description || '',
        dueDate: action.payload.dueDate,
        completed: false,
        completedAt: null,
        createdAt: new Date().toISOString(),
      }
      return [...state, hw]
    }
    case 'UPDATE': {
      return state.map(h =>
        h.id === action.payload.id ? { ...h, ...action.payload } : h
      )
    }
    case 'DELETE': {
      return state.filter(h => h.id !== action.payload.id)
    }
    case 'TOGGLE': {
      return state.map(h => {
        if (h.id !== action.payload.id) return h
        return {
          ...h,
          completed: !h.completed,
          completedAt: !h.completed ? new Date().toISOString() : null,
        }
      })
    }
    default:
      return state
  }
}

function notesReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const note = {
        id: uuidv4(),
        title: action.payload.title || '',
        content: action.payload.content,
        color: action.payload.color || 'yellow',
        pinned: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      return [note, ...state]
    }
    case 'UPDATE': {
      return state.map(n =>
        n.id === action.payload.id
          ? { ...n, ...action.payload, updatedAt: new Date().toISOString() }
          : n
      )
    }
    case 'DELETE': {
      return state.filter(n => n.id !== action.payload.id)
    }
    case 'TOGGLE_PIN': {
      return state.map(n =>
        n.id === action.payload.id ? { ...n, pinned: !n.pinned } : n
      )
    }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [dailyTasks, dispatchDailyTasks] = useReducer(
    dailyTasksReducer,
    undefined,
    () => loadFromStorage(STORAGE_KEYS.DAILY_TASKS, [])
  )
  const [weeklyTasks, dispatchWeeklyTasks] = useReducer(
    weeklyTasksReducer,
    undefined,
    () => loadFromStorage(STORAGE_KEYS.WEEKLY_TASKS, [])
  )
  const [homework, dispatchHomework] = useReducer(
    homeworkReducer,
    undefined,
    () => loadFromStorage(STORAGE_KEYS.HOMEWORK, [])
  )
  const [notes, dispatchNotes] = useReducer(
    notesReducer,
    undefined,
    () => loadFromStorage(STORAGE_KEYS.NOTES, [])
  )

  useEffect(() => { saveToStorage(STORAGE_KEYS.DAILY_TASKS, dailyTasks) }, [dailyTasks])
  useEffect(() => { saveToStorage(STORAGE_KEYS.WEEKLY_TASKS, weeklyTasks) }, [weeklyTasks])
  useEffect(() => { saveToStorage(STORAGE_KEYS.HOMEWORK, homework) }, [homework])
  useEffect(() => { saveToStorage(STORAGE_KEYS.NOTES, notes) }, [notes])

  return (
    <AppContext.Provider value={{
      dailyTasks, dispatchDailyTasks,
      weeklyTasks, dispatchWeeklyTasks,
      homework, dispatchHomework,
      notes, dispatchNotes,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
