import type { Article } from "@/data/content";

export default function NewsCard({ article }: { article: Article }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
          <span className="text-red-500">{article.category}</span>
          <span className="text-slate-500 dark:text-slate-400">{article.date}</span>
        </div>
        <h3 className="line-clamp-2 text-lg font-bold leading-snug text-slate-900 dark:text-white">{article.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">{article.excerpt}</p>
        <div className="flex items-center justify-between pt-1">
          <button className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-500 dark:bg-red-500 dark:hover:bg-red-400">
            Read More
          </button>
          <div className="flex gap-2 text-xs">
            <a
              className="rounded-full border border-slate-300 px-2 py-1 transition hover:border-red-500 hover:text-red-500 dark:border-slate-700"
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
              target="_blank"
              rel="noreferrer"
            >
              Share
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
