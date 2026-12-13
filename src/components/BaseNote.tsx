import { useEffect, useRef } from 'react'
import { formatNote, type Note } from '../music/notes.ts'
import NoteSelect from './NoteSelect.tsx'
import OctaveInput from './OctaveInput.tsx'

interface BaseNoteProps {
  note: Note
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
  onChange: (patch: Partial<Note>) => void
}

function BaseNote({ note, isOpen, onToggle, onClose, onChange }: BaseNoteProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  // Close the popup on a click outside this base note or on Escape.
  useEffect(() => {
    if (!isOpen) return

    function handleMouseDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) onClose()
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <div className="base-note" ref={rootRef}>
      <button
        type="button"
        className="base-note__label"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        {formatNote(note)}
      </button>

      {isOpen && (
        <div className="base-note__popup" role="dialog" aria-label="Edit base note">
          <NoteSelect pitch={note.pitch} onChange={(pitch) => onChange({ pitch })} />
          <OctaveInput octave={note.octave} onChange={(octave) => onChange({ octave })} />
        </div>
      )}
    </div>
  )
}

export default BaseNote
