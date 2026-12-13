import type { ChangeEvent, CSSProperties, FocusEvent } from 'react'
import { formatNote, fretToNote, type Note } from '../music/notes.ts'
import { isEmptyFretColumn, isFretColumn, type FretColumn, type TabColumn } from '../music/tab.ts'

const EM_DASH = '—'
// Enough faint dashes per row to reach the card's edge on wide screens; the card clips the rest.
const FILLER_DASH_COUNT = 60
const fillerDashes = Array.from({ length: FILLER_DASH_COUNT }, (_, i) => i)

const MAX_FRET_DIGITS = 2
const FRET_PATTERN = new RegExp(`^\\d{0,${MAX_FRET_DIGITS}}$`)

interface TabGridProps {
  columns: TabColumn[]
  /** Base note of each string, top (highest) string first. */
  tuning: Note[]
  onFretChange: (columnId: string, row: number, value: string) => void
  /** Called when focus moves out of a fret column (to another column or off the grid). */
  onColumnLeave: (columnId: string) => void
}

function TabGrid({ columns, tuning, onFretChange, onColumnLeave }: TabGridProps) {
  const rows = tuning.map((_, i) => i)
  // 1-based position among fret columns only (spacers don't count), for labels.
  const fretColumnNumbers = new Map(
    columns.filter(isFretColumn).map((column, i) => [column.id, i + 1]),
  )
  // The card background's height depends on the number of strings (see App.css).
  const trackStyle = { '--string-count': tuning.length } as CSSProperties

  function renderFretColumn(column: FretColumn) {
    const columnNumber = fretColumnNumbers.get(column.id)

    function handleBlur(event: FocusEvent<HTMLDivElement>) {
      const next = event.relatedTarget as Node | null
      if (!event.currentTarget.contains(next)) onColumnLeave(column.id)
    }

    return (
      <div key={column.id} className="tab-grid__column tab-grid__column--frets" onBlur={handleBlur}>
        <div className="tab-grid__cells">
          {rows.map((row) => (
            <div key={row} className="tab-grid__cell">
              <input
                type="text"
                inputMode="numeric"
                maxLength={MAX_FRET_DIGITS}
                className="tab-grid__fret"
                aria-label={`String ${row + 1}, column ${columnNumber}`}
                placeholder={EM_DASH}
                autoComplete="off"
                value={column.frets[row]}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  const value = event.target.value
                  if (FRET_PATTERN.test(value)) onFretChange(column.id, row, value)
                }}
              />
            </div>
          ))}
        </div>

        {/* Translated notes, top string first; only for columns with at least one fret. */}
        {!isEmptyFretColumn(column) && (
          <ul className="tab-grid__notes" aria-label={`Notes for column ${columnNumber}`}>
            {rows.map((row) => {
              const note = fretToNote(tuning[row], column.frets[row])
              return <li key={row}>{note ? formatNote(note) : EM_DASH}</li>
            })}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div className="tab-grid">
      <div className="tab-grid__track" style={trackStyle}>
        <div className="tab-grid__card" aria-hidden="true" />

        {columns.map((column) =>
          isFretColumn(column) ? (
            renderFretColumn(column)
          ) : (
            <div key={column.id} className="tab-grid__column tab-grid__column--spacer">
              <div className="tab-grid__cells">
                {rows.map((row) => (
                  <div key={row} className="tab-grid__cell tab-grid__spacer" aria-hidden="true">
                    {EM_DASH}
                  </div>
                ))}
              </div>
            </div>
          ),
        )}

        {/* Decorative empty string lines out to the card's right edge. */}
        <div className="tab-grid__column tab-grid__filler" aria-hidden="true">
          <div className="tab-grid__cells">
            {rows.map((row) => (
              <div key={row} className="tab-grid__cell tab-grid__filler-line">
                {fillerDashes.map((i) => (
                  <span key={i} className="tab-grid__filler-dash">
                    {EM_DASH}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TabGrid
