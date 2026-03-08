import Hero from "@/components/Hero";
import FeaturedSlider from "@/components/FeaturedSlider";
import SectionHeader from "@/components/SectionHeader";
import NewsCard from "@/components/NewsCard";
import QuizWidget from "@/components/QuizWidget";
import NewsletterForm from "@/components/NewsletterForm";
import { currentAffairs, gkQuestions, newsArticles, quizQuestions, trendingTopics } from "@/data/content";
import Link from "next/link";

export default function HomePage() {
  const featured = newsArticles.slice(0, 4);
  const latest = newsArticles.slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 md:px-8 md:py-10">
      <Hero />

      <section className="fade-in">
        <SectionHeader title="Featured News" subtitle="Top headlines that matter today" />
        <FeaturedSlider articles={featured} />
      </section>

      <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <SectionHeader title="Latest News" subtitle="Fresh updates across core categories" />
          <div className="grid gap-5 md:grid-cols-2">
            {latest.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Today&apos;s Current Affairs</h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
              {currentAffairs.daily.map((item) => (
                <li key={item} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Daily GK Question</h3>
            <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-200">{gkQuestions[0].question}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Answer: {gkQuestions[0].answer}</p>
            <Link href="/gk-questions" className="mt-4 inline-block text-sm font-semibold text-red-500 hover:text-red-400">
              Practice more GK questions
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Trending Topics</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {trendingTopics.map((topic) => (
                <span key={topic} className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold dark:border-slate-700">
                  #{topic}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section>
        <SectionHeader title="Quiz of the Day" subtitle="Interactive MCQs for quick revision" />
        <QuizWidget questions={quizQuestions} />
      </section>

      <section>
        <NewsletterForm />
      </section>
    </div>
  );
}
