import { motion } from 'framer-motion'
import { ScrollReveal } from './ui/ScrollReveal'

const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Dua+Restaurant+Maripur+Mauripur+Road+Karachi'

// Rating distribution visualization (proportional representation of 4.2 average)
const ratingBars = [
  { stars: 5, percentage: 62 },
  { stars: 4, percentage: 20 },
  { stars: 3, percentage: 10 },
  { stars: 2, percentage: 4 },
  { stars: 1, percentage: 4 },
]

export function Reviews() {
  return (
    <section id="reviews" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Reviews</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50">
                What Guests Are Saying
              </h2>
            </ScrollReveal>
          </div>

          {/* Rating summary card */}
          <ScrollReveal delay={0.15}>
            <div className="grid md:grid-cols-2 gap-6 lg:gap-12 items-center bg-charcoal-800/40 border border-white/5 rounded-3xl p-8 lg:p-12">
              {/* Left: Big rating */}
              <div className="text-center md:text-left">
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <p className="font-display text-6xl lg:text-7xl font-bold text-cream-50">4.2</p>
                  <div>
                    <div className="flex gap-0.5 mb-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span key={s} className={`text-2xl ${s <= 4 ? 'text-gold-400' : 'text-gold-400/30'}`}>★</span>
                      ))}
                    </div>
                    <p className="text-sm text-cream-200/60">Based on 3,955 Google Reviews</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-6 justify-center md:justify-start">
                  <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                  <span className="text-sm text-cream-200/60">Rated on Google</span>
                </div>
              </div>

              {/* Right: Rating bars */}
              <div className="space-y-2.5">
                {ratingBars.map((bar, i) => (
                  <motion.div
                    key={bar.stars}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <span className="text-xs text-cream-200/50 w-8 flex-shrink-0">{bar.stars} ★</span>
                    <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-gradient-to-r from-gold-400 to-gold-600 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* CTA to Google */}
          <ScrollReveal delay={0.2}>
            <div className="text-center mt-8">
              <p className="text-cream-200/50 text-sm mb-4 max-w-lg mx-auto">
                Read what our guests are saying on Google and share your own experience.
              </p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                See Reviews on Google
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
