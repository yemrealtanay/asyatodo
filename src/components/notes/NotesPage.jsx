import { useState } from 'react'
import { useApp } from '../../store/AppContext'
import NoteCard from './NoteCard'
import NoteForm from './NoteForm'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import EmptyState from '../ui/EmptyState'

export default function NotesPage() {
  const { notes, dispatchNotes } = useApp()
  const [adding, setAdding] = useState(false)

  const sorted = [...notes].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  function handleAdd(data) {
    dispatchNotes({ type: 'ADD', payload: data })
    setAdding(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-text-dark">Notlar 📝</h2>
          <p className="text-sm text-gray-400 font-semibold">{notes.length} not</p>
        </div>
        <Button onClick={() => setAdding(true)} size="sm">+ Ekle</Button>
      </div>

      {notes.length === 0 ? (
        <EmptyState
          emoji="📝"
          title="Henüz not yok!"
          subtitle="Önemli tarihleri, fikirleri, hatırlatmaları buraya yaz."
          action={<Button onClick={() => setAdding(true)}>İlk notu yaz ✨</Button>}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {sorted.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}

      <Modal isOpen={adding} onClose={() => setAdding(false)} title="Yeni not">
        <NoteForm onSubmit={handleAdd} onCancel={() => setAdding(false)} />
      </Modal>
    </div>
  )
}
