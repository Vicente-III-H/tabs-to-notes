import { useState } from 'react'
import BaseNote from './BaseNote.jsx'

function TuningColumn({ tuning, onChange }) {
  // Index of the base note whose popup is open, or null. Only one at a time.
  const [openIndex, setOpenIndex] = useState(null)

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
