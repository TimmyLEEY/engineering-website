import { cinematic } from '../../config/cinematic'
import { useDevice } from '../../hooks/useDevice'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function useSequence(lightweight = false) {
  const { viewport } = useDevice()
  const reduced = useReducedMotion()
  const sequence = viewport === 'desktop' ? cinematic.desktop : cinematic.mobile
  if (reduced || lightweight || !sequence.frameCount) return cinematic.fallback
  return sequence
}
