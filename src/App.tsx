import { useCallback } from 'react'
import { useScrollSpy } from './hooks/useScrollSpy'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { QuickInfo } from './components/QuickInfo'
import { About } from './components/About'
import { Menu } from './components/Menu'
import { PopularDishes } from './components/PopularDishes'
import { Gallery } from './components/Gallery'
import { Experience } from './components/Experience'
import { Reviews } from './components/Reviews'
import { Location } from './components/Location'
import { Contact } from './components/Contact'
import { FloatingActions } from './components/FloatingActions'
import { Footer } from './components/Footer'
import { Preloader } from './components/ui/Preloader'
import { ScrollProgress } from './components/ui/ScrollProgress'

const sectionIds = ['home', 'about', 'menu', 'gallery', 'reviews', 'contact']

export default function App() {
  const activeSection = useScrollSpy(sectionIds)

  const handleNavigate = useCallback((id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="min-h-screen bg-charcoal-950">
      <Preloader />
      <ScrollProgress />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <Hero onNavigate={handleNavigate} />
        <QuickInfo />
        <About />
        <Menu onNavigate={handleNavigate} />
        <PopularDishes />
        <Gallery />
        <Experience />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer onNavigate={handleNavigate} />
      <FloatingActions />
    </div>
  )
}
