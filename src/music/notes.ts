// Pitch classes in flat notation, indexed by semitones above C.
export const NOTE_NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'] as const

export type NoteName = (typeof NOTE_NAMES_FLAT)[number]

export interface Note {
  /** Semitones above C, 0–11 (an index into NOTE_NAMES_FLAT). */
  pitch: number
  octave: number
}

// { pitch: 1, octave: 5 } → "Db5"
export function formatNote({ pitch, octave }: Note): string {
  return `${NOTE_NAMES_FLAT[pitch]}${octave}`
}
