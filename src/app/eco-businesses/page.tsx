import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Link from 'next/link'
import { Star, ArrowUpRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Eco Businesses',
  description: 'Shop, dine, and stay with San Diego businesses that put the planet first.',
}

const categories = ['All', 'Food & Drink', 'Retail', 'Wellness', 'Accommodation', 'Services']

const businesses = [
  {
    name: 'Commune Kitchen',
    category: 'Food & Drink',
    neighbourhood: 'North Park',
    tag: 'Plant-based · Zero waste',
    description:
      'A fully plant-based restaurant composting 100% of food waste and sourcing every ingredient within 150 miles.',
    cert: 'Certified B-Corp',
    color: 'from-[#1A4A1A] to-[#2E5039]',
  },
  {
    name: 'Tide & Thread',
    category: 'Retail',
    neighbourhood: 'Ocean Beach',
    tag: 'Secondhand · Handmade',
    description:
      'Curated slow fashion boutique. Every garment either vintage, upcycled, or made by local artisans.',
    cert: 'Climate Neutral Certified',
    color: 'from-[#2A1F3D] to-[#5A3E8A]',
  },
  {
    name: 'Palomar Surf Co.',
    category: 'Retail',
    neighbourhood: 'Pacific Beach',
    tag: 'Ocean-friendly · Sustainable materials',
    description:
      'Surf gear crafted from reclaimed foam, bio-resin, and recycled wetsuits. Reef-safe sunscreen range.',
    cert: '1% for the Planet',
    color: 'from-[#071B2C] to-[#1E4D7B]',
  },
  {
    name: 'Root & Remedy',
    category: 'Wellness',
    neighbourhood: 'Hillcrest',
    tag: 'Organic · Holistic',
    description:
      'Apothecary and wellness studio stocking only certified organic, ethically wildcrafted remedies.',
    cert: 'USDA Organic Certified',
    color: 'from-[#2E5039] to-[#6BA07A]',
  },
  {
    name: 'The Cove House',
    category: 'Accommodation',
    neighbourhood: 'La Jolla',
    tag: 'Solar · Low-impact',
    description:
      '100% solar-powered boutique guesthouse with zero single-use plastics and ocean conservation partnerships.',
    cert: 'Green Key Certified',
    color: 'from-[#0D3D3D] to-[#1A7A72]',
  },
  {
    name: 'Mesa Solar',
    category: 'Services',
    neighbourhood: 'Mission Valley',
    tag: 'Residential · Commercial',
    description:
      "San Diego's highest-rated solar installer with battery storage, EV charger installation, and transparent pricing.",
    cert: 'NABCEP Certified',
    color: 'from-[#5C3408] to-[#C27C2C]',
  },
  {
    name: 'Bay Bike Collective',
    category: 'Services',
    neighbourhood: 'Barrio Logan',
    tag: 'Repair · Rental',
    description:
      'Community bike shop offering free repairs for low-income residents, rentals, and DIY workshops.',
    cert: 'Community Certified',
    color: 'from-[#1a1a1a] to-[#3A3A3A]',
  },
  {
    name: 'Seagrass Market',
    category: 'Food & Drink',
    neighbourhood: 'La Mesa',
    tag: 'Bulk · Packaging-free',
    description:
      "San Diego's original zero-waste grocery. Bring your own containers for grains, oils, cleaning products, and more.",
    cert: 'Zero Waste Verified',
    color: 'from-[#2E3A0A] to-[#5A7A15]',
  },
]

export default function EcoBusinessesPage() {
  return (
    <>
      <PageHero
        eyebrow="Eco Businesses"
        title={`Shop, Dine,\nStay Green`}
        subtitle="Businesses that prove sustainability and quality aren't trade-offs — they're the same thing."
        variant="charcoal"
        bgPhoto="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85&auto=format&fit=crop"
      />

      {/* Filter bar */}
      <section className="bg-cream border-b border-sand-light/60 sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex gap-3 overflow-x-auto scrollbar-none">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`shrink-0 px-5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 ${
                i === 0
                  ? 'bg-ocean text-white'
                  : 'border border-sand text-charcoal-muted hover:border-ocean hover:text-ocean'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Business grid */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {businesses.map((biz, i) => (
              <AnimatedSection key={biz.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="group border border-sand-light/60 hover:border-sand hover:shadow-card-hover transition-all duration-300 overflow-hidden">
                  {/* Gradient header */}
                  <div className={`bg-gradient-to-br ${biz.color} h-32 p-5 flex flex-col justify-between`}>
                    <span className="text-[9px] text-white/50 tracking-widest uppercase">
                      {biz.category}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-white/30 group-hover:text-white/60 transition-colors self-end"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 bg-white">
                    <p className="text-[10px] text-charcoal-muted mb-1 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-sand inline-block" />
                      {biz.neighbourhood}
                    </p>
                    <h3 className="font-serif text-lg text-ocean-dark font-medium mb-2 group-hover:text-ocean transition-colors">
                      {biz.name}
                    </h3>
                    <p className="text-sage text-[10px] tracking-wide mb-3">{biz.tag}</p>
                    <p className="text-charcoal-muted text-xs leading-relaxed mb-4 line-clamp-3">
                      {biz.description}
                    </p>
                    <div className="flex items-center gap-1.5 pt-3 border-t border-sand-light/50">
                      <Star size={11} className="text-sage" fill="#4A7C59" />
                      <span className="text-[10px] text-charcoal-muted">{biz.cert}</span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-sage-pale py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl text-ocean-dark mb-4">
              Know a business that belongs here?
            </h2>
            <p className="text-charcoal-muted mb-8 leading-relaxed">
              We personally vet every listing. Submit a business and we&rsquo;ll reach out within 5 days.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-sage text-white text-sm font-medium tracking-wider uppercase hover:bg-sage-dark transition-colors"
            >
              Submit a Business →
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
