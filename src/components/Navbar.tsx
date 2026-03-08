"use client";

import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  ["Home", "/"],
  ["News", "/news"],
  ["Current Affairs", "/current-affairs"],
  ["GK Questions", "/gk-questions"],
  ["Quiz", "/quiz"],
  ["Exam Prep", "/exam-prep"],
  ["About", "/about"],
  ["Contact", "/contact"]
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Current <span className="text-red-500">Pulse</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-700 dark:text-slate-300 lg:flex">
          {links.map(([label, href]) => (
            <Link key={label} href={href} className="transition hover:text-red-500">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <form onSubmit={handleSearch} className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search news, GK, quizzes..."
              className="w-64 rounded-full border border-slate-300 bg-white py-2 pl-9 pr-4 text-sm outline-none transition focus:border-red-500 dark:border-slate-700 dark:bg-slate-900"
              aria-label="Global search"
            />
          </form>
          <ThemeToggle />
        </div>

        <button
          className="inline-flex rounded-md border border-slate-300 p-2 lg:hidden dark:border-slate-700"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle mobile menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 px-4 py-4 lg:hidden dark:border-slate-800">
          <form onSubmit={handleSearch} className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search everything"
              className="w-full rounded-full border border-slate-300 bg-white py-2 pl-9 pr-4 text-sm outline-none transition focus:border-red-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </form>
          <div className="mt-4 flex items-center justify-between">
            <ThemeToggle />
          </div>
          <nav className="mt-4 grid gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            {links.map(([label, href]) => (
              <Link key={label} href={href} onClick={() => setOpen(false)} className="transition hover:text-red-500">
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

