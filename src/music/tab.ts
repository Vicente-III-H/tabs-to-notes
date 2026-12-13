// A tab is a sequence of columns read left to right.
// - spacer: a blank column used only for spacing; it never produces a note.
// - frets: one fret value per string, top (highest) string first. '' means blank.
export type SpacerColumn = { id: string; kind: 'spacer' }
export type FretColumn = { id: string; kind: 'frets'; frets: string[] }
export type TabColumn = SpacerColumn | FretColumn

export function isFretColumn(column: TabColumn): column is FretColumn {
  return column.kind === 'frets'
}

export function createSpacerColumn(): SpacerColumn {
  return { id: crypto.randomUUID(), kind: 'spacer' }
}

export function createFretColumn(stringCount: number): FretColumn {
  return { id: crypto.randomUUID(), kind: 'frets', frets: Array<string>(stringCount).fill('') }
}

export const DEFAULT_SPACER_COLUMNS = 2

// A fresh tab: `spacerCount` spacer columns, then one empty fret column.
// A negative or fractional count is treated like Array.from's length (floored, min 0).
export function createDefaultColumns(
  stringCount: number,
  spacerCount: number = DEFAULT_SPACER_COLUMNS,
): TabColumn[] {
  const spacers = Array.from({ length: spacerCount }, createSpacerColumn)
  return [...spacers, createFretColumn(stringCount)]
}

export function isEmptyFretColumn(column: TabColumn): boolean {
  return column.kind === 'frets' && column.frets.every((fret) => fret === '')
}

// Returns a copy of `columns` with one fret value changed.
export function setFret(
  columns: TabColumn[],
  columnId: string,
  row: number,
  value: string,
): TabColumn[] {
  return columns.map((column) =>
    column.id === columnId && column.kind === 'frets'
      ? { ...column, frets: column.frets.map((fret, i) => (i === row ? value : fret)) }
      : column,
  )
}

// Enforces the column rules after any change:
// - the leading spacer columns are kept as they are;
// - there is exactly one empty fret column, and it is the right-most one, except
//   that `protectedId` (the column being edited) is kept even if it is empty,
//   so clearing a value to retype it does not remove the column mid-edit;
// - consecutive fret columns are separated by exactly one spacer column.
// Existing fret column ids are kept so React keeps focus in the edited input.
export function normalizeColumns(
  columns: TabColumn[],
  stringCount: number,
  protectedId: string | null,
): TabColumn[] {
  const firstFretIndex = columns.findIndex(isFretColumn)
  const leadingSpacers = firstFretIndex === -1 ? columns : columns.slice(0, firstFretIndex)

  const fretColumns = columns.filter(isFretColumn)
  const kept = fretColumns.filter(
    (column, i) =>
      !isEmptyFretColumn(column) || column.id === protectedId || i === fretColumns.length - 1,
  )

  const last = kept.at(-1)
  if (!last || !isEmptyFretColumn(last)) kept.push(createFretColumn(stringCount))

  const result: TabColumn[] = [...leadingSpacers]
  kept.forEach((column, i) => {
    if (i > 0) result.push({ id: `sep-${column.id}`, kind: 'spacer' })
    result.push(column)
  })
  return result
}
