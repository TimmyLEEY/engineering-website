import Metadata from '../ui/Metadata'

export default function RouteErrorBoundary() {
  return (
    <main role="alert">
      <Metadata title="Page unavailable" noIndex />
      <h1>Page unavailable</h1>
      <a href="/">Return home</a>
    </main>
  )
}
