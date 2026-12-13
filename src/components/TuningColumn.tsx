import { useState } from 'react'
import type { Note } from '../music/notes.ts'
import BaseNote from './BaseNote.tsx'

interface TuningColumnProps {
  tuning: Note[]
  onChange: (index: number, patch: Partial<Note>) => void
}

function TuningColumn({ tuning, onChange }: TuningColumnProps) {
  // Index of the base note whose popup is open, or null. Only one at a time.
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="tuning-column">
      {tuning.map((note, index) => (
        <BaseNote
          key={index}
          note={note}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
          onClose={() => setOpenIndex(null)}
          onChange={(patch) => onChange(index, patch)}
        />
      ))}
    </div>
  )
}

export default TuningColumn
