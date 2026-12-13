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

// Moves a note up (or down, if negative) by a number of semitones, rolling
// the octave over at C: { B, 4 } + 1 → { C, 5 }.
export function transpose({ pitch, octave }: Note, semitones: number): Note {
  const absolute = octave * 12 + pitch + semitones
  return { pitch: ((absolute % 12) + 12) % 12, octave: Math.floor(absolute / 12) }
}

// The note a fret produces on a string tuned to `base`, or null for a blank fret.
export function fretToNote(base: Note, fret: string): Note | null {
  return fret === '' ? null : transpose(base, Number(fret))
}
