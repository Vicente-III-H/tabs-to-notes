import { useEffect, useRef, useState } from 'react'
import { NOTE_NAMES_FLAT } from '../music/notes.js'

function NoteSelect({ pitch, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef(null)
  const selectedRef = useRef(null)

  // Close the dropdown on a click outside it (e.g. on the octave field).
  useEffect(() => {
    if (!isOpen) return

    function handleMouseDown(event) {
      if (!rootRef.current.contains(event.target)) setIsOpen(false)
    }

    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [isOpen])

  // Bring the current note into view when the list opens.
  useEffect(() => {
    if (isOpen) selectedRef.current?.scrollIntoView({ block: 'nearest' })
  }, [isOpen])

  function choose(nextPitch) {
    onChange(nextPitch)
    setIsOpen(false)
  }

  return (
    <div className="note-select" ref={rootRef}>
      <button
        type="button"
        className="popup-field note-select__button"
        aria-label="Note"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {NOTE_NAMES_FLAT[pitch]}
      </button>

      {isOpen && (
        <div className="note-select__menu">
          {NOTE_NAMES_FLAT.map((name, index) => (
            <button
              key={name}
              type="button"
              ref={index === pitch ? selectedRef : undefined}
              className="note-select__option"
              aria-current={index === pitch}
              onClick={() => choose(index)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default NoteSelect
