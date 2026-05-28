import Link from 'next/link'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { ArrowUpRight } from 'lucide-react'

const U = 'https://images.unsplash.com'

const experiences = [
  {
    category: 'Ocean & Water',
    title: 'Coastal Adventures',
    subtitle: 'Kayak La Jolla Cove, snorkel marine reserves, and whale-watch with certified eco guides.',
    href: '/explore',
    photo: `${U}/photo-1507525428034-b723cf961d3e?w=900&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#071B2C,#1E4D7B)',
    tags: ['Kayaking', 'Snorkeling', 'Whale Watching'],
  },
  {
    category: 'Food & Drink',
    title: 'Organic Dining',
    subtitle: "Farm-to-table restaurants, farmers' markets, and San Diego's best zero-waste kitchens.",
    href: '/eco-businesses',
    photo: `${U}/photo-1414235077428-338989a2e8c0?w=900&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#2E5039,#6BA07A)',
    tags: ['Farm-to-Table', 'Plant-Based', 'Zero Waste'],
  },
  {
    category: 'Outdoors & Wellness',
    title: 'Trail & Stillness',
    subtitle: 'Hike Torrey Pines at dawn, practice cliff-top yoga, and explore ancient coastal canyons.',
    href: '/sustainable-living',
    photo: `${U}/photo-1441974231531-c6227db76b6e?w=900&q=85&auto=format&fit=crop`,
    fallback: 'linear-gradient(135deg,#1a1a1a,#4A4A4A)',
    tags: ['Hiking', 'Yoga', 'Nature Immersion'],
  },
]

export default function ExploreSection() {
  return (
    <section className="bg-[#080D12] py-24 md:py-36 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <AnimatedSection>
              <p className="text-[10px] text-sand/45 tracking-ultra uppercase mb-4">
                Featured Experiences
              </p>
            </AnimatedSection>
            <AnimatedSection delay={1}>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-white leading-tight">
                Discover San Diego
                <br />
                <em className="italic text-sand">Differently</em>
              </h2>
            </AnimatedSection>
          </div>
          <AnimatedSection delay={2}>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-white/45 text-sm hover:text-white transition-colors group"
            >
              View all experiences
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {experiences.map((exp, i) => (
            <AnimatedSection key={exp.title} delay={((i + 1) as 1 | 2 | 3)}>
              <Link href={exp.href} className="group photo-card block relative h-[520px]">
                {/* Photo (scales on hover), gradient as CSS fallback */}
                <div
                  className="photo-card-inner absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${exp.photo}'), ${exp.fallback}`,
                  }}
                />

                {/* Cinematic overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#040E1A]/95 via-[#040E1A]/45 to-black/15" />

                <div className="absolute inset-0 flex flex-col justify-between p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-white/60 tracking-ultra uppercase border border-white/20 px-3 py-1.5 backdrop-blur-sm">
                      {exp.category}
                    </span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      className="text-white/30 group-hover:text-white transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <h3 className="font-serif text-[1.85rem] text-white font-medium mb-3 leading-tight drop-shadow-lg">
                      {exp.title}
                    </h3>
                    <p className="text-white/65 text-[15px] leading-relaxed mb-5 group-hover:text-white/80 transition-colors duration-300">
                      {exp.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] text-white/50 border border-white/20 px-2.5 py-1 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
