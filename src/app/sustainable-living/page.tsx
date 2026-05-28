import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Link from 'next/link'
import { Zap, Bike, Recycle, ShoppingBag, Droplets, Utensils } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sustainable Living',
  description: 'Practical guides to living sustainably in San Diego — from energy and transport to food and zero waste.',
}

const U = 'https://images.unsplash.com'

const guides = [
  {
    id: 'energy',
    Icon: Zap,
    title: 'Clean Energy',
    subtitle: 'Power your home with purpose',
    tips: [
      'SDG&E Community Solar program — no rooftop required',
      'Solar incentives and rebates for homeowners',
      "San Diego's EV charging network maps",
      'Time-of-use electricity plans that save money',
    ],
    photo: `${U}/photo-1509391366360-2e959784a276?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#5C3408,#C27C2C)',
  },
  {
    id: 'transport',
    Icon: Bike,
    title: 'Green Transport',
    subtitle: 'Move through the city lightly',
    tips: [
      'BikeSD protected lane network overview',
      'MTS trolley and bus routes for eco commuters',
      'Best e-scooter and e-bike share programmes',
      'Car-share alternatives to ownership',
    ],
    photo: `${U}/photo-1476041800959-2f6bb412c8ce?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#2E5039,#6BA07A)',
  },
  {
    id: 'waste',
    Icon: Recycle,
    title: 'Zero Waste',
    subtitle: 'Close the loop',
    tips: [
      "San Diego's free curbside composting programme",
      'Repair Café locations across the county',
      'Best bulk food and packaging-free stores',
      'Ocean-friendly products for household use',
    ],
    photo: `${U}/photo-1542601906990-b4d3fb778b09?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#0D3D3D,#1A7A72)',
  },
  {
    id: 'shopping',
    Icon: ShoppingBag,
    title: 'Conscious Shopping',
    subtitle: 'Buy better, not more',
    tips: [
      'Second-hand treasure: top thrift stores by neighbourhood',
      'Made-in-San Diego brands worth supporting',
      'Certified B-Corps operating locally',
      'Farmers markets by day and location',
    ],
    photo: `${U}/photo-1567306226416-28f0efdc88ce?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#1a1a1a,#4A4A4A)',
  },
  {
    id: 'water',
    Icon: Droplets,
    title: 'Water Conservation',
    subtitle: "Respect California's most precious resource",
    tips: [
      'Free drought-resistant garden consultations (DWP)',
      'Greywater system permits and installation',
      'Water-wise plant swaps through local nurseries',
      'Beach runoff — what not to wash into drains',
    ],
    photo: `${U}/photo-1507525428034-b723cf961d3e?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#071B2C,#1E4D7B)',
  },
  {
    id: 'food',
    Icon: Utensils,
    title: 'Local Food',
    subtitle: 'Eat with the seasons',
    tips: [
      "San Diego County's 53 certified farmers markets",
      'Community-Supported Agriculture (CSA) box programmes',
      'Ocean-friendly seafood guide for local restaurants',
      'Growing your own: community garden waitlists',
    ],
    photo: `${U}/photo-1414235077428-338989a2e8c0?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#3D2010,#8B5A2B)',
  },
]

export default function SustainableLivingPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainable Living"
        title={`Live with the\nOcean in Mind`}
        subtitle="Small daily choices add up to a city-wide shift. Here's where to start your sustainable journey."
        variant="sage"
        bgPhoto={`${U}/photo-1441974231531-c6227db76b6e?w=1920&q=85&auto=format&fit=crop`}
      />

      {/* Intro */}
      <section className="bg-cream py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="font-serif text-2xl md:text-3xl text-ocean-dark leading-relaxed">
              &ldquo;Living sustainably in San Diego isn&rsquo;t about sacrifice &mdash; it&rsquo;s about
              embracing a lifestyle that&rsquo;s already all around you.&rdquo;
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Guides grid */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, i) => (
              <AnimatedSection key={guide.id} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div
                  id={guide.id}
                  className="group photo-card relative h-72 overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform duration-300"
                >
                  {/* Photo layer */}
                  <div
                    className="photo-card-inner absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${guide.photo}'), ${guide.fallback}` }}
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/55" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  {/* Content */}
                  <div className="absolute inset-0 z-10 flex flex-col justify-between p-7">
                    <guide.Icon
                      size={24}
                      className="text-white/70 group-hover:text-white transition-colors"
                      strokeWidth={1.3}
                    />
                    <div>
                      <h3 className="font-serif text-2xl text-white font-medium mb-1">{guide.title}</h3>
                      <p className="text-white/75 text-sm mb-4">{guide.subtitle}</p>
                      <ul className="flex flex-col gap-2">
                        {guide.tips.map((tip) => (
                          <li key={tip} className="flex gap-2.5 text-white/70 text-xs leading-snug group-hover:text-white/85 transition-colors">
                            <span className="text-white/45 shrink-0 mt-0.5">&mdash;</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sage-pale py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl text-ocean-dark mb-6">
              Know a great eco business?
            </h2>
            <p className="text-charcoal-muted mb-10">
              We love hearing about sustainable operators making a difference in San Diego.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-sage text-white text-sm font-medium tracking-wider uppercase hover:bg-sage-dark transition-colors duration-300"
            >
              Submit a Recommendation &rarr;
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
