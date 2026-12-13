import { useEffect, useRef } from 'react'
import { formatNote } from '../music/notes.js'
import NoteSelect from './NoteSelect.jsx'
import OctaveInput from './OctaveInput.jsx'

function BaseNote({ note, isOpen, onToggle, onClose, onChange }) {
  const rootRef = useRef(null)

  // Close the popup on a click outside this base note or on Escape.
  useEffect(() => {
    if (!isOpen) return

    function handleMouseDown(event) {
      if (!rootRef.current.contains(event.target)) onClose()
    }
    function handleKeyDown(event) {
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
