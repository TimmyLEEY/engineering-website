import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Pass a stable setup callback. GSAP reverts scoped animations and triggers.
export function useScopedAnimation(scope, setup) {
  const reduced = useReducedMotion()
  useGSAP((context, contextSafe) => {
    if (!reduced) return setup({ gsap, ScrollTrigger, context, contextSafe })
  }, { scope, dependencies: [setup, reduced], revertOnUpdate: true })
}
