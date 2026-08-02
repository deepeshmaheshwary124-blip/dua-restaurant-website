import { motion } from 'framer-motion'
import { ScrollReveal } from './ui/ScrollReveal'
import { SmartImage } from './ui/SmartImage'

const dishes = [
  {
    name: 'Dumba Karahi',
    label: 'Popular',
    description: 'Whole lamb prepared in a traditional karahi with aromatic spices — a signature dish of Dua Restaurant. Slow-cooked for depth of flavor and served sizzling.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Mutton Rosh',
    label: 'Recommended',
    description: 'A deeply flavorful, slow-cooked mutton preparation that captures the essence of traditional Pakistani home cooking.',
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=900&q=80',
  },
]

export function PopularDishes() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="section-padding relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Guest Favorites</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50">
                Most Loved Dishes
              </h2>
            </ScrollReveal>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {dishes.map((dish, i) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-3xl overflow-hidden bg-charcoal-800/40 border border-white/5 hover:border-gold-500/20 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-72 sm:h-80 overflow-hidden">
                  <SmartImage src={dish.image} alt={dish.name} className="w-full h-full transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/40 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gold-500 text-charcoal-950 text-[10px] font-bold tracking-wide uppercase shadow-lg">
                    ⭐ {dish.label}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <h3 className="heading-display text-2xl lg:text-3xl text-cream-50 mb-3 group-hover:text-gold-400 transition-colors duration-300">
                    {dish.name}
                  </h3>
                  <p className="text-cream-200/60 leading-relaxed">{dish.description}</p>
                  <p className="text-xs text-cream-200/40 italic mt-4">Price available on request</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tea recommendation */}
          <ScrollReveal delay={0.2}>
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/5 border border-white/10">
                <span className="text-lg">🍵</span>
                <span className="text-sm text-cream-200/60">
                  Many guests recommend pairing your meal with a cup of <span className="text-gold-400 font-medium">Doodh Pati Chai</span>
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
