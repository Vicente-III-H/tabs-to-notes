import { useEffect, useRef, useState } from 'react'

const DIGITS_ONLY = /^\d*$/

function OctaveInput({ octave, onChange }) {
  const [draft, setDraft] = useState(String(octave))
  // The octave before this round of editing; restored if the field is left empty.
  const previousOctaveRef = useRef(octave)
  const draftRef = useRef(draft)
  const onChangeRef = useRef(onChange)

  function updateDraft(next) {
    draftRef.current = next
    setDraft(next)
  }

  useEffect(() => {
    onChangeRef.current = onChange
  })

  // If the popup closes while the field is empty (click outside, Escape), no
  // blur event reaches us, so restore the previous octave on unmount instead.
  useEffect(
    () => () => {
      if (draftRef.current === '') onChangeRef.current(previousOctaveRef.current)
    },
    [],
  )

  function handleChange(event) {
    const next = event.target.value
    if (!DIGITS_ONLY.test(next)) return
    updateDraft(next)
    if (next !== '') onChange(Number(next))
  }

  function handleFocus() {
    previousOctaveRef.current = octave
  }

  function handleBlur() {
    if (draft === '') {
      updateDraft(String(previousOctaveRef.current))
      onChange(previousOctaveRef.current)
    } else {
      updateDraft(String(Number(draft))) // "03" → "3"
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') event.currentTarget.blur()
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      className="popup-field octave-input"
      aria-label="Octave"
      autoComplete="off"
      value={draft}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    />
  )
}

export default OctaveInput
