import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getFeaturedArticles, categoryMeta } from '@/lib/articles'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function ArticlesSection() {
  const [lead, ...supporting] = getFeaturedArticles(3)

  return (
    <section className="bg-white py-24 md:py-32 px-6 border-t border-sand-light/40">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <AnimatedSection>
              <p className="text-[10px] text-sage tracking-ultra uppercase mb-4">
                The Journal
              </p>
            </AnimatedSection>
            <AnimatedSection delay={1}>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-ocean-dark leading-tight">
                Longform San Diego
              </h2>
            </AnimatedSection>
          </div>
          <AnimatedSection delay={2}>
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-charcoal-muted text-sm hover:text-ocean transition-colors group"
            >
              All articles
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </AnimatedSection>
        </div>

        {/* Featured + supporting grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Lead article — spans 2 columns */}
          {lead && (
            <AnimatedSection delay={1} className="lg:col-span-2">
              <Link
                href={`/articles/${lead.slug}`}
                className="group photo-card block relative h-[420px] overflow-hidden"
              >
                <div
                  className="photo-card-inner absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${lead.heroImage}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040E1A]/90 via-[#040E1A]/35 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-8">
                  <div className="flex items-center justify-between">
                    {(() => {
                      const cat = categoryMeta[lead.categorySlug]
                      return cat ? (
                        <span className={`text-[9px] font-medium tracking-widest uppercase px-2.5 py-1 border backdrop-blur-sm ${cat.color} ${cat.text}`}>
                          {cat.label}
                        </span>
                      ) : null
                    })()}
                    <span className="text-[11px] text-white/45">{lead.readTime} min read</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl text-white font-medium leading-snug mb-3 group-hover:text-sand transition-colors duration-300">
                      {lead.title}
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed line-clamp-2 group-hover:text-white/70 transition-colors max-w-lg">
                      {lead.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          )}

          {/* Supporting articles — stacked */}
          <div className="flex flex-col gap-5">
            {supporting.map((article, i) => {
              const cat = categoryMeta[article.categorySlug]
              return (
                <AnimatedSection key={article.slug} delay={((i + 2) as 2 | 3)}>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="group photo-card block relative h-[196px] overflow-hidden"
                  >
                    <div
                      className="photo-card-inner absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${article.heroImage}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040E1A]/88 via-[#040E1A]/30 to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-end p-5">
                      {cat && (
                        <span className={`text-[9px] font-medium tracking-widest uppercase mb-2 ${cat.text}`}>
                          {cat.label}
                        </span>
                      )}
                      <h3 className="font-serif text-[1.1rem] text-white font-medium leading-snug group-hover:text-sand transition-colors duration-300">
                        {article.title}
                      </h3>
                    </div>
                  </Link>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
