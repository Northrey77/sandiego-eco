import AnimatedSection from '@/components/ui/AnimatedSection'
import Link from 'next/link'

const pillars = [
  {
    num: '01',
    title: 'The Coastline',
    body: '52 miles of pristine Pacific. We document every protected cove, surf break, and marine reserve — so you know exactly where to go and what to protect.',
  },
  {
    num: '02',
    title: 'The Businesses',
    body: 'Over 200 vetted eco-operators: zero-waste restaurants, solar-powered stays, slow-fashion boutiques. Real sustainability, not just branding.',
  },
  {
    num: '03',
    title: 'The Lifestyle',
    body: "San Diego's climate makes sustainable living effortless. We show you how to cycle, compost, eat local, and reduce your footprint without losing any quality of life.",
  },
]

export default function MissionSection() {
  return (
    <section className="bg-cream py-24 md:py-36 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 mb-20 items-end">
          <div>
            <AnimatedSection>
              <p className="text-[10px] text-sage tracking-ultra uppercase mb-6">
                Our Platform
              </p>
            </AnimatedSection>
            <AnimatedSection delay={1}>
              <h2 className="font-serif text-4xl md:text-6xl font-medium text-ocean-dark leading-[1.05]">
                San Diego&rsquo;s most
                <br />
                <em className="italic text-sage">committed</em>
                <br />
                eco guide
              </h2>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={2}>
            <p className="text-charcoal-muted text-lg leading-relaxed mb-8 max-w-md">
              We built sandiego.eco because this city deserves a platform that takes
              sustainability as seriously as it takes surf conditions. Independent,
              curated, and built to last.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-ocean text-sm font-medium tracking-wide hover:text-sage transition-colors group"
            >
              Our story
              <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">
                &rarr;
              </span>
            </Link>
          </AnimatedSection>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-sand-light/50">
          {pillars.map((p, i) => (
            <AnimatedSection key={p.num} delay={((i + 1) as 1 | 2 | 3)}>
              <div className="bg-cream p-10 hover:bg-white transition-colors duration-300 h-full">
                <span className="text-[10px] text-sand tracking-ultra uppercase mb-6 block">
                  {p.num}
                </span>
                <h3 className="font-serif text-2xl text-ocean-dark font-medium mb-4">
                  {p.title}
                </h3>
                <p className="text-charcoal-muted leading-relaxed text-[15px]">{p.body}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
