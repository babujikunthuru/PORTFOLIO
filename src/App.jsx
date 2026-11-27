import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import BackToTop from './components/BackToTop'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'
import NotFound from './pages/NotFound'

function App() {
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = (
      localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'
    )
  }, [])

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
      return undefined
    }

    const targetId = location.hash.slice(1)
    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [location.pathname, location.hash])

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/projects/:projectId" element={<PageTransition><ProjectDetails /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>
      <BackToTop />
    </>
  )
}

export default App
