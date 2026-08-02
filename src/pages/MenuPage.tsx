import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SmartImage } from '../components/ui/SmartImage'
import { menuItems, menuCategories } from '../data/menuData'
import { WHATSAPP_LINKS } from '../data/restaurantInfo'

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filteredItems = useMemo(() => {
    let items = menuItems
    if (activeCategory !== 'all') {
      if (activeCategory === 'popular') {
        items = items.filter(i => i.popular)
      } else {
        items = items.filter(i => i.category === activeCategory)
      }
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(i => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q))
    }
    return items
  }, [activeCategory, search])

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/50 to-transparent" />
        <div className="section-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Full Menu</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-cream-50 mb-4">
                Our Menu
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-cream-200/60 max-w-xl mx-auto">
                Explore our complete selection of authentic Pakistani dishes — from sizzling karahi to freshly baked breads and traditional desserts.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="font-urdu text-gold-400/70 text-xl mt-4">دعا ریسٹورینٹ مینو</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Search + Filters */}
      <section className="sticky top-16 z-30 py-4 bg-charcoal-950/80 backdrop-blur-xl border-y border-white/5">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            {/* Search */}
            <div className="relative mb-4">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes..."
                className="w-full px-5 py-3 pl-12 rounded-full bg-white/5 border border-white/10 text-cream-100 placeholder:text-cream-200/30 focus:border-gold-500/40 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-all"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-200/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>

            {/* Category tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-1 px-1">
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-gold-500 text-charcoal-950'
                      : 'bg-white/5 text-cream-200/60 hover:bg-white/10 hover:text-cream-100'
                  }`}
                >
                  <span className="mr-1">{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Menu grid */}
      <section className="py-12 lg:py-16">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="popLayout">
              <motion.div
                layout
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
              >
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35 }}
                    className={`group relative rounded-2xl overflow-hidden bg-charcoal-800/40 border border-white/5 hover:border-gold-500/20 transition-all duration-500 ${
                      item.featured ? 'sm:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <SmartImage src={item.image} alt={item.name} className="w-full h-full" />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />
                      {item.popular && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-gold-500 text-charcoal-950 text-[10px] font-bold tracking-wide uppercase">
                          ⭐ Popular
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg text-cream-50 mb-1.5 group-hover:text-gold-400 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm text-cream-200/50 leading-relaxed mb-3">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-cream-200/40 italic">
                          {item.priceOnRequest ? 'Price on request' : ''}
                        </span>
                        <a
                          href={WHATSAPP_LINKS.order}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-gold-400 hover:text-gold-300 font-medium"
                        >
                          Order →
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredItems.length === 0 && (
              <div className="text-center py-20">
                <p className="text-cream-200/40 text-lg">No dishes found matching "{search}"</p>
                <button onClick={() => { setSearch(''); setActiveCategory('all') }} className="mt-4 text-gold-400 text-sm">
                  Clear filters →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-charcoal-900/30">
        <div className="section-padding text-center">
          <ScrollReveal>
            <h2 className="heading-display text-2xl sm:text-3xl text-cream-50 mb-4">
              Ready to Order?
            </h2>
            <p className="text-cream-200/60 mb-6 max-w-md mx-auto">
              Contact us on WhatsApp to place your order or inquire about any dish.
            </p>
            <a href={WHATSAPP_LINKS.order} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Order on WhatsApp →
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
