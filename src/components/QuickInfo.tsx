import { motion } from 'framer-motion'

const items = [
  { icon: '★', value: '4.2', label: 'Google Rating' },
  { icon: '👥', value: '3,955', label: 'Reviews' },
  { icon: 'Rs', value: '1–5,000', label: 'Price Range' },
  { icon: '🕐', value: 'Open', label: 'Closes 2:30 AM' },
  { icon: '📍', value: 'Karachi', label: 'Mauripur Road' },
]

export function QuickInfo() {
  return (
    <section className="relative z-30 -mt-8">
      <div className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card rounded-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-y sm:divide-y-0 divide-white/5 overflow-hidden">
            {items.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="px-4 py-5 sm:py-6 text-center flex flex-col items-center justify-center"
              >
                <span className="text-gold-400 text-lg mb-1.5">{item.icon}</span>
                <p className="font-display text-xl sm:text-2xl font-bold text-cream-50">{item.value}</p>
                <p className="text-[11px] sm:text-xs text-cream-200/50 mt-0.5 tracking-wide">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
