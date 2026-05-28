import ArticleCard from './ArticleCard'
import type { Article } from '@/lib/articles'

export default function RelatedArticles({ articles }: { articles: Article[] }) {
  if (!articles.length) return null

  return (
    <section className="border-t border-sand-light/60 pt-16 mt-16">
      <p className="text-[10px] text-sage tracking-ultra uppercase mb-8">Continue Reading</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  )
}
