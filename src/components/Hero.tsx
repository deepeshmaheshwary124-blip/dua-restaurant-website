import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SmartImage } from './ui/SmartImage'
import { MagneticButton } from './ui/MagneticButton'
import { WHATSAPP_LINKS, PHONE_LINK } from '../data/restaurantInfo'

interface HeroProps {
  onNavigate: (id: string) => void
}

const heroBg = 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1920&q=80'

export function Hero({ onNavigate }: HeroProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <SmartImage src={heroBg} alt="Grilled Pakistani BBQ dishes at Dua Restaurant Maripur" className="absolute inset-0 w-full h-full" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/85 to-charcoal-950/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/70 via-transparent to-transparent" />
      </motion.div>

      {/* Subtle noise overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 section-padding w-full pt-20"
      >
        <div className="max-w-6xl mx-auto">
          {/* Urdu */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-urdu text-gold-400/90 text-2xl mb-4 text-center md:text-left"
          >
            دعا ریسٹورینٹ
          </motion.p>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="heading-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-cream-50 leading-[1.05] text-balance"
          >
            Dua Restaurant
            <span className="block text-gold-400 mt-1">Maripur</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-lg md:text-xl text-cream-200/80 mt-6 max-w-xl font-light leading-relaxed"
          >
            Authentic Taste. Made to Bring People Together.
          </motion.p>

          {/* Rating & location inline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6"
          >
            <div className="flex items-center gap-2">
              <span className="text-gold-400 text-lg">★★★★</span>
              <span className="text-gold-400 text-lg">★</span>
              <span className="text-cream-200/70 text-sm">4.2 · 3,955 Google Reviews</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/20" />
            <p className="text-cream-200/60 text-sm">Mauripur Road, Hingorabad Lyari, Karachi</p>
          </motion.div>

          {/* CTAs with magnetic effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-wrap gap-3 mt-8"
          >
            <MagneticButton onClick={() => onNavigate('menu')} className="btn-primary">
              View Menu
            </MagneticButton>
            <MagneticButton
              href="https://www.google.com/maps/search/?api=1&query=Dua+Restaurant+Maripur+Mauripur+Road+Karachi"
              className="btn-outline"
            >
              Get Directions
            </MagneticButton>
            <MagneticButton href={WHATSAPP_LINKS.order} className="btn-outline">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </MagneticButton>
            <MagneticButton href={PHONE_LINK} className="btn-outline">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              Call
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating cards - desktop only */}
      <div className="hidden lg:block absolute inset-0 z-10 pointer-events-none">
        {/* Rating card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="absolute top-[20%] right-[6%] pointer-events-auto"
        >
          <div className="animate-float-slow">
            <div className="glass-card rounded-2xl p-5 w-48 shadow-2xl">
              <div className="flex items-center gap-1 mb-1">
                <span className="text-gold-400 text-lg">★</span>
                <span className="text-cream-50 font-display text-2xl font-bold">4.2</span>
              </div>
              <p className="text-xs text-cream-200/60">3,955 Google Reviews</p>
              <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[84%] bg-gradient-to-r from-gold-400 to-gold-600 rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Location card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="absolute bottom-[18%] right-[10%] pointer-events-auto"
        >
          <div className="animate-float-medium">
            <div className="glass-card rounded-2xl p-5 w-52 shadow-2xl">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-gold-500/15 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><circle cx="12" cy="11" r="2.5" strokeWidth="2" /></svg>
                </div>
                <div>
                  <p className="text-xs text-cream-200/50 mb-0.5">Location</p>
                  <p className="text-sm text-cream-100 font-medium leading-tight">Mauripur Road, Karachi</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Opening status card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="absolute bottom-[28%] right-[3%] pointer-events-auto"
        >
          <div className="animate-float-fast">
            <div className="glass-card rounded-2xl p-4 w-44 shadow-2xl">
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="text-sm font-medium text-cream-50">Open Now</span>
              </div>
              <p className="text-xs text-cream-200/60">Closes 2:30 AM</p>
            </div>
          </div>
        </motion.div>

        {/* Popular dish card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute top-[30%] right-[2%] pointer-events-auto"
        >
          <div className="animate-float-medium" style={{ animationDelay: '1s' }}>
            <div className="glass-card rounded-2xl p-4 w-48 shadow-2xl">
              <p className="text-xs text-gold-400 mb-1">⭐ Popular Pick</p>
              <p className="text-sm font-display font-semibold text-cream-50">Dumba Karahi</p>
              <p className="text-xs text-cream-200/50 mt-0.5">House specialty</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-cream-200/40 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-cream-200/40 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
