import { useMediaQuery } from './useMediaQuery'

function breakpoint(name) {
  if (typeof document === 'undefined') return '0px'
  return getComputedStyle(document.documentElement).getPropertyValue('--breakpoint-' + name).trim()
}

export function useDevice() {
  const tablet = useMediaQuery('(min-width: ' + breakpoint('md') + ')')
  const desktop = useMediaQuery('(min-width: ' + breakpoint('lg') + ')')
  const coarsePointer = useMediaQuery('(pointer: coarse)')
  return { viewport: desktop ? 'desktop' : tablet ? 'tablet' : 'mobile', coarsePointer }
}
