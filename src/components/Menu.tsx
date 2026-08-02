import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { menuCategories, menuItems } from '../data/menuData'
import { SmartImage } from './ui/SmartImage'
import { ScrollReveal } from './ui/ScrollReveal'

interface MenuProps {
  onNavigate: (id: string) => void
}

export function Menu({ onNavigate }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filteredItems = useMemo(() => {
    let items = menuItems
    if (activeCategory !== 'all') {
      if (activeCategory === 'popular') {
        items = items.filter(item => item.popular)
      } else {
        items = items.filter(item => item.category === activeCategory)
      }
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(item =>
        item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
      )
    }
    return items
  }, [activeCategory, search])

  return (
    <section id="menu" className="relative py-24 lg:py-32 bg-charcoal-900/50">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-charcoal-900/30 to-charcoal-950 pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Our Menu</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50 mb-4">
                Explore Our Dishes
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-cream-200/60 max-w-xl mx-auto">
                From traditional karahi to freshly grilled BBQ — discover the flavors of Dua Restaurant.
              </p>
            </ScrollReveal>
          </div>

          {/* Search + Category tabs */}
          <div className="flex flex-col gap-6 mb-10">
            {/* Search */}
            <ScrollReveal>
              <div className="relative max-w-md mx-auto w-full">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-200/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <input
                  type="text"
                  placeholder="Search dishes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-full bg-white/5 border border-white/10 text-cream-100 text-sm placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500/50 focus:bg-white/10 transition-all"
                />
              </div>
            </ScrollReveal>

            {/* Category tabs */}
            <ScrollReveal delay={0.1}>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 justify-start lg:justify-center">
                {menuCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex-shrink-0 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeCategory === cat.id
                        ? 'bg-gold-500 text-charcoal-950 shadow-lg shadow-gold-500/20'
                        : 'bg-white/5 text-cream-200/70 hover:bg-white/10 hover:text-cream-100'
                    }`}
                  >
                    <span className="mr-1.5">{cat.icon}</span>
                    {cat.label}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Menu grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative rounded-2xl overflow-hidden bg-charcoal-800/40 border border-white/5 hover:border-gold-500/20 transition-all duration-500 hover:shadow-2xl hover:shadow-black/30 ${
                    item.featured ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    <SmartImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />
                    {item.popular && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-gold-500 text-charcoal-950 text-[10px] font-bold tracking-wide uppercase">
                        ⭐ Popular
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-cream-50 mb-1.5 group-hover:text-gold-400 transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-sm text-cream-200/50 leading-relaxed mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      {item.priceOnRequest ? (
                        <span className="text-xs text-cream-200/40 italic">Price on request</span>
                      ) : (
                        <span className="text-sm font-semibold text-gold-400">—</span>
                      )}
                      <button
                        onClick={() => window.open(`https://wa.me/920000000000?text=I'd like to order ${item.name}`, '_blank')}
                        className="text-xs text-cream-200/60 hover:text-gold-400 transition-colors flex items-center gap-1 group/btn"
                      >
                        Order
                        <svg className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-cream-200/40 text-lg">No dishes found. Try a different search.</p>
            </div>
          )}

          {/* CTA */}
          <ScrollReveal delay={0.2}>
            <div className="text-center mt-12">
              <button onClick={() => onNavigate('contact')} className="btn-primary">
                View Full Menu & Order
              </button>
              <p className="text-xs text-cream-200/40 mt-4">
                Prices available on request · Contact us for the complete menu
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
