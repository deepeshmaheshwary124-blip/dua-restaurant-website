import { useState, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { FloatingActions } from './components/FloatingActions'
import { SmoothScroll } from './components/ui/SmoothScroll'
import { HomePage } from './pages/HomePage'
import { MenuPage } from './pages/MenuPage'
import { AboutPage } from './pages/AboutPage'
import { GalleryPage } from './pages/GalleryPage'
import { ReviewsPage } from './pages/ReviewsPage'
import { ContactPage } from './pages/ContactPage'

export type PageId = 'home' | 'menu' | 'about' | 'gallery' | 'reviews' | 'contact'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

const pageTransition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
}

function App() {
  const [page, setPage] = useState<PageId>('home')

  const navigate = useCallback((target: PageId) => {
    setPage(target)
  }, [])

  // Update document title per page
  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: 'Dua Restaurant Maripur | Authentic Dining in Karachi',
      menu: 'Menu | Dua Restaurant Maripur',
      about: 'About | Dua Restaurant Maripur',
      gallery: 'Gallery | Dua Restaurant Maripur',
      reviews: 'Reviews | Dua Restaurant Maripur',
      contact: 'Contact | Dua Restaurant Maripur',
    }
    document.title = titles[page]
  }, [page])

  return (
    <SmoothScroll pageKey={page}>
      <div className="min-h-screen bg-charcoal-950 text-cream-100 overflow-x-hidden">
        <Navbar currentPage={page} onNavigate={navigate} />

        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              {page === 'home' && <HomePage onNavigate={navigate} />}
              {page === 'menu' && <MenuPage />}
              {page === 'about' && <AboutPage onNavigate={navigate} />}
              {page === 'gallery' && <GalleryPage />}
              {page === 'reviews' && <ReviewsPage />}
              {page === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <FloatingActions />
      </div>
    </SmoothScroll>
  )
}

export default App
