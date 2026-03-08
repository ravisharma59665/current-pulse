"use client";

import { useMemo, useState } from "react";
import NewsCard from "@/components/NewsCard";
import SectionHeader from "@/components/SectionHeader";
import { newsArticles, trendingTopics, type ArticleCategory } from "@/data/content";

const categories: Array<ArticleCategory | "All"> = [
  "All",
  "National",
  "International",
  "Economy",
  "Science & Technology",
  "Environment",
  "Education",
  "Politics",
  "Sports"
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return newsArticles.filter((article) => {
      const byCategory = activeCategory === "All" || article.category === activeCategory;
      const byQuery = article.title.toLowerCase().includes(query.toLowerCase());
      return byCategory && byQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 md:px-8 md:py-10">
      <SectionHeader title="News" subtitle="National, international, economy, science, and more" />

      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
            className="w-full rounded-full border border-slate-300 px-4 py-2 text-sm outline-none focus:border-red-500 md:w-80 dark:border-slate-700 dark:bg-slate-950"
          />
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  activeCategory === category
                    ? "bg-red-500 text-white"
                    : "border border-slate-300 hover:border-red-500 hover:text-red-500 dark:border-slate-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[3fr_1fr]">
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Trending Posts</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {newsArticles.slice(0, 5).map((article) => (
                <li key={article.id} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{article.title}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Trending Topics</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {trendingTopics.map((topic) => (
                <span key={topic} className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold dark:border-slate-700">
                  #{topic}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
