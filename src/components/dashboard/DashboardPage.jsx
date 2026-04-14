import { useApp } from '../../store/AppContext'
import {
  getTodayKey, getISOWeekKey, isDailyTaskDueToday,
  isOverdue, isDueToday, getDaysUntil, formatDate, getTurkishDateLong
} from '../../utils/dateUtils'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import ProgressBar from '../ui/ProgressBar'
import Button from '../ui/Button'

export default function DashboardPage({ onNavigate }) {
  const { dailyTasks, weeklyTasks, homework } = useApp()
  const today = getTodayKey()
  const week = getISOWeekKey()

  // Daily progress
  const todayDailyTasks = dailyTasks.filter(t => isDailyTaskDueToday(t.daysOfWeek))
  const doneDailyTasks = todayDailyTasks.filter(t => !!t.completions[today])

  // Weekly progress
  const doneWeeklyTasks = weeklyTasks.filter(t => !!t.weeklyCompletions[week])

  // Overdue homework
  const overdueHomework = homework.filter(h => !h.completed && isOverdue(h.dueDate))

  // Upcoming homework (next 3, not overdue, not done)
  const upcomingHomework = homework
    .filter(h => !h.completed && !isOverdue(h.dueDate))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3)

  const allGood = overdueHomework.length === 0

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{getTurkishDateLong()}</p>
        <h2 className="text-2xl font-extrabold text-text-dark">Bugün ne var? 🌟</h2>
      </div>

      {/* Overdue alert */}
      {overdueHomework.length > 0 && (
        <Card className="bg-coral/20 border-2 border-coral">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🔔</span>
            <div className="flex-1">
              <p className="font-extrabold text-text-dark mb-2">
                {overdueHomework.length} gecikmiş ödev var!
              </p>
              <div className="flex flex-col gap-1">
                {overdueHomework.map(hw => (
                  <div key={hw.id} className="flex items-center gap-2 text-sm font-bold text-text-dark">
                    <span>{hw.subjectEmoji}</span>
                    <span className="flex-1 truncate">{hw.title}</span>
                    <Badge variant="overdue">Gecikti</Badge>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('homework')}
                className="mt-3 text-sm font-extrabold text-bubblegum underline"
              >
                Ödevlere git →
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* All good banner */}
      {allGood && (
        <Card className="bg-mint/30 border-2 border-mint-dark">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎉</span>
            <p className="font-extrabold text-text-dark">Harika! Gecikmiş ödev yok.</p>
          </div>
        </Card>
      )}

      {/* Daily tasks progress */}
      {todayDailyTasks.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-extrabold text-text-dark">Bugünkü Görevler ✅</h3>
            <button
              onClick={() => onNavigate('daily')}
              className="text-xs font-extrabold text-bubblegum"
            >
              Hepsini gör →
            </button>
          </div>
          <ProgressBar
            value={doneDailyTasks.length}
            max={todayDailyTasks.length}
            label={
              doneDailyTasks.length === todayDailyTasks.length
                ? '🎉 Hepsini bitirdin!'
                : `${todayDailyTasks.length - doneDailyTasks.length} görev kaldı`
            }
          />
          <div className="flex flex-col gap-1.5 mt-3">
            {todayDailyTasks.slice(0, 4).map(t => (
              <div key={t.id} className="flex items-center gap-2 text-sm font-bold text-text-dark">
                <span className={`w-4 h-4 rounded flex items-center justify-center text-xs ${
                  t.completions[today] ? 'bg-mint text-text-dark' : 'bg-gray-100'
                }`}>
                  {t.completions[today] ? '✓' : ''}
                </span>
                <span>{t.emoji}</span>
                <span className={t.completions[today] ? 'line-through text-gray-400' : ''}>{t.title}</span>
              </div>
            ))}
            {todayDailyTasks.length > 4 && (
              <p className="text-xs text-gray-400 font-bold">+{todayDailyTasks.length - 4} tane daha</p>
            )}
          </div>
        </Card>
      )}

      {/* Weekly progress */}
      {weeklyTasks.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-extrabold text-text-dark">Haftalık Görevler 📅</h3>
            <button
              onClick={() => onNavigate('weekly')}
              className="text-xs font-extrabold text-bubblegum"
            >
              Hepsini gör →
            </button>
          </div>
          <ProgressBar
            value={doneWeeklyTasks.length}
            max={weeklyTasks.length}
            label={
              doneWeeklyTasks.length === weeklyTasks.length
                ? '🎉 Bu haftayı tamamladın!'
                : `${weeklyTasks.length - doneWeeklyTasks.length} görev kaldı`
            }
          />
        </Card>
      )}

      {/* Upcoming homework */}
      {upcomingHomework.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-extrabold text-text-dark">Yaklaşan Ödevler 📚</h3>
            <button
              onClick={() => onNavigate('homework')}
              className="text-xs font-extrabold text-bubblegum"
            >
              Hepsini gör →
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {upcomingHomework.map(hw => {
              const days = getDaysUntil(hw.dueDate)
              return (
                <div
                  key={hw.id}
                  className="flex items-center gap-3 p-2 rounded-xl"
                  style={{ backgroundColor: (hw.subjectColor || '#E5E7EB') + '30' }}
                >
                  <span className="text-xl">{hw.subjectEmoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-text-dark text-sm truncate">{hw.title}</p>
                    <p className="text-xs text-gray-400 font-bold">{formatDate(hw.dueDate)}</p>
                  </div>
                  {isDueToday(hw.dueDate) ? (
                    <Badge variant="today">⏰ Bugün</Badge>
                  ) : days !== null && days <= 2 ? (
                    <Badge variant="soon">⚡ {days} gün</Badge>
                  ) : (
                    <Badge>{days} gün</Badge>
                  )}
                </div>
              )
            })}
          </div>
        </Card>
      )}

      {/* Quick links if nothing to show */}
      {todayDailyTasks.length === 0 && weeklyTasks.length === 0 && upcomingHomework.length === 0 && (
        <Card className="bg-lavender/20">
          <p className="font-extrabold text-text-dark mb-3 text-center">Hadi başlayalım! 🚀</p>
          <div className="flex flex-col gap-2">
            <Button variant="secondary" onClick={() => onNavigate('daily')} className="w-full">
              ✅ Günlük görev ekle
            </Button>
            <Button variant="secondary" onClick={() => onNavigate('homework')} className="w-full">
              📚 Ödev ekle
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
