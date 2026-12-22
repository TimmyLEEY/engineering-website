import Home from './pages/Home'
import RootLayout from './components/layout/RootLayout'
import RouteErrorBoundary from './components/layout/RouteErrorBoundary'
import Studio from './pages/Studio'
import { pages } from './config/navigation'

export const routes = [{
  path: '/',
  Component: RootLayout,
  ErrorBoundary: RouteErrorBoundary,
  children: pages.map(({ path, title }) => ({
    path,
    element: path === "/" ? <Home /> : <Studio title={title} />,
  })),
}]

if (import.meta.env.DEV) {
  routes.push({
    path: '/design-system',
    ErrorBoundary: RouteErrorBoundary,
    hydrateFallbackElement: <p role='status'>Loading design system...</p>,
    lazy: () => import('./pages/DesignSystem'),
  })
}
