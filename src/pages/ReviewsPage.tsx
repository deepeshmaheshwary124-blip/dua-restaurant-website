import { motion } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { RESTAURANT } from '../data/restaurantInfo'

const ratingBreakdown = [
  { stars: 5, percentage: 65 },
  { stars: 4, percentage: 18 },
  { stars: 3, percentage: 8 },
  { stars: 2, percentage: 4 },
  { stars: 1, percentage: 5 },
]

export function ReviewsPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="section-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Reviews</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-cream-50 mb-4">
                What Our Guests Say
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-cream-200/60 max-w-xl mx-auto">
                Verified ratings and reviews from our Google listing.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="py-12 lg:py-16">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Big rating */}
              <ScrollReveal>
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                    <span className="text-6xl md:text-7xl font-display font-bold text-gold-400">4.2</span>
                    <div>
                      <div className="text-gold-400 text-xl">★★★★★</div>
                      <p className="text-cream-200/50 text-sm mt-1">out of 5</p>
                    </div>
                  </div>
                  <p className="text-cream-200/60 text-lg">Based on 3,955 Google Reviews</p>
                </div>
              </ScrollReveal>

              {/* Breakdown bars */}
              <ScrollReveal delay={0.1}>
                <div className="space-y-2.5">
                  {ratingBreakdown.map((item, i) => (
                    <motion.div
                      key={item.stars}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-3"
                    >
                      <span className="text-sm text-cream-200/60 w-6">{item.stars}★</span>
                      <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.08 + 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full bg-gradient-to-r from-gold-400 to-gold-600 rounded-full"
                        />
                      </div>
                      <span className="text-sm text-cream-200/40 w-10 text-right">{item.percentage}%</span>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA to Google */}
      <section className="py-16 bg-charcoal-900/30">
        <div className="section-padding">
          <div className="max-w-2xl mx-auto text-center">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                <span className="text-sm text-cream-200/60">Google Reviews</span>
              </div>
              <h2 className="heading-display text-2xl sm:text-3xl text-cream-50 mb-4">
                See What Our Guests Are Saying
              </h2>
              <p className="text-cream-200/60 mb-8">
                Read all 3,955 reviews on our Google listing.
              </p>
              <a
                href={RESTAURANT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                View on Google Maps →
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why guests love us */}
      <section className="py-24">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <h2 className="heading-display text-3xl sm:text-4xl text-cream-50 mb-12 text-center">
                Why Guests Choose Us
              </h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '🍽', title: 'Authentic Taste', desc: 'Traditional Pakistani flavors that keep guests coming back.' },
                { icon: '🌙', title: 'Late Night', desc: 'Open until 2:30 AM — one of the few spots open late in the area.' },
                { icon: '🥘', title: 'Signature Dishes', desc: 'Dumba Karahi and Mutton Rosh are guest favorites.' },
                { icon: '👨‍👩‍👧‍👦', title: 'Family Friendly', desc: 'A welcoming atmosphere for gatherings of all sizes.' },
                { icon: '📍', title: 'Convenient', desc: 'Easy to find on Mauripur Road, Hingorabad Lyari.' },
                { icon: '💸', title: 'Affordable', desc: 'Price range of Rs 1–5,000 for all budgets.' },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div className="p-6 rounded-2xl bg-charcoal-800/30 border border-white/5 hover:border-gold-500/20 transition-all duration-500">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h3 className="text-cream-50 font-display text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-cream-200/50 leading-relaxed">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
