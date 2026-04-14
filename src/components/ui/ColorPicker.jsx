import { NOTE_COLORS } from '../../utils/constants'

export default function ColorPicker({ value, onChange }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {NOTE_COLORS.map(color => (
        <button
          key={color.key}
          type="button"
          onClick={() => onChange(color.key)}
          className="w-8 h-8 rounded-full border-4 transition-all hover:scale-110"
          style={{
            backgroundColor: color.bg,
            borderColor: value === color.key ? color.text : 'transparent',
          }}
          title={color.label}
        />
      ))}
    </div>
  )
}
