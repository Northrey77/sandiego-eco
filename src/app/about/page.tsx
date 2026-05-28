import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Link from 'next/link'
import { Heart, Eye, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About',
  description: 'The story behind sandiego.eco — why we built it, who we are, and what we believe.',
}

const values = [
  {
    Icon: Heart,
    title: 'Place-First',
    description:
      'Everything we do starts with love for San Diego — its coastlines, canyons, biodiversity, and the communities who call it home.',
  },
  {
    Icon: Eye,
    title: 'Transparency',
    description:
      "We don't take advertising from businesses we cover. Our listings and recommendations are purely merit-based and community-verified.",
  },
  {
    Icon: Globe,
    title: 'Systemic Thinking',
    description:
      'Individual choices matter, but we know real change requires systemic solutions. We cover both — the personal and the political.',
  },
]

const timeline = [
  { year: '2020', event: 'sandiego.eco founded as a newsletter during the pandemic with 200 subscribers.' },
  { year: '2021', event: 'First Eco Business Directory launched with 40 verified listings.' },
  { year: '2022', event: 'Beach conservation initiative launched in partnership with Surfrider Foundation SD.' },
  { year: '2023', event: 'Platform redesigned. 10,000 monthly readers. 300+ eco businesses listed.' },
  { year: '2024', event: 'Sustainable Living Guide launched. First annual Eco Awards ceremony held.' },
  { year: '2025', event: "Expanding to cover all of San Diego County. New beaches and nature guide released." },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={`Built by San Diego,\nFor San Diego`}
        subtitle="We're a small, independent team of locals who believe this city's environmental legacy is worth fighting for."
        variant="ocean"
        bgPhoto="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=85&auto=format&fit=crop"
      />

      {/* Mission statement */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="text-[10px] text-sage tracking-ultra uppercase mb-8">What We Believe</p>
            <p className="font-serif text-2xl md:text-4xl text-ocean-dark leading-[1.3] mb-10">
              San Diego is one of the most naturally beautiful places on Earth. We built
              sandiego.eco because we believe it deserves a platform that takes its environmental
              identity as seriously as its sunshine.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={2}>
            <p className="text-charcoal-muted leading-relaxed text-base">
              We started as a newsletter. We grew into a platform. Today we&rsquo;re a
              community of residents, visitors, and advocates who share a common belief:
              that sustainability isn&rsquo;t a niche interest — it&rsquo;s the future of
              how we live here.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 px-6 border-y border-sand-light/40">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl text-ocean-dark mb-14">Our Values</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((val, i) => (
              <AnimatedSection key={val.title} delay={((i + 1) as 1 | 2 | 3)}>
                <val.Icon
                  size={28}
                  className="text-sage mb-5"
                  strokeWidth={1.4}
                />
                <h3 className="font-serif text-xl text-ocean-dark font-medium mb-3">
                  {val.title}
                </h3>
                <p className="text-charcoal-muted text-[15px] leading-relaxed">
                  {val.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="font-serif text-3xl text-ocean-dark mb-14">Our Journey</h2>
          </AnimatedSection>
          <div className="flex flex-col gap-0">
            {timeline.map((item, i) => (
              <AnimatedSection key={item.year} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="flex gap-8 pb-10 relative">
                  {/* Line */}
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-sage mt-1.5 shrink-0" />
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 bg-sand-light mt-2" />
                    )}
                  </div>
                  <div className="pb-2">
                    <p className="font-serif text-ocean text-lg font-medium mb-1">{item.year}</p>
                    <p className="text-charcoal-muted text-[15px] leading-relaxed">{item.event}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ocean-deep py-24 px-6" id="press">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
              Get in Touch
            </h2>
            <p className="text-white/50 leading-relaxed mb-10">
              Press enquiries, partnership proposals, or just a hello — we&rsquo;d love to hear from you.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-ocean-dark text-sm font-medium tracking-wider uppercase hover:bg-sand-light transition-colors"
            >
              Contact the Team →
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
