import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Waves, Shield, Fish, Wind } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Beaches',
  description: "Discover San Diego's 52 miles of pristine Pacific coastline — from marine reserves to world-class surf breaks.",
}

const U = 'https://images.unsplash.com'

const beaches = [
  {
    name: 'La Jolla Cove',
    tagline: 'The Crown Jewel',
    type: 'Marine Protected Area',
    description:
      'A sheltered sea cave surrounded by cliffs, teeming with sea lions, leopard sharks, and garibaldi. World-class snorkeling in crystal-clear water.',
    details: ['No fishing zone', 'Sea lion habitat', 'Snorkel & dive access', 'Year-round safe swimming'],
    photo: `${U}/photo-1507525428034-b723cf961d3e?w=700&q=85&auto=format&fit=crop`,
    gradient: 'from-[#071B2C] to-[#1E4D7B]',
    Icon: Shield,
  },
  {
    name: 'Torrey Pines State Beach',
    tagline: 'Wild California',
    type: 'State Natural Reserve',
    description:
      'Dramatic ochre sandstone cliffs plunge to untouched sand. One of the last stands of the rare Torrey Pine tree. No crowds, no development.',
    details: ['No dogs allowed', 'Reserve hiking trails', 'Hang-gliding launch point', 'Tide pools at south end'],
    photo: `${U}/photo-1476041800959-2f6bb412c8ce?w=700&q=85&auto=format&fit=crop`,
    gradient: 'from-[#3D2B0A] to-[#8B6914]',
    Icon: Wind,
  },
  {
    name: 'Coronado Beach',
    tagline: 'Golden Mile',
    type: 'Signature Shore',
    description:
      "Consistently ranked among America's finest beaches. Fine golden sand, calm water, and the iconic Hotel del Coronado as a backdrop.",
    details: ['Family-friendly swimming', 'Dog-friendly north end', 'Fire rings at sunset', 'National Historic Landmark nearby'],
    photo: `${U}/photo-1519046904884-53103b34b206?w=700&q=85&auto=format&fit=crop`,
    gradient: 'from-[#2E1F0A] to-[#7A5A2A]',
    Icon: Waves,
  },
  {
    name: 'Point Loma Tidepools',
    tagline: 'Living Museum',
    type: 'Protected Zone',
    description:
      'At low tide, the rocky reef becomes a living exhibit — sea stars, hermit crabs, anemones, and octopuses in natural rock pools.',
    details: ['Tidal access only', 'No collecting', 'Ranger-led tours', 'Best at -1ft tide or lower'],
    photo: `${U}/photo-1544551763-46a013bb70d5?w=700&q=85&auto=format&fit=crop`,
    gradient: 'from-[#0D3030] to-[#1A7A72]',
    Icon: Fish,
  },
  {
    name: 'Windansea Beach',
    tagline: "Surfer's Sanctuary",
    type: 'Local Favourite',
    description:
      'Rocky reef break beloved by experienced surfers. A 1940s palm-thatched shack — a San Diego cultural landmark — sits above the break.',
    details: ['Expert surf territory', 'Historic surf shack (1947)', 'No lifeguard: caution required', 'Stunning sunset views'],
    photo: `${U}/photo-1502680390469-be75c86b636f?w=700&q=85&auto=format&fit=crop`,
    gradient: 'from-[#1A0D2E] to-[#4A2E8A]',
    Icon: Waves,
  },
  {
    name: 'Silver Strand State Beach',
    tagline: 'The Silver Ribbon',
    type: 'State Beach',
    description:
      'A narrow isthmus of silver-white sand connecting Coronado to Imperial Beach. Calm bay side for paddling, open ocean side for swimming.',
    details: ['Camping available', 'Bay & ocean swimming', 'Bike path along strand', 'Seasonal snowy plover habitat'],
    photo: `${U}/photo-1505118380757-91f5f5632de0?w=700&q=85&auto=format&fit=crop`,
    gradient: 'from-[#0A2A0A] to-[#2E5039]',
    Icon: Shield,
  },
]

export default function BeachesPage() {
  return (
    <>
      <PageHero
        eyebrow="San Diego Beaches"
        title={`52 Miles of\nPristine Pacific`}
        subtitle="From marine reserves to surf breaks, every stretch of San Diego coastline tells a story worth discovering."
        variant="ocean"
        bgPhoto={`${U}/photo-1507525428034-b723cf961d3e?w=1920&q=85&auto=format&fit=crop`}
      />

      {/* Stats bar */}
      <section className="bg-ocean-dark py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-8 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {[
            { num: '52+', label: 'Miles of coastline' },
            { num: '8', label: 'Protected marine zones' },
            { num: '30+', label: 'Named beaches' },
            { num: '12°C', label: 'Average water temp (winter)' },
          ].map(({ num, label }) => (
            <div key={label} className="sm:flex-1 sm:px-8 py-2 sm:py-0 first:sm:pl-0">
              <p className="font-serif text-3xl text-white font-medium">{num}</p>
              <p className="text-white/40 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Beach listings */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          {beaches.map((beach) => (
            <AnimatedSection key={beach.name} delay={1}>
              <div className="grid md:grid-cols-3 border border-sand-light/60 overflow-hidden group hover:shadow-premium-sm transition-shadow duration-300">
                {/* Photo panel */}
                <div className="photo-card relative min-h-[200px] md:min-h-0 overflow-hidden">
                  <div
                    className="photo-card-inner absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${beach.photo}'), linear-gradient(135deg, ${beach.gradient.replace('from-', '').replace(' to-', ',').replace(/\[|\]/g, '')})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-between p-8 z-10">
                    <div>
                      <p className="text-[9px] text-white/50 tracking-widest uppercase mb-2">
                        {beach.type}
                      </p>
                      <h3 className="font-serif text-2xl text-white font-medium leading-tight mb-1">
                        {beach.name}
                      </h3>
                      <p className="text-white/50 text-sm italic">{beach.tagline}</p>
                    </div>
                    <beach.Icon
                      size={30}
                      className="text-white/60 self-end drop-shadow-md"
                      strokeWidth={1.4}
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="p-8 bg-white border-y md:border-y-0 md:border-x border-sand-light/60">
                  <p className="text-charcoal leading-relaxed text-[15px]">{beach.description}</p>
                </div>

                {/* Details */}
                <div className="p-8 bg-cream">
                  <p className="text-[10px] text-sage tracking-widest uppercase mb-4">
                    Know Before You Go
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {beach.details.map((detail) => (
                      <li key={detail} className="flex gap-2.5 text-charcoal-muted text-sm">
                        <span className="text-sage mt-1 shrink-0">&#10003;</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Beach cleanup CTA */}
      <section className="bg-ocean-deep py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-[10px] text-sand/60 tracking-ultra uppercase mb-6">
              Make a Difference
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
              Join a Beach Clean-Up
            </h2>
            <p className="text-white/50 leading-relaxed mb-10">
              Surfrider Foundation SD hosts monthly clean-ups at beaches across the county.
              No experience needed &mdash; just a willingness to show up.
            </p>
            <a
              href="https://www.surfrider.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-4 border border-white/30 text-white text-sm font-medium tracking-wider uppercase hover:border-white hover:bg-white/8 transition-all duration-300"
            >
              Surfrider Foundation SD &rarr;
            </a>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
