const NAV_ITEMS = [
  { id: 'dashboard', emoji: '🏠', label: 'Bugün' },
  { id: 'daily', emoji: '✅', label: 'Günlük' },
  { id: 'weekly', emoji: '📅', label: 'Haftalık' },
  { id: 'homework', emoji: '📚', label: 'Ödevler' },
  { id: 'notes', emoji: '📝', label: 'Notlar' },
]

export default function BottomNav({ activeView, onNavigate }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-30 safe-area-pb">
      <div className="flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-all min-w-0 flex-1 ${
              activeView === item.id
                ? 'text-text-dark'
                : 'text-gray-400'
            }`}
          >
            <span className={`text-2xl transition-transform ${activeView === item.id ? 'scale-110' : ''}`}>
              {item.emoji}
            </span>
            <span className={`text-xs font-bold truncate ${activeView === item.id ? 'text-text-dark' : 'text-gray-400'}`}>
              {item.label}
            </span>
            {activeView === item.id && (
              <div className="w-1 h-1 rounded-full bg-bubblegum" />
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
