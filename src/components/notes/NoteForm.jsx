import { useState } from 'react'
import Input, { Textarea } from '../ui/Input'
import Button from '../ui/Button'
import ColorPicker from '../ui/ColorPicker'

export default function NoteForm({ onSubmit, onCancel, initial = null }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [content, setContent] = useState(initial?.content || '')
  const [color, setColor] = useState(initial?.color || 'yellow')

  function handleSubmit(e) {
    e.preventDefault()
    if (!content.trim()) return
    onSubmit({ title: title.trim(), content: content.trim(), color })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Başlık (isteğe bağlı)"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="örn: Sınav tarihleri"
      />

      <Textarea
        label="Not"
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Aklındaki her şeyi buraya yaz..."
        rows={4}
        required
      />

      <div>
        <label className="text-sm font-bold text-text-dark block mb-2">Renk seç</label>
        <ColorPicker value={color} onChange={setColor} />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} className="flex-1">İptal</Button>
        <Button type="submit" variant="primary" className="flex-1">
          {initial ? 'Güncelle ✓' : 'Kaydet 📝'}
        </Button>
      </div>
    </form>
  )
}
