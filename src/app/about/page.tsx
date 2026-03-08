import SectionHeader from "@/components/SectionHeader";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 md:px-8 md:py-10">
      <SectionHeader title="About Current Pulse" subtitle="Our mission and what readers can expect" />
      <section className="rounded-2xl border border-slate-200 bg-white p-6 leading-relaxed dark:border-slate-800 dark:bg-slate-900">
        <p className="text-slate-700 dark:text-slate-300">
          Current Pulse is a modern digital platform built for readers, students, and exam aspirants who need trustworthy
          daily updates in a clear and practical format. We focus on high-impact headlines, current affairs explainers,
          general knowledge content, and interactive revision tools.
        </p>
        <p className="mt-4 text-slate-700 dark:text-slate-300">
          You can expect category-wise news coverage, daily and monthly current affairs summaries, GK practice banks,
          exam preparation resources, and MCQ quizzes designed for fast learning. Our goal is to make quality news and
          knowledge resources accessible, readable, and useful every day.
        </p>
      </section>
    </div>
  );
}
