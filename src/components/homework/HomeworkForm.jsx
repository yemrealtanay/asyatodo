import { useState } from 'react'
import Input, { Textarea } from '../ui/Input'
import Button from '../ui/Button'
import { SUBJECTS } from '../../utils/constants'

export default function HomeworkForm({ onSubmit, onCancel, initial = null }) {
  const [subject, setSubject] = useState(initial?.subject || '')
  const [title, setTitle] = useState(initial?.title || '')
  const [description, setDescription] = useState(initial?.description || '')
  const [dueDate, setDueDate] = useState(initial?.dueDate || '')

  const selectedSubject = SUBJECTS.find(s => s.name === subject)

  function handleSubmit(e) {
    e.preventDefault()
    if (!subject || !title.trim() || !dueDate) return
    onSubmit({
      subject,
      subjectEmoji: selectedSubject?.emoji || '📝',
      subjectColor: selectedSubject?.color || '#E5E7EB',
      title: title.trim(),
      description: description.trim(),
      dueDate,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Subject picker */}
      <div>
        <label className="text-sm font-bold text-text-dark block mb-2">
          Ders <span className="text-coral">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {SUBJECTS.map(s => (
            <button
              key={s.name}
              type="button"
              onClick={() => setSubject(s.name)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 font-bold text-sm transition-all text-left ${
                subject === s.name
                  ? 'border-lavender-dark bg-lavender/30'
                  : 'border-gray-100 bg-gray-50 hover:border-lavender/50'
              }`}
              style={subject === s.name ? { backgroundColor: s.color + '40', borderColor: s.color } : {}}
            >
              <span className="text-lg">{s.emoji}</span>
              <span className="text-text-dark">{s.name}</span>
            </button>
          ))}
        </div>
      </div>

      <Input
        label="Ödev açıklaması"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="örn: Sayfa 42-45 problemleri"
        required
      />

      <Textarea
        label="Not (isteğe bağlı)"
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Ek bilgi, hatırlatma..."
        rows={2}
      />

      <Input
        label="Teslim tarihi"
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
        required
      />

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} className="flex-1">İptal</Button>
        <Button type="submit" variant="primary" className="flex-1">
          {initial ? 'Güncelle ✓' : 'Ekle 📚'}
        </Button>
      </div>
    </form>
  )
}
