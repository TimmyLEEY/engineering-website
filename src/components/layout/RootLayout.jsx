import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function RootLayout() {
  const main = useRef(null)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) main.current.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <>
      <a href="#main">Skip to content</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}><Outlet /></main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
