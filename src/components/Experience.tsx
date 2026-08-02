import { motion } from 'framer-motion'
import { ScrollReveal, StaggerGroup, StaggerItem } from './ui/ScrollReveal'

const experiences = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
    ),
    title: 'Authentic Food',
    description: 'Every dish is prepared with traditional recipes and fresh ingredients, the way Pakistani food was meant to taste.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
    ),
    title: 'Welcoming Atmosphere',
    description: 'A comfortable, family-friendly space where you can relax, gather, and enjoy a good meal together.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    ),
    title: 'Open Late',
    description: 'Craving a good meal at midnight? We\'re open until 2:30 AM — perfect for late-night gatherings and food runs.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><circle cx="12" cy="11" r="2.5" strokeWidth="1.5" /></svg>
    ),
    title: 'Convenient Location',
    description: 'Located on Mauripur Road in Hingorabad Lyari, Karachi — easy to reach and easy to find.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
    ),
    title: 'Variety of Dishes',
    description: 'From karahi and BBQ to biryani, fresh breads, and traditional desserts — there\'s something for everyone.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
    ),
    title: 'Highly Rated',
    description: 'Rated 4.2 stars by 3,955 guests on Google — a testament to the food and experience we deliver.',
  },
]

export function Experience() {
  return (
    <section className="relative py-24 lg:py-32 bg-charcoal-900/30 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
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

          {/* Cards */}
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {experiences.map((exp) => (
              <StaggerItem key={exp.title}>
                <div className="group h-full rounded-2xl bg-charcoal-800/40 border border-white/5 p-6 lg:p-7 hover:border-gold-500/20 hover:bg-charcoal-800/60 transition-all duration-500">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-400 mb-5 group-hover:bg-gold-500/15 transition-colors duration-300">
                    {exp.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-cream-50 mb-2.5 group-hover:text-gold-400 transition-colors duration-300">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-cream-200/50 leading-relaxed">{exp.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  )
}
