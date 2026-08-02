import { ScrollReveal } from './ui/ScrollReveal'

const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Dua+Restaurant+Maripur+Mauripur+Road+Karachi'
const mapEmbedUrl = 'https://www.google.com/maps?q=Mauripur+Road+Hingorabad+Lyari+Karachi+Pakistan&output=embed'

interface LocationProps {
  onNavigate: (id: string) => void
}

export function Location({ onNavigate }: LocationProps) {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="section-padding">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <ScrollReveal>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Find Us</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-cream-50">
                Visit Dua Restaurant
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
            {/* Map */}
            <ScrollReveal className="lg:col-span-3">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 h-full min-h-[360px] lg:min-h-[480px] group">
                <iframe
                  src={mapEmbedUrl}
                  title="Dua Restaurant Maripur location map"
                  className="w-full h-full min-h-[360px] lg:min-h-[480px] grayscale-[30%] contrast-[1.1] group-hover:grayscale-0 transition-all duration-700"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute top-4 left-4 z-10 glass-card rounded-full px-4 py-2 pointer-events-none">
                  <span className="text-xs text-cream-100 font-medium">📍 Mauripur Road, Karachi</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Info */}
            <ScrollReveal delay={0.15} className="lg:col-span-2">
              <div className="flex flex-col gap-5 h-full">
                {/* Address */}
                <div className="rounded-2xl bg-charcoal-800/40 border border-white/5 p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><circle cx="12" cy="11" r="2.5" strokeWidth="1.5" /></svg>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-cream-50">Address</h3>
                      <p className="text-sm text-cream-200/60 mt-1.5 leading-relaxed">
                        Mauripur Rd,<br />
                        Hingorabad Lyari,<br />
                        Karachi, Pakistan
                      </p>
                    </div>
                  </div>
                  <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-400 hover:text-gold-300 transition-colors flex items-center gap-1.5 mt-3">
                    Get Directions
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </a>
                </div>

                {/* Opening hours */}
                <div className="rounded-2xl bg-charcoal-800/40 border border-white/5 p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-cream-50">Opening Hours</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                        </span>
                        <span className="text-sm text-cream-100 font-medium">Open Now</span>
                        <span className="text-sm text-cream-200/50">· Closes 2:30 AM</span>
                      </div>
                      <p className="text-xs text-cream-200/40 mt-2 italic">Full weekly hours to be updated</p>
                    </div>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <a
                    href="https://wa.me/920000000000?text=Assalam%20o%20Alaikum%2C%20I%27d%20like%20to%20inquire%20about%20Dua%20Restaurant"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-xs px-4 py-3"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    WhatsApp
                  </a>
                  <button onClick={() => onNavigate('contact')} className="btn-outline text-xs px-4 py-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    Call
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
