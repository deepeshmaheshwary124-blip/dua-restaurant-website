import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SmartImage } from '../components/ui/SmartImage'
import { IMAGES } from '../data/images'

const galleryImages = [
  { src: IMAGES.gallery1, alt: 'Grilled BBQ skewers at Dua Restaurant', category: 'Food' },
  { src: IMAGES.muttonKarahi, alt: 'Traditional karahi dish', category: 'Food' },
  { src: IMAGES.gallery3, alt: 'Restaurant interior', category: 'Interior' },
  { src: IMAGES.chickenTikka, alt: 'Chicken tikka', category: 'Food' },
  { src: IMAGES.gallery5, alt: 'Restaurant exterior', category: 'Exterior' },
  { src: IMAGES.chai, alt: 'Doodh Pati Chai', category: 'Drinks' },
  { src: IMAGES.naan, alt: 'Fresh naan bread from tandoor', category: 'Food' },
  { src: IMAGES.gulabJamun, alt: 'Gulab Jamun dessert', category: 'Desserts' },
  { src: IMAGES.chickenCurry, alt: 'Chicken curry', category: 'Food' },
  { src: IMAGES.biryani, alt: 'Fragrant biryani', category: 'Food' },
  { src: IMAGES.seekhKebab, alt: 'Seekh kebab on grill', category: 'BBQ' },
  { src: IMAGES.gallery2, alt: 'Restaurant ambiance', category: 'Interior' },
]

const categories = ['All', 'Food', 'BBQ', 'Drinks', 'Desserts', 'Interior', 'Exterior']

export function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = filter === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === filter)

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const nextImage = useCallback(() => setLightboxIndex(prev => prev === null ? null : (prev + 1) % filtered.length), [filtered.length])
  const prevImage = useCallback(() => setLightboxIndex(prev => prev === null ? null : (prev - 1 + filtered.length) % filtered.length), [filtered.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [lightboxIndex, closeLightbox, nextImage, prevImage])

  // Touch swipe for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX)
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return
    const diff = touchStart - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextImage()
      else prevImage()
    }
    setTouchStart(null)
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-16 lg:py-20 overflow-hidden">
        <div className="section-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Gallery</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-cream-50 mb-4">
                A Glimpse Inside
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-cream-200/60 max-w-xl mx-auto">
                Explore the food, atmosphere, and experience of Dua Restaurant Maripur.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-4 sticky top-16 z-30 bg-charcoal-950/80 backdrop-blur-xl border-y border-white/5">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  filter === cat
                    ? 'bg-gold-500 text-charcoal-950'
                    : 'bg-white/5 text-cream-200/60 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="py-12 lg:py-16">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="popLayout">
              <motion.div
                layout
                className="columns-2 md:columns-3 lg:columns-4 gap-4 lg:gap-5"
              >
                {filtered.map((img, i) => (
                  <motion.button
                    key={img.src + i}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                    onClick={() => setLightboxIndex(i)}
                    className="group relative w-full mb-4 lg:mb-5 rounded-2xl overflow-hidden block break-inside-avoid cursor-pointer border border-white/5 hover:border-gold-500/20 transition-all duration-500"
                  >
                    <SmartImage src={img.src} alt={img.alt} className="w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                      <p className="text-xs text-gold-400 mb-0.5">{img.category}</p>
                      <p className="text-sm text-cream-50 font-medium">{img.alt}</p>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[100] bg-charcoal-950/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <button onClick={closeLightbox} className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10" aria-label="Close">
              <svg className="w-5 h-5 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <button onClick={(e) => { e.stopPropagation(); prevImage() }} className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10" aria-label="Previous">
              <svg className="w-5 h-5 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={(e) => { e.stopPropagation(); nextImage() }} className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10" aria-label="Next">
              <svg className="w-5 h-5 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[80vh] w-full"
            >
              <img src={filtered[lightboxIndex].src} alt={filtered[lightboxIndex].alt} className="w-full h-auto max-h-[80vh] object-contain rounded-xl" />
              <p className="text-center text-cream-200/60 text-sm mt-4">{filtered[lightboxIndex].alt}</p>
              <p className="text-center text-cream-200/30 text-xs mt-1">{lightboxIndex + 1} / {filtered.length}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
