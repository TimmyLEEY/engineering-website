import RootLayout from './components/layout/RootLayout'
import RouteErrorBoundary from './components/layout/RouteErrorBoundary'
import PlaceholderPage from './pages/PlaceholderPage'
import { pages } from './config/navigation'

export const routes = [{
  path: '/',
  Component: RootLayout,
  ErrorBoundary: RouteErrorBoundary,
  children: pages.map(({ path, title }) => ({
    path,
    element: <PlaceholderPage title={title} />,
  })),
}]
