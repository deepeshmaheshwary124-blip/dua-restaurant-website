import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from './ui/ScrollReveal'
import { SmartImage } from './ui/SmartImage'

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1544025162-d7669428506f?auto=format&fit=crop&w=800&q=80', alt: 'Grilled BBQ skewers at Dua Restaurant', category: 'Food' },
  { src: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80', alt: 'Traditional karahi dish', category: 'Food' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80', alt: 'Restaurant interior', category: 'Interior' },
  { src: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80', alt: 'Chicken tikka', category: 'Food' },
  { src: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=600&q=80', alt: 'Restaurant exterior', category: 'Exterior' },
  { src: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=600&q=80', alt: 'Doodh Pati Chai', category: 'Drinks' },
  { src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80', alt: 'Fresh naan bread from tandoor', category: 'Food' },
  { src: 'https://images.unsplash.com/photo-1605478371487-186b4d3a0d0b?auto=format&fit=crop&w=600&q=80', alt: 'Gulab Jamun dessert', category: 'Desserts' },
  { src: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=800&q=80', alt: 'Chicken curry', category: 'Food' },
]

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const nextImage = useCallback(() => {
    setLightboxIndex(prev => prev === null ? null : (prev + 1) % galleryImages.length)
  }, [])

  const prevImage = useCallback(() => {
    setLightboxIndex(prev => prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length)
  }, [])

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

  return (
    <section id="gallery" className="relative py-24 lg:py-32">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Gallery</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50 mb-4">
                A Glimpse Inside
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-cream-200/60 max-w-xl mx-auto">
                Explore the food, atmosphere, and experience of Dua Restaurant Maripur.
              </p>
            </ScrollReveal>
          </div>

          {/* Masonry grid */}
          <div className="columns-2 md:columns-3 gap-4 lg:gap-5">
            {galleryImages.map((img, i) => (
              <motion.button
                key={i}
                onClick={() => setLightboxIndex(i)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative w-full mb-4 lg:mb-5 rounded-2xl overflow-hidden block break-inside-avoid cursor-pointer border border-white/5 hover:border-gold-500/20 transition-all duration-500"
              >
                <SmartImage src={img.src} alt={img.alt} className="w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                  <p className="text-xs text-gold-400 mb-0.5">{img.category}</p>
                  <p className="text-sm text-cream-50 font-medium">{img.alt}</p>
                </div>
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-charcoal-950/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-4 h-4 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-charcoal-950/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
              aria-label="Close gallery"
            >
              <svg className="w-5 h-5 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {/* Prev / Next */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage() }}
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
              aria-label="Previous image"
            >
              <svg className="w-5 h-5 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage() }}
              className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
              aria-label="Next image"
            >
              <svg className="w-5 h-5 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[80vh] w-full"
            >
              <img
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
              />
              <p className="text-center text-cream-200/60 text-sm mt-4">{galleryImages[lightboxIndex].alt}</p>
              <p className="text-center text-cream-200/30 text-xs mt-1">{lightboxIndex + 1} / {galleryImages.length}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
