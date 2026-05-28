import AnimatedSection from '@/components/ui/AnimatedSection'
import { TrendingUp, Globe, Users, DollarSign } from 'lucide-react'

const metrics = [
  {
    Icon: Globe,
    num: 'sandiego.eco',
    label: 'Premium .eco Domain',
    sub: 'Highly sought-after geo + TLD combination with inherent SEO authority.',
  },
  {
    Icon: Users,
    num: '340K+',
    label: 'Monthly Search Volume',
    sub: 'Combined search demand across San Diego eco, beach, and travel queries.',
  },
  {
    Icon: TrendingUp,
    num: '$340B',
    label: 'Market Category',
    sub: 'Global eco-travel and sustainable lifestyle is one of the fastest-growing sectors.',
  },
  {
    Icon: DollarSign,
    num: '4+',
    label: 'Revenue Streams',
    sub: 'Sponsored listings, display ads, affiliate commissions, and premium memberships.',
  },
]

const streams = [
  {
    title: 'Sponsored Listings',
    desc: 'Premium placement for verified eco businesses. Suggested rate: $200–$800 / month per slot.',
  },
  {
    title: 'Display Advertising',
    desc: 'Contextual placements for eco-aligned brands. CPMs of $18–$45 in the sustainability niche.',
  },
  {
    title: 'Affiliate Revenue',
    desc: 'Hotel booking, sustainable gear, and local tour commissions at 3–10% per conversion.',
  },
  {
    title: 'Premium Memberships',
    desc: 'Ad-free access, early listings, and exclusive city guides at $9–$25 / month.',
  },
]

export default function MonetisationSection() {
  return (
    <section className="bg-ocean-deep py-24 md:py-36 px-6 overflow-hidden relative">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 15% 50%, #2E6BA8 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, #4A7C59 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <AnimatedSection>
            <p className="text-[10px] text-sand/45 tracking-ultra uppercase mb-6">
              Digital Asset
            </p>
          </AnimatedSection>
          <AnimatedSection delay={1}>
            <h2 className="font-serif text-4xl md:text-6xl font-medium text-white leading-tight mb-6">
              A Platform Built
              <br />
              <em className="italic text-sand">to Scale</em>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={2}>
            <p className="text-white/40 text-[15px] max-w-xl mx-auto leading-relaxed">
              sandiego.eco sits at the intersection of geo-targeting, premium domain authority,
              and one of the fastest-growing lifestyle and travel categories on the planet.
            </p>
          </AnimatedSection>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/8 mb-16">
          {metrics.map(({ Icon, num, label, sub }, i) => (
            <AnimatedSection key={label} delay={((i + 1) as 1 | 2 | 3 | 4)}>
              <div className="bg-ocean-deep p-8 hover:bg-[#0D2E4A] transition-colors duration-300 group h-full">
                <Icon
                  size={20}
                  strokeWidth={1.4}
                  className="text-sand/40 mb-5 group-hover:text-sand/60 transition-colors"
                />
                <p className="font-serif text-2xl md:text-[1.75rem] text-white font-medium mb-2 leading-none">
                  {num}
                </p>
                <p className="text-white/55 text-sm font-medium mb-2">{label}</p>
                <p className="text-white/25 text-xs leading-relaxed">{sub}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Revenue streams */}
        <AnimatedSection>
          <p className="text-[10px] text-sand/40 tracking-ultra uppercase mb-8 text-center">
            Revenue Streams
          </p>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {streams.map((s, i) => (
            <AnimatedSection key={s.title} delay={((i % 4 + 1) as 1 | 2 | 3 | 4)}>
              <div className="border border-white/10 p-6 hover:border-sand/25 hover:bg-white/[0.04] transition-all duration-300 h-full">
                <h3 className="text-white font-medium text-[15px] mb-3">{s.title}</h3>
                <p className="text-white/35 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={2}>
          <div className="text-center">
            <a
              href="mailto:hello@sandiego.eco"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-ocean-dark text-[13px] font-bold tracking-[0.1em] uppercase hover:bg-sand-light transition-colors duration-300"
            >
              Enquire About Acquiring sandiego.eco
            </a>
            <p className="text-white/20 text-xs mt-5">
              Serious enquiries only &nbsp;&middot;&nbsp; NDA available on request
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
