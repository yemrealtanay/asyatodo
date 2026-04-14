import { useState } from 'react'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import TopBar from './TopBar'
import DashboardPage from '../dashboard/DashboardPage'
import DailyTasksPage from '../tasks/DailyTasksPage'
import WeeklyTasksPage from '../tasks/WeeklyTasksPage'
import HomeworkPage from '../homework/HomeworkPage'
import NotesPage from '../notes/NotesPage'

export default function Shell() {
  const [activeView, setActiveView] = useState('dashboard')

  const views = {
    dashboard: <DashboardPage onNavigate={setActiveView} />,
    daily: <DailyTasksPage />,
    weekly: <WeeklyTasksPage />,
    homework: <HomeworkPage />,
    notes: <NotesPage />,
  }

  return (
    <div className="flex min-h-screen bg-cream font-nunito">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 overflow-y-auto pb-24 md:pb-6">
          <div className="max-w-2xl mx-auto px-4 py-5 animate-fade-in">
            {views[activeView]}
          </div>
        </main>
      </div>
      <BottomNav activeView={activeView} onNavigate={setActiveView} />
    </div>
  )
}
