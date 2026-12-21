import { useEffect } from 'react'

// Draw only on demand. The caller owns the decoded frame cache.
export function useCanvasFrame(ref, frame) {
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || !frame) return
    const id = requestAnimationFrame(() => {
      canvas.getContext('2d')?.drawImage(frame, 0, 0, canvas.width, canvas.height)
    })
    return () => cancelAnimationFrame(id)
  }, [ref, frame])
}
