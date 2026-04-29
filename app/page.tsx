
export default function Home() {
  return (
    <main className="min-h-screen bg-[#050607] text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-20">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            FlowLabs
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Trade With Clarity. Execute With Discipline.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            FlowLabs helps developing traders build better execution through
            structured journaling, review systems, and trader-focused tools like
            FlowLedgr.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://app.flowlabspro.com"
              className="rounded-full bg-cyan-400 px-6 py-3 text-center font-semibold text-black transition hover:bg-cyan-300"
            >
              Start With FlowLedgr
            </a>

            <a
              href="#ecosystem"
              className="rounded-full border border-white/15 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
            >
              Explore FlowLabs
            </a>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-3xl font-bold md:text-5xl">
          The Trading Improvement Lab
        </h2>

        <p className="mt-4 max-w-2xl text-zinc-300">
          FlowLabs is built around tools, systems, and community designed to
          help traders review better, execute cleaner, and improve faster.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="text-xl font-semibold">FlowLedgr</h3>
            <p className="mt-3 text-zinc-400">
              A trading journal and review workspace for tracking setups,
              performance, and execution quality.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="text-xl font-semibold">Community</h3>
            <p className="mt-3 text-zinc-400">
              A focused environment for traders to stay accountable, share
              lessons, and sharpen their process.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="text-xl font-semibold">Newsletter</h3>
            <p className="mt-3 text-zinc-400">
              Monthly market notes, execution lessons, product updates, and
              FlowLabs insights.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}