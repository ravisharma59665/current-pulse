"use client";

import { useState } from "react";
import type { GKCategory, GKItem } from "@/data/content";

const categories: Array<GKCategory | "All"> = ["All", "History", "Geography", "Polity", "Science", "Economy", "Static GK"];

export default function GKList({ items }: { items: GKItem[] }) {
  const [active, setActive] = useState<GKCategory | "All">("All");
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const filtered = active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              active === category
                ? "bg-red-500 text-white"
                : "border border-slate-300 hover:border-red-500 hover:text-red-500 dark:border-slate-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filtered.map((item) => (
          <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase tracking-wide text-red-500">{item.category}</p>
            <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{item.question}</h3>
            <button
              onClick={() => setRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
              className="mt-3 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-500 dark:bg-red-500"
            >
              {revealed[item.id] ? "Hide Answer" : "Reveal Answer"}
            </button>
            {revealed[item.id] && <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">{item.answer}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
