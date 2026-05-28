import Link from 'next/link'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Leaf, ArrowUpRight } from 'lucide-react'

const U = 'https://images.unsplash.com'

const properties = [
  {
    name: 'The Cove House',
    location: 'La Jolla',
    type: 'Boutique Guesthouse',
    cert: 'Green Key Certified',
    price: 'From $320 / night',
    photo: `${U}/photo-1566073771259-6a8506099945?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#071B2C,#1E4D7B)',
    certColor: 'text-sky-300',
  },
  {
    name: 'Torrey Pines Retreat',
    location: 'Del Mar',
    type: 'Eco Lodge',
    cert: '100% Solar Powered',
    photo: `${U}/photo-1501555088652-021faa106b9b?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#2E5039,#4A7C59)',
    price: 'From $280 / night',
    certColor: 'text-emerald-300',
  },
  {
    name: 'Pacific Surf Cottage',
    location: 'Ocean Beach',
    type: 'Surf Cottage',
    cert: 'Zero Single-Use Plastic',
    photo: `${U}/photo-1502680390469-be75c86b636f?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#3D2B0A,#8B6914)',
    price: 'From $195 / night',
    certColor: 'text-amber-300',
  },
  {
    name: 'Barrio Artisan Inn',
    location: 'Barrio Logan',
    type: 'Boutique Hotel',
    cert: 'Certified B-Corp',
    photo: `${U}/photo-1571896349842-33c89424de2d?w=700&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#1a1a2e,#4A2E8A)',
    price: 'From $175 / night',
    certColor: 'text-violet-300',
  },
]

export default function BeachesSection() {
  return (
    <section className="bg-white py-24 md:py-36 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-end mb-16">
          <div>
            <AnimatedSection>
              <p className="text-[10px] text-sage tracking-ultra uppercase mb-6">
                Places to Stay
              </p>
            </AnimatedSection>
            <AnimatedSection delay={1}>
              <h2 className="font-serif text-4xl md:text-6xl font-medium text-ocean-dark leading-[1.05]">
                Sleep
                <br />
                <em className="italic text-sage">Sustainably</em>
              </h2>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={2}>
            <p className="text-charcoal-muted text-lg leading-relaxed mb-8">
              Every stay on our platform is personally vetted for environmental credentials &mdash;
              from solar panels to plastic-free amenities. Comfort and conscience, together.
            </p>
            <Link
              href="/eco-businesses"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-ocean text-ocean text-[13px] font-semibold tracking-[0.1em] uppercase hover:bg-ocean hover:text-white transition-all duration-300"
            >
              Browse All Stays
              <ArrowUpRight size={14} strokeWidth={2} />
            </Link>
          </AnimatedSection>
        </div>

        {/* Property grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {properties.map((prop, i) => (
            <AnimatedSection key={prop.name} delay={((i % 4 + 1) as 1 | 2 | 3 | 4)}>
              <div className="group cursor-pointer">
                {/* Photo card */}
                <div className="relative h-72 overflow-hidden mb-4 photo-card">
                  {/* Photo layer — zooms on hover */}
                  <div
                    className="photo-card-inner absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${prop.photo}'), ${prop.fallback}`,
                    }}
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  {/* Cert badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-1.5 z-10">
                    <Leaf size={9} strokeWidth={2} className={prop.certColor} />
                    <span className={`text-[9px] tracking-widest uppercase font-medium ${prop.certColor}`}>
                      {prop.cert}
                    </span>
                  </div>
                </div>
                {/* Text */}
                <p className="text-[10px] text-charcoal-muted tracking-wide mb-1">
                  {prop.location} &middot; {prop.type}
                </p>
                <h3 className="font-serif text-lg text-ocean-dark font-medium mb-1 group-hover:text-ocean transition-colors duration-200">
                  {prop.name}
                </h3>
                <p className="text-sage text-sm font-medium">{prop.price}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
