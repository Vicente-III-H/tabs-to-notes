import { useEffect, useRef, useState } from 'react'
import { NOTE_NAMES_FLAT } from '../music/notes.ts'

interface NoteSelectProps {
  pitch: number
  onChange: (pitch: number) => void
}

function NoteSelect({ pitch, onChange }: NoteSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef<HTMLButtonElement>(null)

  // Close the dropdown on a click outside it (e.g. on the octave field).
  useEffect(() => {
    if (!isOpen) return

    function handleMouseDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }

    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [isOpen])

  // Bring the current note into view when the list opens.
  useEffect(() => {
    if (isOpen) selectedRef.current?.scrollIntoView({ block: 'nearest' })
  }, [isOpen])

  function choose(nextPitch: number) {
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
