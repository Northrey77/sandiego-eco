import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Article } from '@/lib/articles'
import { categoryMeta } from '@/lib/articles'

interface ArticleCardProps {
  article: Article
  size?: 'default' | 'large' | 'compact'
}

export default function ArticleCard({ article, size = 'default' }: ArticleCardProps) {
  const cat = categoryMeta[article.categorySlug] ?? {
    label: article.category,
    color: 'bg-sand-pale border-sand',
    text: 'text-charcoal-muted',
  }

  if (size === 'large') {
    return (
      <Link
        href={`/articles/${article.slug}`}
        className="group grid md:grid-cols-2 gap-0 overflow-hidden border border-sand-light/60 hover:border-sand hover:shadow-premium-sm transition-all duration-500"
      >
        {/* Photo */}
        <div className="photo-card relative h-64 md:h-auto min-h-[280px] overflow-hidden">
          <div
            className="photo-card-inner absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${article.heroImage}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
        </div>
        {/* Content */}
        <div className="flex flex-col justify-between p-8 md:p-10 bg-white">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className={`text-[10px] font-medium tracking-widest uppercase px-2.5 py-1 border ${cat.color} ${cat.text}`}>
                {cat.label}
              </span>
              <span className="text-[11px] text-charcoal-muted">{article.readTime} min read</span>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl text-ocean-dark font-medium leading-snug mb-4 group-hover:text-ocean transition-colors duration-300">
              {article.title}
            </h3>
            <p className="text-charcoal-muted text-[15px] leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
          </div>
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-sand-light/50">
            <span className="text-[11px] text-charcoal-muted tracking-wide">{article.publishedAt}</span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-ocean font-medium group-hover:gap-2.5 transition-all duration-300">
              Read article
              <ArrowUpRight size={13} strokeWidth={2} />
            </span>
          </div>
        </div>
      </Link>
    )
  }

  if (size === 'compact') {
    return (
      <Link
        href={`/articles/${article.slug}`}
        className="group flex gap-4 py-4 border-b border-sand-light/50 last:border-0 hover:bg-sand-pale/30 -mx-4 px-4 transition-colors duration-200"
      >
        <div className="photo-card relative w-16 h-16 shrink-0 overflow-hidden">
          <div
            className="photo-card-inner absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${article.heroImage}')` }}
          />
        </div>
        <div className="min-w-0">
          <span className={`text-[9px] font-medium tracking-widest uppercase ${cat.text} block mb-1`}>
            {cat.label}
          </span>
          <h4 className="font-serif text-[15px] text-ocean-dark font-medium leading-snug group-hover:text-ocean transition-colors line-clamp-2">
            {article.title}
          </h4>
          <span className="text-[11px] text-charcoal-muted mt-1 block">{article.readTime} min</span>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex flex-col overflow-hidden border border-sand-light/60 hover:border-sand hover:shadow-card-hover transition-all duration-400"
    >
      {/* Photo */}
      <div className="photo-card relative h-52 overflow-hidden">
        <div
          className="photo-card-inner absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${article.heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={`text-[9px] font-medium tracking-widest uppercase px-2.5 py-1 border backdrop-blur-sm ${cat.color} ${cat.text}`}>
            {cat.label}
          </span>
        </div>
      </div>
      {/* Content */}
      <div className="flex flex-col flex-1 p-6 bg-white">
        <h3 className="font-serif text-lg text-ocean-dark font-medium leading-snug mb-2.5 group-hover:text-ocean transition-colors duration-300">
          {article.title}
        </h3>
        <p className="text-charcoal-muted text-sm leading-relaxed line-clamp-2 flex-1 mb-4">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-sand-light/50">
          <span className="text-[11px] text-charcoal-muted">{article.publishedAt}</span>
          <span className="text-[11px] text-charcoal-muted">{article.readTime} min read</span>
        </div>
      </div>
    </Link>
  )
}
