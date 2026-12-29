import { ArrowUpRightIcon } from "lucide-react";

import { Link } from "@/lib/navigation";

import type { InsightArticle } from "../types";
import { MarketingImage } from "./marketing-image";

interface InsightCardProps {
  article: InsightArticle;
  href: string;
}

/** Blog / insight card: image on top, text below, the whole card is one link. */
export function InsightCard({ article, href }: InsightCardProps) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand-50">
        <MarketingImage
          src={article.imageSrc}
          alt={article.imageAlt}
          loading="lazy"
          className="scale-[1.02] transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-brand-800 backdrop-blur-sm">
          {article.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[13px] text-gray-500">
          <time>{article.date}</time>
          <span aria-hidden="true" className="mx-1.5 text-gray-300">
            ·
          </span>
          {article.readTime}
        </p>
        <h3 className="mt-2 line-clamp-2 text-lg leading-snug font-bold tracking-tight text-gray-900 transition-colors group-hover:text-brand-700 sm:text-xl">
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/60"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-gray-600">{article.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          Read article
          <ArrowUpRightIcon
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </article>
  );
}
