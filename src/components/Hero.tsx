export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-10 text-white dark:border-slate-800">
      <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-red-500/20 blur-3xl" />
      <div className="absolute -bottom-16 left-20 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="relative z-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-300">Current Pulse</p>
        <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">Your Daily Dose of News and Knowledge.</h1>
        <p className="mt-5 text-sm text-slate-200 md:text-base">
          Stay ahead with fast, factual coverage of national and global headlines, current affairs digests, and exam-ready GK resources.
        </p>
      </div>
    </section>
  );
}
