import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getArticleBySlug, getRelatedArticles, articles, categoryMeta } from '@/lib/articles'
import type { ContentBlock } from '@/lib/articles'
import RelatedArticles from '@/components/articles/RelatedArticles'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return articles.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.heroImage }],
      type: 'article',
    },
  }
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 className="font-serif text-2xl md:text-3xl text-ocean-dark font-medium mt-14 mb-5 leading-snug">
          {block.text}
        </h2>
      )
    case 'h3':
      return (
        <h3 className="font-serif text-xl text-ocean-dark font-medium mt-10 mb-4">
          {block.text}
        </h3>
      )
    case 'p':
      return (
        <p className="text-charcoal text-[1.0625rem] leading-[1.85] mb-6">
          {block.text}
        </p>
      )
    case 'quote':
      return (
        <blockquote className="my-10 pl-6 border-l-2 border-sand">
          <p className="font-serif text-xl md:text-2xl text-ocean-dark italic leading-[1.5] mb-3">
            &ldquo;{block.text}&rdquo;
          </p>
          {block.by && (
            <cite className="text-[12px] text-charcoal-muted tracking-wide not-italic">
              &mdash; {block.by}
            </cite>
          )}
        </blockquote>
      )
    case 'ul':
      return (
        <ul className="my-6 flex flex-col gap-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-charcoal text-[1.0625rem] leading-relaxed">
              <span className="text-sage shrink-0 mt-1.5 text-xs">&#10003;</span>
              {item}
            </li>
          ))}
        </ul>
      )
    case 'img':
      return (
        <figure className="my-10 -mx-4 md:-mx-8">
          <div
            className="w-full h-[320px] md:h-[440px] bg-cover bg-center"
            style={{ backgroundImage: `url('${block.src}')` }}
            role="img"
            aria-label={block.alt}
          />
          {block.caption && (
            <figcaption className="mt-3 px-4 md:px-8 text-[12px] text-charcoal-muted tracking-wide">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )
    default:
      return null
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const related = getRelatedArticles(article.relatedSlugs)
  const cat = categoryMeta[article.categorySlug]

  return (
    <>
      {/* Hero */}
      <div className="relative h-[55vh] min-h-[420px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${article.heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040E1A]/90 via-[#040E1A]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040E1A]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-3xl mx-auto px-6 pb-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[11px] text-white/45 mb-5">
            <Link href="/articles" className="hover:text-white/70 transition-colors">Journal</Link>
            <span>&rarr;</span>
            <Link
              href={`/articles/category/${article.categorySlug}`}
              className="hover:text-white/70 transition-colors"
            >
              {cat?.label ?? article.category}
            </Link>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-medium text-white leading-[1.1] mb-4">
            {article.title}
          </h1>
          <div className="flex items-center gap-4">
            {cat && (
              <span className={`text-[10px] font-medium tracking-widest uppercase px-2.5 py-1 border backdrop-blur-sm ${cat.color} ${cat.text}`}>
                {cat.label}
              </span>
            )}
            <span className="text-[12px] text-white/50">{article.readTime} min read</span>
            <span className="text-[12px] text-white/50">{article.publishedAt}</span>
          </div>
        </div>
      </div>

      {/* Article body */}
      <div className="bg-white py-14 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Excerpt lead */}
          <p className="font-serif text-xl text-ocean-dark leading-relaxed mb-10 pb-10 border-b border-sand-light/60">
            {article.excerpt}
          </p>

          {/* Content blocks */}
          {article.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}

          {/* Footer */}
          <div className="mt-16 pt-10 border-t border-sand-light/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] text-charcoal-muted tracking-wide mb-1">Published in</p>
              <Link
                href={`/articles/category/${article.categorySlug}`}
                className={`text-[12px] font-medium tracking-widest uppercase px-3 py-1.5 border ${cat?.color} ${cat?.text}`}
              >
                {cat?.label ?? article.category}
              </Link>
            </div>
            <Link
              href="/articles"
              className="text-[13px] text-charcoal-muted hover:text-ocean transition-colors flex items-center gap-2"
            >
              &larr; Back to Journal
            </Link>
          </div>

          {/* Related articles */}
          <RelatedArticles articles={related} />
        </div>
      </div>
    </>
  )
}
