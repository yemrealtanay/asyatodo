import { useState } from 'react'
import confetti from 'canvas-confetti'
import { useApp } from '../../store/AppContext'
import { formatDate, isOverdue, isDueToday, getDaysUntil } from '../../utils/dateUtils'
import Badge from '../ui/Badge'
import Modal from '../ui/Modal'
import HomeworkForm from './HomeworkForm'

export default function HomeworkCard({ hw }) {
  const { dispatchHomework } = useApp()
  const [editing, setEditing] = useState(false)
  const overdue = !hw.completed && isOverdue(hw.dueDate)
  const dueToday = !hw.completed && isDueToday(hw.dueDate)
  const daysLeft = getDaysUntil(hw.dueDate)

  function handleToggle() {
    if (!hw.completed) {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#FFB3C6', '#C9B8FF', '#B8F0E6', '#FFD5B8', '#B8E0FF'],
      })
    }
    dispatchHomework({ type: 'TOGGLE', payload: { id: hw.id } })
  }

  function handleUpdate(data) {
    dispatchHomework({ type: 'UPDATE', payload: { id: hw.id, ...data } })
    setEditing(false)
  }

  function handleDelete() {
    if (confirm('Bu ödevi silmek istiyor musun?')) {
      dispatchHomework({ type: 'DELETE', payload: { id: hw.id } })
    }
  }

  return (
    <>
      <div
        className={`bg-white rounded-2xl shadow-sm overflow-hidden transition-all ${hw.completed ? 'opacity-60' : ''}`}
        style={{ borderLeft: `5px solid ${hw.subjectColor || '#E5E7EB'}` }}
      >
        <div className="px-4 py-3 flex items-start gap-3">
          <input
            type="checkbox"
            className="task-checkbox mt-0.5"
            checked={hw.completed}
            onChange={handleToggle}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-sm font-extrabold" style={{ color: hw.subjectColor ? darken(hw.subjectColor) : '#3D3557' }}>
                {hw.subjectEmoji} {hw.subject}
              </span>
              {overdue && <Badge variant="overdue">🔔 Gecikti!</Badge>}
              {dueToday && !overdue && <Badge variant="today">⏰ Bugün!</Badge>}
              {!overdue && !dueToday && daysLeft !== null && daysLeft <= 2 && daysLeft > 0 && (
                <Badge variant="soon">⚡ {daysLeft} gün kaldı</Badge>
              )}
              {hw.completed && <Badge variant="done">✓ Bitti</Badge>}
            </div>
            <p className={`font-bold text-text-dark text-base leading-snug ${hw.completed ? 'line-through text-gray-400' : ''}`}>
              {hw.title}
            </p>
            {hw.description && (
              <p className="text-sm text-gray-400 font-semibold mt-0.5">{hw.description}</p>
            )}
            <p className="text-xs text-gray-400 font-bold mt-1">
              📅 {formatDate(hw.dueDate)}
            </p>
          </div>
          <div className="flex gap-1 flex-shrink-0">
            <button onClick={() => setEditing(true)} className="w-8 h-8 rounded-full hover:bg-lavender/30 flex items-center justify-center text-sm transition-colors">✏️</button>
            <button onClick={handleDelete} className="w-8 h-8 rounded-full hover:bg-coral/30 flex items-center justify-center text-sm transition-colors">🗑️</button>
          </div>
        </div>
      </div>

      <Modal isOpen={editing} onClose={() => setEditing(false)} title="Ödevi düzenle">
        <HomeworkForm initial={hw} onSubmit={handleUpdate} onCancel={() => setEditing(false)} />
      </Modal>
    </>
  )
}

// Slightly darken a hex color for text
function darken(hex) {
  try {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgb(${Math.max(0, r - 80)}, ${Math.max(0, g - 80)}, ${Math.max(0, b - 80)})`
  } catch {
    return '#3D3557'
  }
}
