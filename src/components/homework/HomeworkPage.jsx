import { useState } from 'react'
import { useApp } from '../../store/AppContext'
import { isOverdue, getTodayKey } from '../../utils/dateUtils'
import HomeworkCard from './HomeworkCard'
import HomeworkForm from './HomeworkForm'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import EmptyState from '../ui/EmptyState'

export default function HomeworkPage() {
  const { homework, dispatchHomework } = useApp()
  const [adding, setAdding] = useState(false)
  const [tab, setTab] = useState('pending') // 'pending' | 'done'

  const pending = homework
    .filter(h => !h.completed)
    .sort((a, b) => {
      // Overdue first, then by date
      const aOver = isOverdue(a.dueDate)
      const bOver = isOverdue(b.dueDate)
      if (aOver && !bOver) return -1
      if (!aOver && bOver) return 1
      return a.dueDate.localeCompare(b.dueDate)
    })

  const done = homework
    .filter(h => h.completed)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))

  const overdueCount = pending.filter(h => isOverdue(h.dueDate)).length

  function handleAdd(data) {
    dispatchHomework({ type: 'ADD', payload: data })
    setAdding(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-text-dark">Ödevler 📚</h2>
          <p className="text-sm text-gray-400 font-semibold">
            {overdueCount > 0
              ? `🔔 ${overdueCount} gecikmiş ödev var!`
              : `${pending.length} bekliyor`
            }
          </p>
        </div>
        <Button onClick={() => setAdding(true)} size="sm">+ Ekle</Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-gray-100 rounded-2xl p-1">
        {[
          { id: 'pending', label: `Yapılacak (${pending.length})` },
          { id: 'done', label: `Tamamlandı (${done.length})` },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 rounded-xl text-sm font-extrabold transition-all ${
              tab === t.id ? 'bg-white text-text-dark shadow-sm' : 'text-gray-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'pending' && (
        <div className="flex flex-col gap-2">
          {pending.length === 0 ? (
            <EmptyState
              emoji="🎉"
              title="Tüm ödevler bitti!"
              subtitle="Yapılacak ödev yok. Harika!"
              action={<Button onClick={() => setAdding(true)}>Yeni ödev ekle 📚</Button>}
            />
          ) : (
            pending.map(hw => <HomeworkCard key={hw.id} hw={hw} />)
          )}
        </div>
      )}

      {tab === 'done' && (
        <div className="flex flex-col gap-2">
          {done.length === 0 ? (
            <EmptyState
              emoji="📋"
              title="Henüz tamamlanan ödev yok"
              subtitle="Ödevleri bitirince buraya taşınacak."
            />
          ) : (
            done.map(hw => <HomeworkCard key={hw.id} hw={hw} />)
          )}
        </div>
      )}

      <Modal isOpen={adding} onClose={() => setAdding(false)} title="Yeni ödev ekle">
        <HomeworkForm onSubmit={handleAdd} onCancel={() => setAdding(false)} />
      </Modal>
    </div>
  )
}
