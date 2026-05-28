import type { Metadata } from 'next'
import Link from 'next/link'
import { articles, categoryMeta, getFeaturedArticles } from '@/lib/articles'
import ArticleCard from '@/components/articles/ArticleCard'
import AnimatedSection from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Longform guides, essays, and dispatches from sustainable San Diego. Beaches, dining, eco travel, conservation, and coastal living.',
}

const categories = Object.entries(categoryMeta)

export default function ArticlesPage() {
  const [featured, ...rest] = getFeaturedArticles(3)
  const remaining = articles.filter(
    a => a.slug !== featured?.slug && !getFeaturedArticles(3).slice(1).find(f => f.slug === a.slug)
  )

  return (
    <>
      {/* Journal hero */}
      <section className="relative pt-44 pb-20 px-6 overflow-hidden bg-ocean-gradient">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px] bg-white pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <AnimatedSection>
            <p className="text-[10px] text-sand/70 tracking-ultra uppercase mb-5">
              sandiego.eco
            </p>
          </AnimatedSection>
          <AnimatedSection delay={1}>
            <h1 className="font-serif text-5xl md:text-7xl font-medium text-white leading-[1.05] mb-6 max-w-2xl">
              The Journal
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={2}>
            <p className="text-white/55 text-lg max-w-lg leading-relaxed">
              Longform guides, essays, and dispatches on sustainable San Diego —
              from hidden beaches to the businesses quietly changing how this city lives.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category nav */}
      <section className="bg-white border-b border-sand-light/60 sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <Link
            href="/articles"
            className="shrink-0 px-4 py-2 text-[12px] font-medium tracking-wide bg-ocean text-white"
          >
            All
          </Link>
          {categories.map(([slug, meta]) => (
            <Link
              key={slug}
              href={`/articles/category/${slug}`}
              className="shrink-0 px-4 py-2 text-[12px] font-medium tracking-wide border border-sand text-charcoal-muted hover:border-ocean hover:text-ocean transition-colors duration-200"
            >
              {meta.label}
            </Link>
          ))}
        </div>
      </section>

      <div className="bg-cream py-16 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Featured article */}
          {featured && (
            <AnimatedSection>
              <div className="mb-12">
                <p className="text-[10px] text-sage tracking-ultra uppercase mb-5">Featured</p>
                <ArticleCard article={featured} size="large" />
              </div>
            </AnimatedSection>
          )}

          {/* Secondary featured pair */}
          {getFeaturedArticles(3).slice(1).length > 0 && (
            <AnimatedSection delay={1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
                {getFeaturedArticles(3).slice(1).map(article => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </AnimatedSection>
          )}

          {/* Divider */}
          <div className="flex items-center gap-4 mb-12">
            <span className="text-[10px] text-charcoal-muted tracking-ultra uppercase">
              All Articles
            </span>
            <div className="flex-1 h-px bg-sand-light/60" />
          </div>

          {/* Remaining articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {remaining.map((article, i) => (
              <AnimatedSection key={article.slug} delay={((i % 3 + 1) as 1 | 2 | 3)}>
                <ArticleCard article={article} />
              </AnimatedSection>
            ))}
          </div>

        </div>
      </div>
    </>
  )
}
