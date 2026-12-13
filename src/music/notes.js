// Pitch classes in flat notation, indexed by semitones above C.
export const NOTE_NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

// A note is { pitch: 0–11, octave: integer }, e.g. { pitch: 1, octave: 5 } → "Db5".
export function formatNote({ pitch, octave }) {
  return `${NOTE_NAMES_FLAT[pitch]}${octave}`
}
