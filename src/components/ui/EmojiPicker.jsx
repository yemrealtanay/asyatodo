import { TASK_EMOJIS } from '../../utils/constants'

export default function EmojiPicker({ value, onChange }) {
  return (
    <div>
      <label className="text-sm font-bold text-text-dark block mb-2">Emoji seç</label>
      <div className="grid grid-cols-10 gap-1 p-3 bg-gray-50 rounded-xl max-h-28 overflow-y-auto">
        {TASK_EMOJIS.map(emoji => (
          <button
            key={emoji}
            type="button"
            onClick={() => onChange(emoji)}
            className={`w-8 h-8 rounded-lg text-lg flex items-center justify-center transition-all hover:scale-110 ${value === emoji ? 'bg-lavender scale-110' : 'hover:bg-gray-200'}`}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  )
}
