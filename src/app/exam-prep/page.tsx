import SectionHeader from "@/components/SectionHeader";
import { examPrep } from "@/data/content";

function PrepSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
      <ul className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
        {items.map((item) => (
          <li key={item} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function ExamPrepPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 md:px-8 md:py-10">
      <SectionHeader title="Exam Preparation" subtitle="Focused resources for competitive exam aspirants" />
      <div className="grid gap-6 md:grid-cols-2">
        <PrepSection title="Important Questions" items={examPrep.importantQuestions} />
        <PrepSection title="One-liners" items={examPrep.oneLiners} />
        <PrepSection title="Practice Sets" items={examPrep.practiceSets} />
        <PrepSection title="Previous Year Questions" items={examPrep.previousYear} />
      </div>
    </div>
  );
}
