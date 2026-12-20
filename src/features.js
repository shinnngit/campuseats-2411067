// Pure functions for order notes: no React, no Firebase, so they are easy to test.
export const MAX_NOTE_LENGTH = 200

// Save a note on one cart line. Returns a NEW cart; the old one is not changed.
// Spaces are kept while typing, so the user can write "no sambal".
export function setLineNote(cart, itemId, note) {
  return cart.map((line) =>
    line.item.id === itemId
      ? { ...line, note: (note ?? '').slice(0, MAX_NOTE_LENGTH) }
      : line,
  )
}

// What gets saved in the order: trimmed, spaces-only becomes '', and not too long.
export function cleanNote(note) {
  return (note ?? '').trim().slice(0, MAX_NOTE_LENGTH)
}