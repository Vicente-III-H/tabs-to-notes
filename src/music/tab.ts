// A tab is a sequence of columns read left to right.
// - spacer: a blank column used only for spacing; it never produces a note.
// - frets: one fret value per string, top (highest) string first. '' means blank.
export type TabColumn =
  | { id: string; kind: 'spacer' }
  | { id: string; kind: 'frets'; frets: string[] }

export function createSpacerColumn(): TabColumn {
  return { id: crypto.randomUUID(), kind: 'spacer' }
}

export function createFretColumn(stringCount: number): TabColumn {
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
