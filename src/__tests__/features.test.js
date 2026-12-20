import { describe, it, expect } from 'vitest'
import { setLineNote, cleanNote, MAX_NOTE_LENGTH } from '../features.js'

const cart = [
  { item: { id: 'a' }, qty: 1, note: '' },
  { item: { id: 'b' }, qty: 2, note: 'keep' },
]

describe('setLineNote', () => {
  it('saves a normal note on the right line only', () => {
    const next = setLineNote(cart, 'a', 'no sambal')
    expect(next[0].note).toBe('no sambal')
    expect(next[1].note).toBe('keep')
  })

  it('does not change the original cart', () => {
    setLineNote(cart, 'a', 'no sambal')
    expect(cart[0].note).toBe('')
  })

  it('cuts a very long note to the maximum length', () => {
    const next = setLineNote(cart, 'a', 'x'.repeat(MAX_NOTE_LENGTH + 50))
    expect(next[0].note).toHaveLength(MAX_NOTE_LENGTH)
  })
})

describe('cleanNote', () => {
  it('trims a normal note', () => {
    expect(cleanNote('  no sambal  ')).toBe('no sambal')
  })

  it('turns a spaces-only note into an empty note', () => {
    expect(cleanNote('     ')).toBe('')
  })

  it('handles a missing note', () => {
    expect(cleanNote(undefined)).toBe('')
  })
})