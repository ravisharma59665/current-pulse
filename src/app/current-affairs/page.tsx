import SectionHeader from "@/components/SectionHeader";
import { currentAffairs } from "@/data/content";

export default function CurrentAffairsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-8 md:py-10">
      <SectionHeader title="Current Affairs" subtitle="Daily, weekly, and monthly exam-focused updates" />

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Daily Current Affairs</h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
            {currentAffairs.daily.map((item) => (
              <li key={item} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Weekly Current Affairs</h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
            {currentAffairs.weekly.map((item) => (
              <li key={item} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Monthly Current Affairs</h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
            {currentAffairs.monthly.map((item) => (
              <li key={item} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">PDF Downloads</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Download curated revision files in PDF format.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="#" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:border-red-500 hover:text-red-500 dark:border-slate-700">Daily PDF</a>
          <a href="#" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:border-red-500 hover:text-red-500 dark:border-slate-700">Weekly PDF</a>
          <a href="#" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:border-red-500 hover:text-red-500 dark:border-slate-700">Monthly PDF</a>
        </div>
      </section>
    </div>
  );
}
