import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Mount once at layout level only when smooth scrolling is approved.
export function useSmoothScroll(enabled = false) {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!enabled || reduced) return
    gsap.registerPlugin(ScrollTrigger)
    const lenis = new Lenis({ autoRaf: false, anchors: true })
    const tick = (seconds) => lenis.raf(seconds * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [enabled, reduced])
}
