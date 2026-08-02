import { motion } from 'framer-motion'
import { useRef } from 'react'
import { SmartImage } from '../components/ui/SmartImage'
import { MagneticButton } from '../components/ui/MagneticButton'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { PopularDishes } from '../components/PopularDishes'
import { Reviews } from '../components/Reviews'
import { WHATSAPP_LINKS, PHONE_LINK, RESTAURANT } from '../data/restaurantInfo'
import { IMAGES } from '../data/images'
import type { PageId } from '../App'

interface HomePageProps {
  onNavigate: (page: PageId) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const ref = useRef<HTMLElement>(null)

  return (
    <>
      {/* ===== HERO ===== */}
      <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <SmartImage src={IMAGES.heroBg} alt="Grilled Pakistani BBQ dishes at Dua Restaurant Maripur" className="absolute inset-0 w-full h-full" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/80 to-charcoal-950/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/70 via-transparent to-transparent" />
        </motion.div>

        {/* Content */}
        <div className="relative z-20 section-padding w-full pt-20">
          <div className="max-w-6xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="font-urdu text-gold-400/90 text-2xl mb-4 text-center md:text-left"
            >
              دعا ریسٹورینٹ
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="heading-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-cream-50 leading-[1.05] text-balance"
            >
              Dua Restaurant
              <span className="block text-gold-400 mt-1">Maripur</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-lg md:text-xl text-cream-200/80 mt-6 max-w-xl font-light leading-relaxed"
            >
              Authentic Taste. Made to Bring People Together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6"
            >
              <div className="flex items-center gap-2">
                <span className="text-gold-400 text-lg">★★★★★</span>
                <span className="text-cream-200/70 text-sm">4.2 · 3,955 Google Reviews</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/20" />
              <p className="text-cream-200/60 text-sm">Mauripur Road, Hingorabad Lyari, Karachi</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              <MagneticButton onClick={() => onNavigate('menu')} className="btn-primary">View Menu</MagneticButton>
              <MagneticButton href={RESTAURANT.googleMapsUrl} className="btn-outline">Get Directions</MagneticButton>
              <MagneticButton href={WHATSAPP_LINKS.order} className="btn-outline">WhatsApp</MagneticButton>
              <MagneticButton href={PHONE_LINK} className="btn-outline">Call</MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Floating cards - desktop only */}
        <div className="hidden lg:block absolute inset-0 z-10 pointer-events-none">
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
                  <span className="text-sm text-emerald-300 font-medium">Open Now</span>
                </div>
                <p className="text-xs text-cream-200/50">Closes 2:30 AM</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] text-cream-200/40 tracking-[0.3em] uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-cream-200/40 to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== QUICK INFO STRIP ===== */}
      <section className="relative py-8 bg-charcoal-900/50 border-y border-white/5">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {[
              { value: '4.2 ★', label: 'Google Rating' },
              { value: '3,955', label: 'Reviews' },
              { value: 'Rs 1–5,000', label: 'Price Range' },
              { value: '2:30 AM', label: 'Open Until' },
              { value: 'Karachi', label: 'Location' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div>
                  <p className="text-lg md:text-xl text-gold-400 font-display font-semibold">{item.value}</p>
                  <p className="text-xs text-cream-200/40 mt-1">{item.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div className="relative">
                <div className="rounded-3xl overflow-hidden">
                  <SmartImage src={IMAGES.about1} alt="Restaurant atmosphere at Dua Restaurant Maripur" className="w-full h-[400px] lg:h-[500px]" />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl overflow-hidden border-4 border-charcoal-950 hidden md:block">
                  <SmartImage src={IMAGES.about2} alt="Pakistani dish at Dua Restaurant" className="w-full h-full" />
                </div>
                <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-gold-500/10 blur-2xl pointer-events-none" />
              </div>
            </ScrollReveal>

            <div>
              <ScrollReveal>
                <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">About Us</p>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="font-urdu text-gold-400/70 text-2xl mb-4">دعا ریسٹورینٹ</p>
              </ScrollReveal>
              <ScrollReveal delay={0.15}>
                <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50 mb-6 leading-tight">
                  Where Every Meal<br />Tells a Story
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className="text-cream-200/60 leading-relaxed mb-4">
                  At Dua Restaurant Maripur, food is more than sustenance — it's an invitation to gather, to share, and to experience the rich, authentic flavors of Pakistani cuisine.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="text-cream-200/60 leading-relaxed mb-8">
                  From sizzling karahi fresh off the flame to freshly baked naan from our tandoor, every dish is crafted with care and served in a warm, welcoming atmosphere.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <button onClick={() => onNavigate('about')} className="btn-outline">
                  Learn More About Us →
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== POPULAR DISHES ===== */}
      <PopularDishes />

      {/* ===== MENU PREVIEW ===== */}
      <section className="relative py-24 lg:py-32 bg-charcoal-900/30">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <ScrollReveal>
                <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Explore</p>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50">
                  Our Menu
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.15}>
                <p className="text-cream-200/60 max-w-xl mx-auto mt-4">
                  From traditional karahi to sizzling BBQ and freshly baked breads — explore our full range of authentic dishes.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.2}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {[
                  { name: 'Karahi', image: IMAGES.chickenKarahi },
                  { name: 'BBQ', image: IMAGES.seekhKebab },
                  { name: 'Biryani', image: IMAGES.biryani },
                  { name: 'Desserts', image: IMAGES.gulabJamun },
                ].map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => onNavigate('menu')}
                    className="group relative rounded-2xl overflow-hidden h-40 hover:scale-[1.02] transition-transform duration-400"
                  >
                    <SmartImage src={cat.image} alt={cat.name} className="w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent" />
                    <p className="absolute bottom-3 left-4 text-cream-50 font-display text-lg group-hover:text-gold-400 transition-colors">{cat.name}</p>
                  </button>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="text-center">
                <button onClick={() => onNavigate('menu')} className="btn-primary">
                  View Full Menu →
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <ScrollReveal>
                <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">The Experience</p>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50">
                  What to Expect
                </h2>
              </ScrollReveal>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '🍽', title: 'Authentic Flavors', desc: 'Traditional Pakistani recipes prepared with fresh ingredients and aromatic spices.' },
                { icon: '🤝', title: 'Welcoming Atmosphere', desc: 'A warm, inviting space perfect for family gatherings and meals with friends.' },
                { icon: '🌙', title: 'Late-Night Dining', desc: 'Open until 2:30 AM — satisfy your cravings long after midnight.' },
                { icon: '📍', title: 'Convenient Location', desc: 'Easy access on Mauripur Road, Hingorabad Lyari, Karachi.' },
                { icon: '🥘', title: 'Diverse Menu', desc: 'From karahi and BBQ to biryani, breads, and desserts — something for everyone.' },
                { icon: '⭐', title: 'Trusted by Thousands', desc: '4.2 stars from 3,955 Google reviews — a Karachi dining destination.' },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div className="group relative p-6 rounded-2xl bg-charcoal-800/30 border border-white/5 hover:border-gold-500/20 hover:bg-charcoal-800/50 transition-all duration-500">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h3 className="text-cream-50 font-display text-lg mb-2 group-hover:text-gold-400 transition-colors">{item.title}</h3>
                    <p className="text-sm text-cream-200/50 leading-relaxed">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <Reviews />

      {/* ===== LOCATION PREVIEW ===== */}
      <section className="relative py-24 lg:py-32 bg-charcoal-900/30">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Visit Us</p>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50 mb-6">
                  Find Us in Karachi
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.15}>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-gold-500/15 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><circle cx="12" cy="11" r="2.5" strokeWidth="2" /></svg>
                    </div>
                    <div>
                      <p className="text-cream-100 font-medium">Mauripur Rd, Hingorabad Lyari</p>
                      <p className="text-cream-200/50 text-sm">Karachi, Pakistan</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                      </span>
                    </div>
                    <div>
                      <p className="text-emerald-300 font-medium">Open Now</p>
                      <p className="text-cream-200/50 text-sm">Closes 2:30 AM</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="flex flex-wrap gap-3">
                  <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Get Directions</a>
                  <a href={PHONE_LINK} className="btn-outline">Call</a>
                  <a href={WHATSAPP_LINKS.general} target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp</a>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.15}>
              <div className="rounded-3xl overflow-hidden border border-white/5 h-[350px] lg:h-[450px]">
                <iframe
                  src="https://www.google.com/maps?q=Mauripur+Road+Hingorabad+Lyari+Karachi&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg) brightness(0.85) contrast(0.9)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dua Restaurant Maripur Location"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
