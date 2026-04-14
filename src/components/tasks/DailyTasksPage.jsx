import { useState } from 'react'
import { useApp } from '../../store/AppContext'
import { getTodayKey, isDailyTaskDueToday } from '../../utils/dateUtils'
import DailyTaskCard from './DailyTaskCard'
import Modal from '../ui/Modal'
import TaskForm from './TaskForm'
import Button from '../ui/Button'
import ProgressBar from '../ui/ProgressBar'
import EmptyState from '../ui/EmptyState'

export default function DailyTasksPage() {
  const { dailyTasks, dispatchDailyTasks } = useApp()
  const [adding, setAdding] = useState(false)
  const today = getTodayKey()

  const todayTasks = dailyTasks.filter(t => isDailyTaskDueToday(t.daysOfWeek))
  const doneTasks = todayTasks.filter(t => !!t.completions[today])

  function handleAdd(data) {
    dispatchDailyTasks({ type: 'ADD', payload: data })
    setAdding(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-text-dark">Günlük Görevler ✅</h2>
          <p className="text-sm text-gray-400 font-semibold">Bugün yapman gerekenler</p>
        </div>
        <Button onClick={() => setAdding(true)} size="sm">
          + Ekle
        </Button>
      </div>

      {todayTasks.length > 0 && (
        <ProgressBar
          value={doneTasks.length}
          max={todayTasks.length}
          label={doneTasks.length === todayTasks.length ? '🎉 Hepsini bitirdin!' : 'Bugünkü ilerleme'}
        />
      )}

      {dailyTasks.length === 0 ? (
        <EmptyState
          emoji="✅"
          title="Henüz görev yok!"
          subtitle="Günlük alışkanlıklarını ekle — okul çantası hazırlama, diş fırçalama, ders çalışma..."
          action={<Button onClick={() => setAdding(true)}>İlk görevi ekle ✨</Button>}
        />
      ) : (
        <div className="flex flex-col gap-2">
          {todayTasks.length > 0 && (
            <>
              <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wide mt-1">Bugün</p>
              {todayTasks.map(task => (
                <DailyTaskCard key={task.id} task={task} />
              ))}
            </>
          )}
          {/* Tasks not scheduled for today */}
          {dailyTasks.filter(t => !isDailyTaskDueToday(t.daysOfWeek)).length > 0 && (
            <>
              <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wide mt-3">Bugün yok</p>
              {dailyTasks.filter(t => !isDailyTaskDueToday(t.daysOfWeek)).map(task => (
                <div key={task.id} className="opacity-40">
                  <DailyTaskCard task={task} />
                </div>
              ))}
            </>
          )}
        </div>
      )}

      <Modal isOpen={adding} onClose={() => setAdding(false)} title="Yeni günlük görev">
        <TaskForm type="daily" onSubmit={handleAdd} onCancel={() => setAdding(false)} />
      </Modal>
    </div>
  )
}
