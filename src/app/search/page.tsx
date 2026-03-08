import SectionHeader from "@/components/SectionHeader";
import { gkQuestions, newsArticles, quizQuestions } from "@/data/content";

type Params = {
  searchParams: {
    q?: string;
  };
};

export default function SearchPage({ searchParams }: Params) {
  const query = searchParams.q?.trim().toLowerCase() ?? "";

  const news = newsArticles.filter(
    (item) => item.title.toLowerCase().includes(query) || item.excerpt.toLowerCase().includes(query)
  );
  const gk = gkQuestions.filter(
    (item) => item.question.toLowerCase().includes(query) || item.answer.toLowerCase().includes(query)
  );
  const quizzes = quizQuestions.filter((item) => item.question.toLowerCase().includes(query));

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-8 md:py-10">
      <SectionHeader title="Search" subtitle="Global search across news, GK questions, and quizzes" />

      {!query ? (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          Enter a search term from the navigation bar to see results.
        </p>
      ) : (
        <>
          <p className="text-sm text-slate-600 dark:text-slate-400">Showing results for: <strong>{query}</strong></p>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">News & Articles ({news.length})</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {news.map((item) => (
                <li key={item.id} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{item.title}</li>
              ))}
              {news.length === 0 && <li>No matching news articles.</li>}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">GK Questions ({gk.length})</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {gk.map((item) => (
                <li key={item.id} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{item.question}</li>
              ))}
              {gk.length === 0 && <li>No matching GK questions.</li>}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quizzes ({quizzes.length})</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {quizzes.map((item) => (
                <li key={item.id} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">{item.question}</li>
              ))}
              {quizzes.length === 0 && <li>No matching quiz questions.</li>}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
