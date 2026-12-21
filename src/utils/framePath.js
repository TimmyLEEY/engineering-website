// Frames are one-based. Empty sequences never produce network requests.
export function framePath(sequence, number) {
  if (!Number.isInteger(number) || number < 1 || number > sequence.frameCount) return null
  return sequence.path + '/' + String(number).padStart(4, '0') + '.webp'
}
