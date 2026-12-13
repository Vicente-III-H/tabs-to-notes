import type { TabColumn } from '../music/tab.ts'

interface TabGridProps {
  columns: TabColumn[]
  stringCount: number
}

function TabGrid({ columns, stringCount }: TabGridProps) {
  const rows = Array.from({ length: stringCount }, (_, i) => i)

  return (
    <div className="tab-grid">
      {columns.map((column, columnIndex) => (
        <div key={column.id} className={`tab-grid__column tab-grid__column--${column.kind}`}>
          {rows.map((row) =>
            column.kind === 'spacer' ? (
              <div key={row} className="tab-grid__cell tab-grid__spacer" aria-hidden="true" />
            ) : (
              <div key={row} className="tab-grid__cell">
                {/* Read-only until fret input is implemented. */}
                <input
                  type="text"
                  inputMode="numeric"
                  className="tab-grid__fret"
                  aria-label={`String ${row + 1}, column ${columnIndex + 1}`}
                  placeholder="–"
                  autoComplete="off"
                  value={column.frets[row]}
                  readOnly
                />
              </div>
            ),
          )}
        </div>
      ))}

      {/* Decorative empty string lines out to the card's right edge. */}
      <div className="tab-grid__column tab-grid__filler" aria-hidden="true">
        {rows.map((row) => (
          <div key={row} className="tab-grid__cell tab-grid__filler-line" />
        ))}
      </div>
    </div>
  )
}

export default TabGrid
