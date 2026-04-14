const NAV_ITEMS = [
  { id: 'dashboard', emoji: '🏠', label: 'Bugün' },
  { id: 'daily', emoji: '✅', label: 'Günlük' },
  { id: 'weekly', emoji: '📅', label: 'Haftalık' },
  { id: 'homework', emoji: '📚', label: 'Ödevler' },
  { id: 'notes', emoji: '📝', label: 'Notlar' },
]

export default function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="hidden md:flex flex-col w-56 bg-white border-r border-gray-100 min-h-screen py-6 px-3 gap-1">
      {/* Logo */}
      <div className="px-3 mb-6">
        <div className="text-3xl mb-1">⭐</div>
        <h1 className="text-lg font-extrabold text-text-dark leading-tight">Asya'nın<br/>Defteri</h1>
      </div>

      {NAV_ITEMS.map(item => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-base transition-all text-left w-full ${
            activeView === item.id
              ? 'bg-candy-pink text-text-dark shadow-sm'
              : 'text-gray-500 hover:bg-gray-50 hover:text-text-dark'
          }`}
        >
          <span className="text-xl">{item.emoji}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </aside>
  )
}
