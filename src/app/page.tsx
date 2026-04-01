import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#f8fafc,white_35%)]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <p className="text-sm font-semibold tracking-[0.24em] text-zinc-950">
          LEFTCLICK
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-full border border-zinc-200 bg-white px-5 py-2 text-sm font-medium text-zinc-900"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="rounded-full bg-zinc-950 px-5 py-2 text-sm font-medium text-white"
          >
            Open dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-16 lg:px-10">
        <section className="grid gap-8 overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/90 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)] lg:grid-cols-[1fr_0.9fr] lg:p-12">
          <div className="flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Proposal platform MVP
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl">
                Generate premium proposals, then close them on a single client URL.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-zinc-600">
                This MVP pairs an Apple-inspired workspace with a document-first
                proposal experience based on your reference layout. Users sign in,
                generate a proposal, share a public link, collect a signature, and
                complete payment.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard/new"
                className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white"
              >
                Create proposal
              </Link>
              <Link
                href="/p/demo-leftclick-proposal"
                className="rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-medium text-zinc-900"
              >
                View public example
              </Link>
            </div>
          </div>

          <div className="relative min-h-[460px] overflow-hidden rounded-[2rem] border border-zinc-200 bg-[#ece8e1]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.95),transparent_35%),linear-gradient(180deg,#ece8e1_0%,#f2efe9_48%,#d9e4ea_100%)]" />
            <div className="absolute left-8 top-8 text-lg font-semibold tracking-[0.15em] text-zinc-950">
              LEFTCLICK
            </div>
            <div className="absolute left-8 top-28 space-y-3">
              <div className="inline-flex bg-[#efe277] px-3 py-2">
                <p className="font-serif-display text-5xl leading-none text-black sm:text-6xl">
                  [Client.Company]
                </p>
              </div>
              <div className="inline-flex bg-[#efe277] px-2 py-1 text-xl text-zinc-800">
                [Personalization.Project.Title]
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(180deg,rgba(232,238,244,0.3)_0%,rgba(219,232,238,0.92)_100%)]">
              <div className="absolute bottom-12 left-8 h-16 w-28 rounded-2xl bg-white/85 shadow-lg shadow-slate-300/20" />
              <div className="absolute bottom-16 left-36 h-28 w-40 rounded-[1.75rem] bg-white/80 shadow-lg shadow-slate-300/30" />
              <div className="absolute bottom-6 right-10 h-24 w-44 rounded-[1.75rem] bg-white/75 shadow-lg shadow-cyan-100/30" />
              <div className="absolute right-24 top-10 h-16 w-24 rounded-2xl bg-white/80 shadow-lg shadow-slate-300/20" />
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {[
            "Structured JSON generation aligned to the provided proposal layout.",
            "Public proposal pages that feel like premium editorial documents, not dashboards.",
            "A single closeout flow with signature capture and Stripe checkout.",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[1.75rem] border border-white/70 bg-white/85 p-6 text-sm leading-7 text-zinc-700 shadow-[0_20px_70px_rgba(15,23,42,0.04)]"
            >
              {item}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
