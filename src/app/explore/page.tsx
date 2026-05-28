import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Link from 'next/link'
import { MapPin, Compass, Calendar, Camera } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Explore',
  description: 'Explore the best of sustainable San Diego — beaches, nature, food, culture, and adventure.',
}

const U = 'https://images.unsplash.com'

const categories = [
  {
    Icon: MapPin,
    title: 'Neighbourhoods',
    description: 'From the vibrant Gaslamp Quarter to the laid-back shores of Ocean Beach.',
    count: '20+ areas',
    photo: `${U}/photo-1477959858617-67f85cf4f1df?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#071B2C,#1E4D7B)',
  },
  {
    Icon: Compass,
    title: 'Nature & Trails',
    description: 'Hike Torrey Pines, kayak the bay, or spot grey whales on the coast.',
    count: '40+ trails',
    photo: `${U}/photo-1441974231531-c6227db76b6e?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#2E5039,#6BA07A)',
  },
  {
    Icon: Calendar,
    title: 'Events',
    description: "Eco markets, beach clean-ups, surf festivals, and farmers' markets all year.",
    count: 'Weekly events',
    photo: `${U}/photo-1414235077428-338989a2e8c0?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#0D3D3D,#1A7A72)',
  },
  {
    Icon: Camera,
    title: 'Photo Spots',
    description: 'The most stunning natural vantage points across San Diego County.',
    count: '30+ locations',
    photo: `${U}/photo-1544551763-46a013bb70d5?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#1a1a1a,#4A4A4A)',
  },
]

const seasonal = [
  { season: 'Winter', highlight: 'Grey whale migration along the coast', months: 'Dec – Mar' },
  { season: 'Spring', highlight: 'Wildflower blooms at Anza-Borrego Desert', months: 'Mar – May' },
  { season: 'Summer', highlight: 'Surf season peaks at Windansea Beach', months: 'Jun – Aug' },
  { season: 'Fall', highlight: 'Perfect hiking weather, calm seas', months: 'Sep – Nov' },
]

export default function ExplorePage() {
  return (
    <>
      <PageHero
        eyebrow="Explore · San Diego"
        title={`The City\nUnfiltered`}
        subtitle="Every corner of San Diego rewards the curious. Here's your guide to experiencing it all sustainably."
        variant="ocean"
        bgPhoto={`${U}/photo-1476041800959-2f6bb412c8ce?w=1920&q=85&auto=format&fit=crop`}
      />

      {/* Categories */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl text-ocean-dark mb-12">
              What to Explore
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat, i) => (
              <AnimatedSection key={cat.title} delay={((i + 1) as 1 | 2 | 3 | 4)}>
                <div className="group photo-card relative h-64 cursor-pointer overflow-hidden">
                  {/* Photo */}
                  <div
                    className="photo-card-inner absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${cat.photo}'), ${cat.fallback}` }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
                    <div className="flex items-center justify-between">
                      <cat.Icon size={24} className="text-white/85 drop-shadow-md" strokeWidth={1.6} />
                      <span className="text-white/80 text-[10px] tracking-widest drop-shadow-sm">{cat.count}</span>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-white font-medium mb-1.5">{cat.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed group-hover:text-white/75 transition-colors">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal highlights */}
      <section className="bg-white py-24 px-6 border-y border-sand-light/40">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <p className="text-[10px] text-sage tracking-ultra uppercase mb-4">Seasonal</p>
            <h2 className="font-serif text-3xl md:text-4xl text-ocean-dark mb-14">
              Best Time to Visit
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-sand-light/40">
            {seasonal.map((item, i) => (
              <AnimatedSection key={item.season} delay={((i + 1) as 1 | 2 | 3 | 4)}>
                <div className="bg-white p-8 hover:bg-sand-pale transition-colors duration-300 group">
                  <p className="text-[10px] text-charcoal-muted tracking-widest uppercase mb-2">
                    {item.months}
                  </p>
                  <h3 className="font-serif text-xl text-ocean-dark mb-3 group-hover:text-ocean transition-colors">
                    {item.season}
                  </h3>
                  <p className="text-charcoal-muted text-sm leading-relaxed">{item.highlight}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl text-ocean-dark mb-6">
              Ready to explore responsibly?
            </h2>
            <p className="text-charcoal-muted mb-10 leading-relaxed">
              Check out our sustainable travel tips before you head out.
            </p>
            <Link
              href="/sustainable-living"
              className="inline-flex items-center gap-2 px-10 py-4 bg-ocean text-white text-sm font-medium tracking-wider uppercase hover:bg-ocean-dark transition-colors duration-300"
            >
              Sustainable Travel Guide &rarr;
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
