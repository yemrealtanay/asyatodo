import { getGreeting, getTurkishDateLong } from '../../utils/dateUtils'

export default function TopBar() {
  const greeting = getGreeting()
  const dateStr = getTurkishDateLong()

  return (
    <div className="bg-white border-b border-gray-100 px-5 py-3 flex items-center justify-between sticky top-0 z-20">
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{dateStr}</p>
        <h1 className="text-lg font-extrabold text-text-dark leading-tight">
          {greeting}, Asya! 🌟
        </h1>
      </div>
      <div className="text-3xl">✨</div>
    </div>
  )
}
