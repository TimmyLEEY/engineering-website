import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Lazy-import this boundary only on pages that need a 3D scene.
// Fiber disposes declarative scene objects. Callers own external primitives.
export default function DemandCanvas({ children, fallback = null }) {
  const reduced = useReducedMotion()
  if (reduced) return fallback
  return (
    <Canvas frameloop="demand" dpr={[1, 1.5]} fallback={fallback}>
      {children}
    </Canvas>
  )
}
