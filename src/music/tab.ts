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

// A fresh tab: two spacer columns, then one empty fret column.
export function createDefaultColumns(stringCount: number): TabColumn[] {
  return [createSpacerColumn(), createSpacerColumn(), createFretColumn(stringCount)]
}
