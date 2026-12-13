import { useState } from 'react'
import './App.css'
import TuningColumn from './components/TuningColumn.tsx'
import type { Note } from './music/notes.ts'

// Top row (highest string) to bottom row (lowest string).
const DEFAULT_TUNING: Note[] = [
  { pitch: 4, octave: 5 }, // E5
  { pitch: 11, octave: 4 }, // B4
  { pitch: 7, octave: 4 }, // G4
  { pitch: 2, octave: 4 }, // D4
  { pitch: 9, octave: 3 }, // A3
  { pitch: 4, octave: 3 }, // E3
]

function App() {
  const [tuning, setTuning] = useState<Note[]>(DEFAULT_TUNING)

  function updateString(index: number, patch: Partial<Note>) {
    setTuning((current) =>
      current.map((note, i) => (i === index ? { ...note, ...patch } : note)),
    )
  }

  return (
    <main className="app">
      <TuningColumn tuning={tuning} onChange={updateString} />
    </main>
  )
}

export default App
