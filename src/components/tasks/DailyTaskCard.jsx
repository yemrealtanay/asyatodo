import { useState } from 'react'
import confetti from 'canvas-confetti'
import { useApp } from '../../store/AppContext'
import { getTodayKey } from '../../utils/dateUtils'
import Modal from '../ui/Modal'
import TaskForm from './TaskForm'

export default function DailyTaskCard({ task }) {
  const { dispatchDailyTasks } = useApp()
  const [editing, setEditing] = useState(false)
  const today = getTodayKey()
  const isDone = !!task.completions[today]

  function handleToggle() {
    if (!isDone) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFB3C6', '#C9B8FF', '#B8F0E6', '#FFD5B8'],
      })
    }
    dispatchDailyTasks({ type: 'TOGGLE', payload: { id: task.id } })
  }

  function handleUpdate(data) {
    dispatchDailyTasks({ type: 'UPDATE', payload: { id: task.id, ...data } })
    setEditing(false)
  }

  function handleDelete() {
    if (confirm('Bu görevi silmek istiyor musun?')) {
      dispatchDailyTasks({ type: 'DELETE', payload: { id: task.id } })
    }
  }

  return (
    <>
      <div className={`flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-sm transition-all ${isDone ? 'opacity-60' : ''}`}>
        <input
          type="checkbox"
          className="task-checkbox"
          checked={isDone}
          onChange={handleToggle}
        />
        <span className="text-2xl">{task.emoji}</span>
        <span className={`flex-1 font-bold text-text-dark text-base ${isDone ? 'line-through text-gray-400' : ''}`}>
          {task.title}
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setEditing(true)}
            className="w-8 h-8 rounded-full hover:bg-lavender/30 flex items-center justify-center text-base transition-colors"
          >✏️</button>
          <button
            onClick={handleDelete}
            className="w-8 h-8 rounded-full hover:bg-coral/30 flex items-center justify-center text-base transition-colors"
          >🗑️</button>
        </div>
      </div>

      <Modal isOpen={editing} onClose={() => setEditing(false)} title="Görevi düzenle">
        <TaskForm
          type="daily"
          initial={task}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      </Modal>
    </>
  )
}
