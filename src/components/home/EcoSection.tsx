import Link from 'next/link'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { ArrowRight } from 'lucide-react'

const featured = [
  {
    name: 'La Jolla Cove',
    type: 'Marine Reserve',
    detail: 'No-take zone. Sea lions and leopard sharks year-round.',
    bar: 'bg-ocean-light',
  },
  {
    name: 'Torrey Pines',
    type: 'State Reserve',
    detail: 'Ancient cliffs. One of the last wild beaches in SoCal.',
    bar: 'bg-sage',
  },
  {
    name: 'Coronado Beach',
    type: 'Signature Shore',
    detail: 'Consistently ranked among America\'s finest stretches of sand.',
    bar: 'bg-sand',
  },
  {
    name: 'Point Loma Tidepools',
    type: 'Protected Zone',
    detail: 'A living museum of Pacific marine life at low tide.',
    bar: 'bg-[#1A7A72]',
  },
]

export default function EcoSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Photo background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?w=1920&q=85&auto=format&fit=crop')",
        }}
      />
      {/* Cinematic dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#040E1A]/95 via-[#071B2C]/82 to-[#071B2C]/55" />

      <div className="relative z-10 py-24 md:py-36 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left: editorial headline */}
            <div>
              <AnimatedSection>
                <p className="text-[10px] text-sand/45 tracking-ultra uppercase mb-6">
                  Beach Guide
                </p>
              </AnimatedSection>
              <AnimatedSection delay={1}>
                <h2
                  className="font-serif font-medium text-white leading-[0.95] tracking-tight mb-8"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
                >
                  30+ Beaches.
                  <br />
                  <em className="italic text-sand">Zero</em>
                  <br />
                  Compromise.
                </h2>
              </AnimatedSection>
              <AnimatedSection delay={2}>
                <p className="text-white/50 text-[15px] leading-relaxed mb-10 max-w-sm">
                  From no-take marine reserves to world-class surf breaks &mdash; every San
                  Diego beach has a character worth knowing before you arrive.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={3}>
                <Link
                  href="/beaches"
                  className="inline-flex items-center gap-3 px-8 py-4 border border-white/30 text-white text-[13px] font-medium tracking-[0.1em] uppercase hover:bg-white hover:text-ocean-dark transition-all duration-300"
                >
                  View Full Beach Guide
                  <ArrowRight size={13} strokeWidth={2} />
                </Link>
              </AnimatedSection>
            </div>

            {/* Right: beach list */}
            <div className="flex flex-col gap-3">
              {featured.map((b, i) => (
                <AnimatedSection key={b.name} delay={((i + 1) as 1 | 2 | 3 | 4)}>
                  <div className="group glass px-5 py-4 cursor-pointer hover:bg-white/10 transition-colors duration-300">
                    <div className="flex items-start gap-4">
                      <div className={`w-0.5 h-full min-h-[2.5rem] ${b.bar} opacity-70 shrink-0 mt-1`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3 mb-1">
                          <h3 className="text-white font-medium text-[15px]">{b.name}</h3>
                          <span className="text-[9px] text-white/35 tracking-widest uppercase shrink-0">
                            {b.type}
                          </span>
                        </div>
                        <p className="text-white/40 text-sm leading-relaxed">{b.detail}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
