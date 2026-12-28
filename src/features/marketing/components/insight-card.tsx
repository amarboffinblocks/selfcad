import type { InsightArticle } from "../types";
import { MarketingImage } from "./marketing-image";

interface InsightCardProps {
  article: InsightArticle;
}

/** Blog / insight card. */
export function InsightCard({ article }: InsightCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-xs transition-[box-shadow,border-color] hover:border-brand-200 hover:shadow-md sm:p-6">
      <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-brand-900">
        <MarketingImage
          src={article.imageSrc}
          alt={article.imageAlt}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-brand-700 px-3 py-1 text-xs font-medium text-white shadow-xs">
          {article.category}
        </span>
      </div>
      <p className="mb-2.5 text-xs font-medium tracking-wider text-gray-400 uppercase">
        {article.date} • {article.readTime}
      </p>
      <h3 className="mb-3 text-lg leading-snug font-bold tracking-tight text-gray-900 transition-colors group-hover:text-brand-700 sm:text-xl">
        {article.title}
      </h3>
      <p className="line-clamp-2 text-sm leading-relaxed text-gray-600">{article.excerpt}</p>
    </article>
  );
}
