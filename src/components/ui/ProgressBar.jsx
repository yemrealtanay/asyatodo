export default function ProgressBar({ value, max, label, showPercent = true }) {
  const percent = max === 0 ? 0 : Math.round((value / max) * 100)

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-bold text-text-dark">{label}</span>}
          {showPercent && (
            <span className="text-sm font-extrabold text-text-dark">
              {value}/{max}
            </span>
          )}
        </div>
      )}
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${percent}%`,
            background: percent === 100
              ? 'linear-gradient(90deg, #B8F0E6, #7DDFC8)'
              : 'linear-gradient(90deg, #FFB3C6, #C9B8FF)',
          }}
        />
      </div>
    </div>
  )
}
