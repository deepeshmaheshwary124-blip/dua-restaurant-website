import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SmartImage } from '../components/ui/SmartImage'
import { IMAGES } from '../data/images'
import { WHATSAPP_LINKS, RESTAURANT } from '../data/restaurantInfo'
import type { PageId } from '../App'

interface AboutPageProps {
  onNavigate: (page: PageId) => void
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <SmartImage src={IMAGES.about1} alt="Dua Restaurant Maripur interior" className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/85 to-charcoal-950/40" />
        </div>
        <div className="section-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <p className="font-urdu text-gold-400/90 text-3xl mb-4">دعا ریسٹورینٹ</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-cream-50 mb-4">
                About Dua Restaurant
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-cream-200/70 max-w-2xl mx-auto text-lg">
                Authentic Pakistani cuisine, made to bring people together on Mauripur Road, Karachi.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3 text-center">Our Story</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="heading-display text-3xl sm:text-4xl text-cream-50 mb-8 text-center">
                Food Made With Intention
              </h2>
            </ScrollReveal>
            <div className="space-y-6 text-cream-200/60 leading-relaxed text-lg">
              <ScrollReveal delay={0.15}>
                <p>
                  The name "Dua" carries a beautiful meaning — it is a prayer, a wish, a heartfelt call. At Dua Restaurant Maripur, we carry that spirit into everything we prepare. Every karahi that simmers, every kebab that grills, every naan that bakes in our tandoor is made with care and intention.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p>
                  Located on Mauripur Road in Hingorabad Lyari, Karachi, we serve the community with authentic Pakistani flavors — from our signature Dumba Karahi to comforting bowls of Doodh Pati Chai. Whether you're gathering with family, sharing a meal with friends, or stopping by late at night, our doors are open.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p>
                  We believe that food is more than nourishment — it's a way to connect, to celebrate, and to bring people together. That's the heart of Dua Restaurant.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Images */}
      <section className="pb-24">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="rounded-3xl overflow-hidden h-[350px]">
                <SmartImage src={IMAGES.about1} alt="Restaurant interior at Dua Restaurant Maripur" className="w-full h-full" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="rounded-3xl overflow-hidden h-[350px]">
                <SmartImage src={IMAGES.about2} alt="Freshly prepared dishes at Dua Restaurant" className="w-full h-full" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-charcoal-900/30">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <h2 className="heading-display text-3xl sm:text-4xl text-cream-50 mb-12 text-center">
                What We Stand For
              </h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '🍽', title: 'Authenticity', desc: 'Traditional recipes, real ingredients, and flavors that taste like home.' },
                { icon: '🤝', title: 'Community', desc: 'A welcoming space for families, friends, and late-night diners alike.' },
                { icon: '🔥', title: 'Freshness', desc: 'Cooked to order — from sizzling karahi to tandoor-fresh naan.' },
                { icon: '⭐', title: 'Quality', desc: 'Trusted by thousands — 4.2 stars from 3,955 Google reviews.' },
              ].map((value, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="p-6 rounded-2xl bg-charcoal-800/30 border border-white/5 hover:border-gold-500/20 transition-all duration-500">
                    <div className="text-3xl mb-3">{value.icon}</div>
                    <h3 className="text-cream-50 font-display text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-cream-200/50 leading-relaxed">{value.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="py-20">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '4.2★', label: 'Google Rating' },
              { value: '3,955', label: 'Reviews' },
              { value: '2:30 AM', label: 'Open Until' },
              { value: '18+', label: 'Menu Items' },
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div>
                  <p className="text-3xl md:text-4xl text-gold-400 font-display font-bold">{stat.value}</p>
                  <p className="text-sm text-cream-200/40 mt-2">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal-900/30">
        <div className="section-padding text-center">
          <ScrollReveal>
            <h2 className="heading-display text-2xl sm:text-3xl text-cream-50 mb-4">
              Come Dine With Us
            </h2>
            <p className="text-cream-200/60 mb-8 max-w-md mx-auto">
              Experience authentic Pakistani flavors on Mauripur Road, Karachi.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button onClick={() => onNavigate('menu')} className="btn-primary">View Menu →</button>
              <a href={WHATSAPP_LINKS.general} target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp Us</a>
              <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">Get Directions</a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
