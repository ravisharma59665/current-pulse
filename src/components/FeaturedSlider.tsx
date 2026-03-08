"use client";

import { useEffect, useState } from "react";
import type { Article } from "@/data/content";

export default function FeaturedSlider({ articles }: { articles: Article[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % articles.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [articles.length]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
      {articles.map((article, index) => (
        <div
          key={article.id}
          className={`absolute inset-0 transition-opacity duration-700 ${index === current ? "opacity-100" : "opacity-0"}`}
        >
          <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent" />
          <div className="absolute bottom-0 p-6 text-white md:p-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-red-300">{article.category}</p>
            <h3 className="max-w-2xl text-2xl font-bold md:text-4xl">{article.title}</h3>
            <p className="mt-3 max-w-xl text-sm text-slate-200 md:text-base">{article.excerpt}</p>
          </div>
        </div>
      ))}
      <div className="relative h-[360px] md:h-[420px]" />
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {articles.map((article, index) => (
          <button
            key={article.id}
            onClick={() => setCurrent(index)}
            className={`h-2.5 w-2.5 rounded-full transition ${current === index ? "bg-red-500" : "bg-white/60"}`}
            aria-label={`Show featured story ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
