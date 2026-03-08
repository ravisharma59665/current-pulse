"use client";

import SectionHeader from "@/components/SectionHeader";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 md:px-8 md:py-10">
      <SectionHeader title="Contact" subtitle="Reach out for feedback, partnerships, or support" />

      <form
        name="contact"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={() => setSent(true)}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p className="hidden">
          <label>
            Do not fill this out if you are human: <input name="bot-field" />
          </label>
        </p>

        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold">Name</label>
          <input id="name" name="name" required className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-red-500 dark:border-slate-700 dark:bg-slate-950" />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email</label>
          <input id="email" name="email" type="email" required className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-red-500 dark:border-slate-700 dark:bg-slate-950" />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-semibold">Message</label>
          <textarea id="message" name="message" rows={5} required className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-red-500 dark:border-slate-700 dark:bg-slate-950" />
        </div>

        <button type="submit" className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-400">
          Submit
        </button>

        {sent && <p className="text-sm text-green-600 dark:text-green-400">Message sent successfully.</p>}
      </form>
    </div>
  );
}
