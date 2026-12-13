import { useState } from 'react'
import './App.css'
import TabGrid from './components/TabGrid.tsx'
import TuningColumn from './components/TuningColumn.tsx'
import type { Note } from './music/notes.ts'
import {
  createDefaultColumns,
  DEFAULT_SPACER_COLUMNS,
  normalizeColumns,
  setFret,
} from './music/tab.ts'

// Top row (highest string) to bottom row (lowest string).
const DEFAULT_TUNING: Note[] = [
  { pitch: 4, octave: 5 }, // E5
  { pitch: 11, octave: 4 }, // B4
  { pitch: 7, octave: 4 }, // G4
  { pitch: 2, octave: 4 }, // D4
  { pitch: 9, octave: 3 }, // A3
  { pitch: 4, octave: 3 }, // E3
]

interface AppProps {
  /** Blank spacer columns at the start of a fresh tab grid. Read once, on mount. */
  initialSpacerColumns?: number
}

function App({ initialSpacerColumns = DEFAULT_SPACER_COLUMNS }: AppProps) {
  const [tuning, setTuning] = useState<Note[]>(DEFAULT_TUNING)
  const [columns, setColumns] = useState(() =>
    createDefaultColumns(DEFAULT_TUNING.length, initialSpacerColumns),
  )

  // The edited column is protected, so emptying it mid-edit doesn't remove it.
  function handleFretChange(columnId: string, row: number, value: string) {
    setColumns((current) =>
      normalizeColumns(setFret(current, columnId, row, value), tuning.length, columnId),
    )
  }

  // Once focus leaves a column, any empty column that isn't right-most goes.
  function handleColumnLeave() {
    setColumns((current) => normalizeColumns(current, tuning.length, null))
  }

  function updateString(index: number, patch: Partial<Note>) {
    setTuning((current) =>
      current.map((note, i) => (i === index ? { ...note, ...patch } : note)),
    )
  }

  return (
    <main className="app">
      <div className="tab-editor">
        <TuningColumn tuning={tuning} onChange={updateString} />
        <TabGrid
          columns={columns}
          stringCount={tuning.length}
          onFretChange={handleFretChange}
          onColumnLeave={handleColumnLeave}
        />
      </div>
    </main>
  )
}

export default App
