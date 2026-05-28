import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getArticlesByCategory, categoryMeta, articles } from '@/lib/articles'
import ArticleCard from '@/components/articles/ArticleCard'
import AnimatedSection from '@/components/ui/AnimatedSection'

interface Props {
  params: Promise<{ category: string }>
}

export async function generateStaticParams() {
  return Object.keys(categoryMeta).map(category => ({ category }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const meta = categoryMeta[category]
  if (!meta) return {}
  return {
    title: `${meta.label} — Journal`,
    description: `sandiego.eco articles on ${meta.label.toLowerCase()}: longform guides and essays from sustainable San Diego.`,
  }
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  const meta = categoryMeta[category]
  if (!meta) notFound()

  const categoryArticles = getArticlesByCategory(category)
  const otherCategories = Object.entries(categoryMeta).filter(([slug]) => slug !== category)

  return (
    <>
      {/* Category hero */}
      <section className="relative pt-44 pb-20 px-6 overflow-hidden bg-ocean-gradient">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[120px] bg-white pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-5">
              <Link href="/articles" className="text-[11px] text-white/45 hover:text-white/70 transition-colors">
                Journal
              </Link>
              <span className="text-white/25">&rarr;</span>
              <span className={`text-[10px] font-medium tracking-widest uppercase px-2.5 py-1 border ${meta.color} ${meta.text}`}>
                {meta.label}
              </span>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={1}>
            <h1 className="font-serif text-5xl md:text-6xl font-medium text-white leading-tight mb-4">
              {meta.label}
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={2}>
            <p className="text-white/50 text-lg">
              {categoryArticles.length} {categoryArticles.length === 1 ? 'article' : 'articles'}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category nav strip */}
      <section className="bg-white border-b border-sand-light/60 sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <Link
            href="/articles"
            className="shrink-0 px-4 py-2 text-[12px] font-medium tracking-wide border border-sand text-charcoal-muted hover:border-ocean hover:text-ocean transition-colors"
          >
            All
          </Link>
          <span className={`shrink-0 px-4 py-2 text-[12px] font-medium tracking-wide border bg-ocean text-white`}>
            {meta.label}
          </span>
          {otherCategories.map(([slug, m]) => (
            <Link
              key={slug}
              href={`/articles/category/${slug}`}
              className="shrink-0 px-4 py-2 text-[12px] font-medium tracking-wide border border-sand text-charcoal-muted hover:border-ocean hover:text-ocean transition-colors"
            >
              {m.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="bg-cream py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {categoryArticles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-charcoal-muted mb-6">No articles in this category yet.</p>
              <Link href="/articles" className="text-ocean text-sm hover:underline">
                &larr; Back to all articles
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {categoryArticles.map((article, i) => (
                <AnimatedSection key={article.slug} delay={((i % 3 + 1) as 1 | 2 | 3)}>
                  <ArticleCard article={article} />
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
