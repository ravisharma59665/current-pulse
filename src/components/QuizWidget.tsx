"use client";

import { useMemo, useState } from "react";
import type { QuizQuestion } from "@/data/content";

type QuizCategory = QuizQuestion["category"];

export default function QuizWidget({ questions }: { questions: QuizQuestion[] }) {
  const [category, setCategory] = useState<QuizCategory | "All">("All");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const filtered = useMemo(
    () => (category === "All" ? questions : questions.filter((question) => question.category === category)),
    [category, questions]
  );

  const current = filtered[index];

  const next = () => {
    if (!current || selected === null) return;
    if (selected === current.answerIndex) setScore((prev) => prev + 1);

    if (index === filtered.length - 1) {
      setSubmitted(true);
      return;
    }

    setIndex((prev) => prev + 1);
    setSelected(null);
  };

  const reset = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setSubmitted(false);
  };

  const categories: Array<QuizCategory | "All"> = ["All", "Daily Quiz", "Weekly Quiz", "Current Affairs Quiz", "GK Quiz"];

  if (!current && !submitted) {
    return <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">No quiz available.</div>;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => {
              setCategory(item);
              reset();
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              category === item
                ? "bg-red-500 text-white"
                : "border border-slate-300 text-slate-700 hover:border-red-500 hover:text-red-500 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {submitted ? (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Quiz Completed</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Your score: {score} / {filtered.length}
          </p>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {filtered.map((item) => (
              <li key={item.id} className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                <p className="font-semibold">{item.question}</p>
                <p className="mt-1 text-xs text-green-600 dark:text-green-400">Answer: {item.options[item.answerIndex]}</p>
              </li>
            ))}
          </ul>
          <button onClick={reset} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-red-500">
            Retry
          </button>
        </div>
      ) : (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-red-500">{current.category}</p>
          <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{current.question}</h3>
          <div className="mt-4 grid gap-2">
            {current.options.map((option, optionIndex) => (
              <button
                key={option}
                onClick={() => setSelected(optionIndex)}
                className={`rounded-lg border px-4 py-2 text-left text-sm transition ${
                  selected === optionIndex
                    ? "border-red-500 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-200"
                    : "border-slate-300 hover:border-red-500 dark:border-slate-700"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            onClick={next}
            disabled={selected === null}
            className="mt-5 rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {index === filtered.length - 1 ? "Submit Quiz" : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
}
