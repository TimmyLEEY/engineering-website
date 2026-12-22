import {services,works} from '../src/data/atlas.js'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { createServer } from 'vite'
import { framePath } from '../src/utils/framePath.js'
import { cinematic } from '../src/config/cinematic.js'

test('dedicated pages and metadata', async (t) => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  const { routes } = await server.ssrLoadModule('/src/routes.jsx')
  const cases = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/services', 'Engineering Services'],
    ['/services/example', 'Not Found'],
    ['/projects', 'Projects'],
    ['/projects/example', 'Not Found'],
    ['/leadership', 'Leadership'],
    ['/contact', 'Contact'],
    ['/request-quote', 'Request a Quote'],
    ...[...services,...works].map(x=>[x.path,x.title]),
    ['/unknown/path', 'Not Found'],
  ]
  for (const [path, heading] of cases) {
    await t.test(path, () => {
      const router = createMemoryRouter(routes, { initialEntries: [path] })
      try {
        const html = renderToStaticMarkup(createElement(RouterProvider, { router }))
        assert.match(html, /<h1>/)
        const title=path==='/'?'Engineering and Construction':heading
        assert.ok(html.includes('<title>'+title+' | MMZ Construction</title>'))
        assert.equal(html.includes('content="noindex"'),heading==='Not Found')
        if(path==='/')assert.match(html,/Precision.*Meets.*Possibility/)
        if (path.endsWith('/example')) {
          assert.equal(router.state.matches.at(-1).params.slug, 'example')
        }
      } finally {
        router.dispose()
      }
    })
  }
})

test('frame paths are bounded and disabled until assets exist', () => {
  for (const variant of ['desktop', 'mobile']) {
    const sequence = cinematic[variant]
    assert.equal(framePath(sequence, 1), null)
    const configured = { ...sequence, frameCount: 2 }
    assert.equal(framePath(configured, 0), null)
    assert.equal(framePath(configured, 2), sequence.path + '/0002.webp')
    assert.equal(framePath(configured, 3), null)
  }
})
