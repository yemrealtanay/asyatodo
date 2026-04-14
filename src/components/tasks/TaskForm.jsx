import { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import EmojiPicker from '../ui/EmojiPicker'
import { DAYS_OF_WEEK } from '../../utils/constants'

export default function TaskForm({ type = 'daily', onSubmit, onCancel, initial = null }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [emoji, setEmoji] = useState(initial?.emoji || '⭐')
  const [daysOfWeek, setDaysOfWeek] = useState(initial?.daysOfWeek || [])

  function toggleDay(dayValue) {
    setDaysOfWeek(prev =>
      prev.includes(dayValue)
        ? prev.filter(d => d !== dayValue)
        : [...prev, dayValue]
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title: title.trim(), emoji, daysOfWeek })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Görev adı"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="örn: Diş fırçala, Ders çalış..."
        required
      />

      <EmojiPicker value={emoji} onChange={setEmoji} />

      {type === 'daily' && (
        <div>
          <label className="text-sm font-bold text-text-dark block mb-2">
            Hangi günler? <span className="text-gray-400 font-normal">(boş bırakırsan her gün)</span>
          </label>
          <div className="flex gap-2 flex-wrap">
            {DAYS_OF_WEEK.map(day => (
              <button
                key={day.value}
                type="button"
                onClick={() => toggleDay(day.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-bold transition-all ${
                  daysOfWeek.includes(day.value)
                    ? 'bg-lavender text-text-dark'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {day.short}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} className="flex-1">
          İptal
        </Button>
        <Button type="submit" variant="primary" className="flex-1">
          {initial ? 'Güncelle ✓' : 'Ekle ✨'}
        </Button>
      </div>
    </form>
  )
}
