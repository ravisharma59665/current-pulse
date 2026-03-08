"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Newsletter Signup</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Get headline digests, exam updates, and quiz reminders.</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!email.trim()) return;
          setSubmitted(true);
          setEmail("");
        }}
        className="mt-4 flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          className="w-full rounded-full border border-slate-300 px-4 py-2 text-sm outline-none focus:border-red-500 dark:border-slate-700 dark:bg-slate-950"
        />
        <button className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-400">Subscribe</button>
      </form>
      {submitted && <p className="mt-3 text-sm text-green-600 dark:text-green-400">Subscribed successfully.</p>}
    </div>
  );
}
