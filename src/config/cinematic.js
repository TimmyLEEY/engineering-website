const base = '/assets/cinematic/blueprint-to-building'

export const cinematic = {
  desktop: {
    path: base + '/desktop',
    frameCount: 0,
    preload: { strategy: 'window', ahead: 8, behind: 2 },
  },
  mobile: {
    path: base + '/mobile',
    frameCount: 0,
    preload: { strategy: 'window', ahead: 3, behind: 1 },
  },
  fallback: { type: 'summary', poster: null },
}

export const buildingFilm = { base: base + '/', fps: 30, lastFrame: 539 }
