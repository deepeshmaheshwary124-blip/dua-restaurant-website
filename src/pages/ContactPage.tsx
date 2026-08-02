import { useState } from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { RESTAURANT, WHATSAPP_LINKS, PHONE_LINK } from '../data/restaurantInfo'

export function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', guests: '2', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Hello Dua Restaurant, I'd like to make an inquiry.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0ADate: ${form.date}%0AGuests: ${form.guests}%0AMessage: ${form.message}`
    window.open(`${WHATSAPP_LINKS.general}${text}`, '_blank')
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="section-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Contact</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-cream-50 mb-4">
                Get in Touch
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-cream-200/60 max-w-xl mx-auto">
                Reach out to us via WhatsApp, phone, or visit us on Mauripur Road, Karachi.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section className="py-8">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-4">
            <ScrollReveal>
              <a href={WHATSAPP_LINKS.general} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-charcoal-800/40 border border-white/5 hover:border-gold-500/20 transition-all duration-500 group">
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-emerald-400" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <p className="text-cream-100 font-medium">WhatsApp</p>
                <p className="text-xs text-cream-200/40">{RESTAURANT.phoneLocal}</p>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <a href={PHONE_LINK} className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-charcoal-800/40 border border-white/5 hover:border-gold-500/20 transition-all duration-500 group">
                <div className="w-12 h-12 rounded-full bg-gold-500/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <p className="text-cream-100 font-medium">Call Us</p>
                <p className="text-xs text-cream-200/40">{RESTAURANT.phoneLocal}</p>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-charcoal-800/40 border border-white/5 hover:border-gold-500/20 transition-all duration-500 group">
                <div className="w-12 h-12 rounded-full bg-gold-500/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><circle cx="12" cy="11" r="2.5" strokeWidth="2" /></svg>
                </div>
                <p className="text-cream-100 font-medium">Directions</p>
                <p className="text-xs text-cream-200/40">Mauripur Road, Karachi</p>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <ScrollReveal>
              <div>
                <h2 className="heading-display text-2xl sm:text-3xl text-cream-50 mb-2">Send Us a Message</h2>
                <p className="text-cream-200/50 text-sm mb-6">Fill in the form below and we'll receive your inquiry via WhatsApp.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-cream-200/50 mb-1.5 block">Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-cream-100 placeholder:text-cream-200/30 focus:border-gold-500/40 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-cream-200/50 mb-1.5 block">Phone</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-cream-100 placeholder:text-cream-200/30 focus:border-gold-500/40 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-all"
                        placeholder="03XX XXXXXXX"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-cream-200/50 mb-1.5 block">Date</label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-cream-100 focus:border-gold-500/40 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-cream-200/50 mb-1.5 block">Guests</label>
                      <select
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-cream-100 focus:border-gold-500/40 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-all"
                      >
                        {['1', '2', '3', '4', '5', '6', '7', '8', '8+'].map(n => <option key={n} value={n} className="bg-charcoal-900">{n}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-cream-200/50 mb-1.5 block">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-cream-100 placeholder:text-cream-200/30 focus:border-gold-500/40 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-all resize-none"
                      placeholder="Your message or inquiry..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Send via WhatsApp →
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Map + Hours */}
            <ScrollReveal delay={0.1}>
              <div className="space-y-6">
                {/* Map */}
                <div className="rounded-2xl overflow-hidden border border-white/5 h-[300px]">
                  <iframe
                    src="https://www.google.com/maps?q=Mauripur+Road+Hingorabad+Lyari+Karachi&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg) brightness(0.85) contrast(0.9)' }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Dua Restaurant Maripur Location"
                  />
                </div>

                {/* Address */}
                <div className="p-5 rounded-2xl bg-charcoal-800/40 border border-white/5">
                  <h3 className="text-cream-50 font-display text-lg mb-3">Our Location</h3>
                  <p className="text-cream-200/60 text-sm leading-relaxed mb-4">
                    Mauripur Rd,<br />
                    Hingorabad Lyari,<br />
                    Karachi, Pakistan
                  </p>
                  <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-gold-400 text-sm hover:text-gold-300">
                    Get Directions →
                  </a>
                </div>

                {/* Hours */}
                <div className="p-5 rounded-2xl bg-charcoal-800/40 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-cream-50 font-display text-lg">Opening Hours</h3>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      <span className="text-xs text-emerald-300/80">Open Now</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-cream-200/60 text-sm">Today</span>
                      <span className="text-cream-100 text-sm font-medium">Open · Closes 2:30 AM</span>
                    </div>
                    <p className="text-xs text-cream-200/30 mt-3">
                      Full weekly hours will be displayed once verified.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
