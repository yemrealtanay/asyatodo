import { useState } from 'react'
import { useApp } from '../../store/AppContext'
import { getISOWeekKey } from '../../utils/dateUtils'
import WeeklyTaskCard from './WeeklyTaskCard'
import Modal from '../ui/Modal'
import TaskForm from './TaskForm'
import Button from '../ui/Button'
import ProgressBar from '../ui/ProgressBar'
import EmptyState from '../ui/EmptyState'

export default function WeeklyTasksPage() {
  const { weeklyTasks, dispatchWeeklyTasks } = useApp()
  const [adding, setAdding] = useState(false)
  const week = getISOWeekKey()

  const doneTasks = weeklyTasks.filter(t => !!t.weeklyCompletions[week])

  function handleAdd(data) {
    dispatchWeeklyTasks({ type: 'ADD', payload: data })
    setAdding(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-text-dark">Haftalık Görevler 📅</h2>
          <p className="text-sm text-gray-400 font-semibold">Bu hafta yapman gerekenler</p>
        </div>
        <Button onClick={() => setAdding(true)} size="sm">+ Ekle</Button>
      </div>

      {weeklyTasks.length > 0 && (
        <ProgressBar
          value={doneTasks.length}
          max={weeklyTasks.length}
          label={doneTasks.length === weeklyTasks.length ? '🎉 Bu haftayı tamamladın!' : 'Bu haftaki ilerleme'}
        />
      )}

      {weeklyTasks.length === 0 ? (
        <EmptyState
          emoji="📅"
          title="Haftalık görev yok!"
          subtitle="Odanı toplamak, alışveriş listesi yazmak gibi haftalık işleri buraya ekle."
          action={<Button onClick={() => setAdding(true)}>İlk görevi ekle ✨</Button>}
        />
      ) : (
        <div className="flex flex-col gap-2">
          {weeklyTasks.map(task => (
            <WeeklyTaskCard key={task.id} task={task} />
          ))}
        </div>
      )}

      <Modal isOpen={adding} onClose={() => setAdding(false)} title="Yeni haftalık görev">
        <TaskForm type="weekly" onSubmit={handleAdd} onCancel={() => setAdding(false)} />
      </Modal>
    </div>
  )
}
