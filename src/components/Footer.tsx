import { ScrollReveal } from './ui/ScrollReveal'
import { RESTAURANT, WHATSAPP_LINKS, PHONE_LINK } from '../data/restaurantInfo'

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
]

import type { PageId } from '../App'

interface FooterProps {
  onNavigate: (id: PageId) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative pt-20 pb-8 bg-charcoal-950 border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-gold-400 to-transparent" />

      <div className="section-padding relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Top */}
          <div className="grid md:grid-cols-3 gap-10 lg:gap-16 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/20">
                  <span className="font-display font-bold text-charcoal-950 text-xl">D</span>
                </div>
                <div>
                  <p className="font-display font-bold text-cream-50 text-lg leading-tight">Dua Restaurant</p>
                  <p className="text-[10px] text-gold-400 tracking-[0.2em] uppercase">Maripur · Karachi</p>
                </div>
              </div>
              <p className="font-urdu text-gold-400/70 text-lg mb-4">دعا ریسٹورینٹ</p>
              <p className="text-sm text-cream-200/50 leading-relaxed max-w-xs">
                Authentic Pakistani cuisine on Mauripur Road, Hingorabad Lyari, Karachi. Open until 2:30 AM.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs text-cream-200/40 tracking-[0.2em] uppercase mb-5">Navigation</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-cream-200/60 hover:text-gold-400 transition-colors text-left"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs text-cream-200/40 tracking-[0.2em] uppercase mb-5">Contact</h4>
              <div className="space-y-3">
                <p className="text-sm text-cream-200/60 leading-relaxed">
                  Mauripur Rd, Hingorabad Lyari,<br />Karachi, Pakistan
                </p>
                <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-400 hover:text-gold-300 transition-colors block">
                  Get Directions →
                </a>
                <a href={WHATSAPP_LINKS.general} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-400 hover:text-gold-300 transition-colors block">
                  WhatsApp →
                </a>
                <a href={PHONE_LINK} className="text-sm text-gold-400 hover:text-gold-300 transition-colors block">
                  Call: {RESTAURANT.phoneLocal} →
                </a>
              </div>
              <div className="flex items-center gap-2 mt-5 px-3 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-xs text-emerald-300/80">Open until 2:30 AM</span>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <ScrollReveal>
            <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-cream-200/30 text-center sm:text-left">
                © {new Date().getFullYear()} Dua Restaurant Maripur. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <span className="text-xs text-cream-200/30">Rated 4.2 ★ on Google</span>
                <span className="w-px h-3 bg-white/10" />
                <span className="text-xs text-cream-200/30">Karachi, Pakistan</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  )
}
