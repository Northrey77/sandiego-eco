import Link from 'next/link'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { ArrowUpRight } from 'lucide-react'

const businesses = [
  {
    name: 'Commune Kitchen',
    category: 'Food & Drink',
    desc: 'Fully plant-based restaurant composting 100% of food waste, sourcing within 150 miles.',
    cert: 'Certified B-Corp',
    dot: 'bg-sage-dark',
  },
  {
    name: 'Palomar Surf Co.',
    category: 'Retail',
    desc: 'Surf gear from reclaimed foam and bio-resin. Reef-safe sunscreen range included.',
    cert: '1% for the Planet',
    dot: 'bg-ocean',
  },
  {
    name: 'Root & Remedy',
    category: 'Wellness',
    desc: 'Organic apothecary and holistic studio. Certified wildcrafted remedies only.',
    cert: 'USDA Organic',
    dot: 'bg-sage',
  },
  {
    name: 'The Cove House',
    category: 'Accommodation',
    desc: '100% solar-powered boutique guesthouse. Zero single-use plastics on premises.',
    cert: 'Green Key Certified',
    dot: 'bg-[#1A7A72]',
  },
  {
    name: 'Bay Bike Collective',
    category: 'Services',
    desc: 'Community bike repair, rentals, and DIY workshops. Free repairs for low-income residents.',
    cert: 'Community Certified',
    dot: 'bg-charcoal',
  },
  {
    name: 'Seagrass Market',
    category: 'Food & Drink',
    desc: "San Diego's original zero-waste grocery. Bring your own containers — no packaging here.",
    cert: 'Zero Waste Verified',
    dot: 'bg-[#5A7A15]',
  },
]

export default function ImpactSection() {
  return (
    <section className="bg-cream py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <AnimatedSection>
              <p className="text-[10px] text-sage tracking-ultra uppercase mb-4">
                Eco Business Directory
              </p>
            </AnimatedSection>
            <AnimatedSection delay={1}>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-ocean-dark leading-tight">
                San Diego&rsquo;s Greenest
                <br />
                <em className="italic text-sage">Businesses</em>
              </h2>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={2}>
            <Link
              href="/eco-businesses"
              className="inline-flex items-center gap-2 px-8 py-4 bg-ocean text-white text-[13px] font-semibold tracking-[0.1em] uppercase hover:bg-ocean-dark transition-colors duration-300"
            >
              Browse 200+ Listings
              <ArrowUpRight size={14} strokeWidth={2} />
            </Link>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {businesses.map((biz, i) => (
            <AnimatedSection key={biz.name} delay={((i % 3 + 1) as 1 | 2 | 3)}>
              <div className="group bg-white border border-sand-light/60 p-6 hover:border-sand hover:shadow-card-hover transition-all duration-300 cursor-pointer h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-2 h-2 rounded-full ${biz.dot} shrink-0`} />
                    <span className="text-[10px] text-charcoal-muted tracking-widest uppercase">
                      {biz.category}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="text-charcoal-muted/25 group-hover:text-ocean transition-colors shrink-0"
                  />
                </div>
                <h3 className="font-serif text-lg text-ocean-dark font-medium mb-2 group-hover:text-ocean transition-colors duration-200">
                  {biz.name}
                </h3>
                <p className="text-charcoal-muted text-sm leading-relaxed mb-4 flex-1">{biz.desc}</p>
                <div className="flex items-center gap-1.5 pt-3 border-t border-sand-light/50">
                  <div className={`w-1.5 h-1.5 rounded-full ${biz.dot} opacity-60`} />
                  <span className="text-[10px] text-charcoal-muted">{biz.cert}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
