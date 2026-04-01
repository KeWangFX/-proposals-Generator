import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#f8fafc,white_35%)] px-6 py-12">
      <div className="w-full max-w-2xl rounded-[2.5rem] border border-white/80 bg-white/90 p-8 text-center shadow-[0_20px_70px_rgba(15,23,42,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
          Not found
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950">
          The proposal or page you requested does not exist.
        </h1>
        <p className="mt-4 text-base leading-7 text-zinc-600">
          Double-check the URL or head back to the dashboard to create a new proposal.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-950"
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
