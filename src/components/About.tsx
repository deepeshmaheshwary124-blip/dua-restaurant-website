import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ScrollReveal } from './ui/ScrollReveal'
import { SmartImage } from './ui/SmartImage'

const aboutImg = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
const aboutImg2 = 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=600&q=80'

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const imgY2 = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Subtle decorative element */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />

      <div className="section-padding">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <div ref={ref} className="relative h-[420px] sm:h-[520px] order-2 lg:order-1">
            <motion.div
              style={{ y: imgY }}
              className="absolute top-0 left-0 w-[70%] h-[60%] rounded-2xl overflow-hidden shadow-2xl"
            >
              <SmartImage src={aboutImg} alt="Interior of Dua Restaurant Maripur" className="w-full h-full" />
            </motion.div>
            <motion.div
              style={{ y: imgY2 }}
              className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-2xl overflow-hidden shadow-2xl border-4 border-charcoal-950"
            >
              <SmartImage src={aboutImg2} alt="Restaurant exterior at Dua Restaurant Maripur" className="w-full h-full" />
            </motion.div>
            {/* Decorative accent */}
            <div className="absolute top-[55%] left-[5%] w-24 h-24 border border-gold-500/20 rounded-full pointer-events-none" />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <ScrollReveal>
              <p className="font-urdu text-gold-400/80 text-xl mb-3">دعا ریسٹورینٹ</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">About Us</p>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50 leading-tight mb-6">
                A Taste of Karachi,<br />
                <span className="text-gold-400">Made for Everyone</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-cream-200/70 text-base leading-relaxed mb-4">
                At Dua Restaurant Maripur, every dish is prepared with the richness and warmth that defines authentic Pakistani cooking. From sizzling karahi to freshly baked naan, each plate carries the flavors that bring people together.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <p className="text-cream-200/70 text-base leading-relaxed mb-8">
                Whether you're gathering with family, sharing a meal with friends, or stopping by late at night, our doors are open and the kitchen is always working. This is more than a restaurant — it's a place where food and community meet.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-soft" />
                  <span className="text-sm text-cream-200/80">Open Late — Until 2:30 AM</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-gold-400" />
                  <span className="text-sm text-cream-200/80">Authentic Pakistani Cuisine</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
