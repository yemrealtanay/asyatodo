import { useState } from 'react'
import { useApp } from '../../store/AppContext'
import { NOTE_COLORS } from '../../utils/constants'
import Modal from '../ui/Modal'
import NoteForm from './NoteForm'

export default function NoteCard({ note }) {
  const { dispatchNotes } = useApp()
  const [editing, setEditing] = useState(false)

  const colorDef = NOTE_COLORS.find(c => c.key === note.color) || NOTE_COLORS[4]

  function handleUpdate(data) {
    dispatchNotes({ type: 'UPDATE', payload: { id: note.id, ...data } })
    setEditing(false)
  }

  function handleDelete() {
    if (confirm('Bu notu silmek istiyor musun?')) {
      dispatchNotes({ type: 'DELETE', payload: { id: note.id } })
    }
  }

  function handleTogglePin() {
    dispatchNotes({ type: 'TOGGLE_PIN', payload: { id: note.id } })
  }

  return (
    <>
      <div
        className="rounded-2xl p-4 shadow-sm relative group cursor-pointer hover:shadow-md transition-shadow"
        style={{ backgroundColor: colorDef.bg }}
        onClick={() => setEditing(true)}
      >
        {note.pinned && (
          <div className="absolute top-2 right-2 text-sm">📌</div>
        )}
        {note.title && (
          <h3 className="font-extrabold text-sm mb-2" style={{ color: colorDef.text }}>
            {note.title}
          </h3>
        )}
        <p className="text-sm font-semibold text-text-dark leading-relaxed whitespace-pre-wrap break-words line-clamp-6">
          {note.content}
        </p>

        {/* Actions */}
        <div
          className="absolute bottom-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={e => e.stopPropagation()}
        >
          <button
            onClick={handleTogglePin}
            className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center text-xs hover:bg-white transition-colors"
          >
            {note.pinned ? '📌' : '📍'}
          </button>
          <button
            onClick={handleDelete}
            className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center text-xs hover:bg-white transition-colors"
          >
            🗑️
          </button>
        </div>
      </div>

      <Modal isOpen={editing} onClose={() => setEditing(false)} title="Notu düzenle">
        <NoteForm initial={note} onSubmit={handleUpdate} onCancel={() => setEditing(false)} />
      </Modal>
    </>
  )
}
