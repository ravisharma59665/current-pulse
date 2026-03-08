import Link from "next/link";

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

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200 dark:border-slate-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="text-xl font-bold">Current Pulse</h3>
          <p className="mt-3 text-sm text-slate-400">Your Daily Dose of News and Knowledge.</p>
          <p className="mt-4 text-xs text-slate-500">Fast, exam-focused, and reader-first journalism with daily updates.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Quick Links</h4>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {links.map(([label, href]) => (
              <li key={label}>
                <Link href={href} className="transition hover:text-red-400">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Legal</h4>
          <div className="mt-3 space-y-2 text-sm">
            <Link href="#" className="block transition hover:text-red-400">Privacy Policy</Link>
            <Link href="#" className="block transition hover:text-red-400">Terms & Conditions</Link>
            <Link href="#" className="block transition hover:text-red-400">Disclaimer</Link>
          </div>
          <div className="mt-5 flex gap-3 text-sm">
            <a href="#" className="rounded-full border border-slate-700 px-3 py-1 transition hover:border-red-400">X</a>
            <a href="#" className="rounded-full border border-slate-700 px-3 py-1 transition hover:border-red-400">LinkedIn</a>
            <a href="#" className="rounded-full border border-slate-700 px-3 py-1 transition hover:border-red-400">YouTube</a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500 md:px-8">
        Copyright © {new Date().getFullYear()} Current Pulse. All rights reserved.
      </div>
    </footer>
  );
}
