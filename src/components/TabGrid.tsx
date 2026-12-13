import type { ChangeEvent, FocusEvent } from 'react'
import { isFretColumn, type TabColumn } from '../music/tab.ts'

const EM_DASH = '—'
// Enough faint dashes per row to reach the card's edge on wide screens; the card clips the rest.
const FILLER_DASH_COUNT = 60
const fillerDashes = Array.from({ length: FILLER_DASH_COUNT }, (_, i) => i)

const MAX_FRET_DIGITS = 2
const FRET_PATTERN = new RegExp(`^\\d{0,${MAX_FRET_DIGITS}}$`)

interface TabGridProps {
  columns: TabColumn[]
  stringCount: number
  onFretChange: (columnId: string, row: number, value: string) => void
  /** Called when focus moves out of a fret column (to another column or off the grid). */
  onColumnLeave: (columnId: string) => void
}

function TabGrid({ columns, stringCount, onFretChange, onColumnLeave }: TabGridProps) {
  const rows = Array.from({ length: stringCount }, (_, i) => i)
  // 1-based position among fret columns only (spacers don't count), for labels.
  const fretColumnNumbers = new Map(
    columns.filter(isFretColumn).map((column, i) => [column.id, i + 1]),
  )

  return (
    <div className="tab-grid">
      {columns.map((column) => {
        if (column.kind === 'spacer') {
          return (
            <div key={column.id} className="tab-grid__column tab-grid__column--spacer">
              {rows.map((row) => (
                <div key={row} className="tab-grid__cell tab-grid__spacer" aria-hidden="true">
                  {EM_DASH}
                </div>
              ))}
            </div>
          )
        }

        const columnNumber = fretColumnNumbers.get(column.id)

        function handleBlur(event: FocusEvent<HTMLDivElement>) {
          const next = event.relatedTarget as Node | null
          if (!event.currentTarget.contains(next)) onColumnLeave(column.id)
        }

        return (
          <div
            key={column.id}
            className="tab-grid__column tab-grid__column--frets"
            onBlur={handleBlur}
          >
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
        )
      })}

      {/* Decorative empty string lines out to the card's right edge. */}
      <div className="tab-grid__column tab-grid__filler" aria-hidden="true">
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
  )
}

export default TabGrid
