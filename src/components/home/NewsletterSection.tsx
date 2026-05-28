import AnimatedSection from '@/components/ui/AnimatedSection'

export default function NewsletterSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36 px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2E5039] via-[#3D6649] to-[#071B2C]" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 70% 30%, #D4B896 0%, transparent 55%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <AnimatedSection>
              <p className="text-[10px] text-white/35 tracking-ultra uppercase mb-6">
                Weekly Newsletter
              </p>
            </AnimatedSection>
            <AnimatedSection delay={1}>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-white leading-tight mb-6">
                The Coastal Eco
                <br />
                <em className="italic text-sand">Lifestyle Letter</em>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={2}>
              <p className="text-white/50 leading-relaxed text-[15px] mb-8 max-w-sm">
                Every week: new sustainable businesses, beach guides, eco living
                tips, and stories from one of the world&rsquo;s most beautiful cities.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={3}>
              <div className="flex flex-wrap items-center gap-5 text-white/30 text-xs">
                <span className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-sand/50 inline-block" />
                  Free forever
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-sand/50 inline-block" />
                  No spam
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-sand/50 inline-block" />
                  Unsubscribe anytime
                </span>
              </div>
            </AnimatedSection>
          </div>

          {/* Form card */}
          <AnimatedSection delay={2}>
            <div className="glass p-8">
              <p className="text-white font-medium text-[15px] mb-1">
                Join 12,000+ coastal living subscribers
              </p>
              <p className="text-white/35 text-sm mb-6">
                Weekly &middot; Curated &middot; Zero spam
              </p>
              <form className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="First name"
                  className="w-full bg-white/8 border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/35 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-white/8 border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/35 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full py-4 bg-white text-sage-dark font-semibold text-[13px] tracking-[0.1em] uppercase hover:bg-sand-light transition-colors duration-300 mt-1"
                >
                  Subscribe &mdash; It&rsquo;s Free
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
