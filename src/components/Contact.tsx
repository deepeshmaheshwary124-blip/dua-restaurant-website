import { useState } from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from './ui/ScrollReveal'
import { RESTAURANT, WHATSAPP_LINKS, PHONE_LINK, whatsappLinkWithMessage } from '../data/restaurantInfo'

export function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', guests: '2', message: '' })
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const buildWhatsAppLink = () => {
    const msg = `Assalam o Alaikum Dua Restaurant!\n\nName: ${form.name || '—'}\nPhone: ${form.phone || '—'}\nGuests: ${form.guests}\nMessage: ${form.message || '—'}`
    return whatsappLinkWithMessage(msg)
  }

  const handleSubmit = () => {
    window.open(buildWhatsAppLink(), '_blank')
  }

  const errors = {
    name: form.name.trim() === '' ? 'Name is required' : '',
    phone: form.phone.trim() === '' ? 'Phone is required' : '',
  }
  const isValid = !errors.name && !errors.phone

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-charcoal-900/30 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Contact</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50">
                Get in Touch
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-cream-200/60 max-w-lg mx-auto mt-4">
                Have a question, want to place an order, or planning a gathering? Reach out — we'll get back to you quickly.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-10">
            {/* Form */}
            <ScrollReveal>
              <div className="rounded-3xl bg-charcoal-800/40 border border-white/5 p-6 lg:p-8">
                <h3 className="font-display text-xl font-semibold text-cream-50 mb-6">Send a Message</h3>

                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs text-cream-200/50 mb-2 tracking-wide">Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      onBlur={() => setTouched({ ...touched, name: true })}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-cream-100 text-sm placeholder:text-cream-200/30 focus:outline-none transition-all ${
                        touched.name && errors.name
                          ? 'border-red-400/50 focus:border-red-400'
                          : 'border-white/10 focus:border-gold-500/50'
                      }`}
                      placeholder="Your name"
                    />
                    {touched.name && errors.name && <p className="text-xs text-red-400/70 mt-1.5">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs text-cream-200/50 mb-2 tracking-wide">Phone *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      onBlur={() => setTouched({ ...touched, phone: true })}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-cream-100 text-sm placeholder:text-cream-200/30 focus:outline-none transition-all ${
                        touched.phone && errors.phone
                          ? 'border-red-400/50 focus:border-red-400'
                          : 'border-white/10 focus:border-gold-500/50'
                      }`}
                      placeholder="03XX XXXXXXX"
                    />
                    {touched.phone && errors.phone && <p className="text-xs text-red-400/70 mt-1.5">{errors.phone}</p>}
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="block text-xs text-cream-200/50 mb-2 tracking-wide">Number of Guests</label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-cream-100 text-sm focus:outline-none focus:border-gold-500/50 transition-all"
                    >
                      {['1', '2', '3', '4', '5', '6', '7', '8', '8+'].map((n) => (
                        <option key={n} value={n} className="bg-charcoal-800">{n} {n === '1' ? 'guest' : 'guests'}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs text-cream-200/50 mb-2 tracking-wide">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-cream-100 text-sm placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500/50 transition-all resize-none"
                      placeholder="Tell us what you'd like to order or any questions..."
                    />
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    disabled={!isValid}
                    className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 ${
                      isValid
                        ? 'bg-gold-500 text-charcoal-950 hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/20 active:scale-95'
                        : 'bg-white/5 text-cream-200/30 cursor-not-allowed'
                    }`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    Send via WhatsApp
                  </button>
                  <p className="text-center text-xs text-cream-200/30">
                    Your details will open in WhatsApp — no data is stored.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Quick contact actions */}
            <ScrollReveal delay={0.15}>
              <div className="flex flex-col gap-4 h-full">
                {/* WhatsApp */}
                <motion.a
                  href={WHATSAPP_LINKS.inquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group rounded-2xl bg-charcoal-800/40 border border-white/5 p-6 hover:border-emerald-500/20 transition-all duration-500 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/15 transition-colors">
                    <svg className="w-6 h-6 text-emerald-400" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-cream-50">Contact on WhatsApp</p>
                    <p className="text-sm text-cream-200/50">Chat with us directly</p>
                  </div>
                </motion.a>

                {/* Call */}
                <motion.a
                  href={PHONE_LINK}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group rounded-2xl bg-charcoal-800/40 border border-white/5 p-6 hover:border-gold-500/20 transition-all duration-500 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/15 transition-colors">
                    <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-cream-50">Call Restaurant</p>
                    <p className="text-sm text-cream-200/50">{RESTAURANT.phoneLocal}</p>
                  </div>
                </motion.a>

                {/* Directions */}
                <motion.a
                  href={RESTAURANT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group rounded-2xl bg-charcoal-800/40 border border-white/5 p-6 hover:border-gold-500/20 transition-all duration-500 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/15 transition-colors">
                    <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><circle cx="12" cy="11" r="2.5" strokeWidth="1.5" /></svg>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-cream-50">Get Directions</p>
                    <p className="text-sm text-cream-200/50">Mauripur Rd, Karachi</p>
                  </div>
                </motion.a>

                {/* Hours summary */}
                <div className="rounded-2xl bg-charcoal-800/40 border border-white/5 p-6 mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse-soft" />
                    <p className="text-sm text-cream-100">
                      <span className="font-medium">Open Now</span>
                      <span className="text-cream-200/50"> · Closes 2:30 AM</span>
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
