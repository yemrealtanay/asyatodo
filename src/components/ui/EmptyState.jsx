export default function EmptyState({ emoji, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
      <div className="text-6xl mb-4">{emoji}</div>
      <h3 className="text-xl font-extrabold text-text-dark mb-2">{title}</h3>
      {subtitle && <p className="text-gray-400 font-semibold text-sm mb-6 max-w-xs">{subtitle}</p>}
      {action}
    </div>
  )
}
