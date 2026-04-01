import type { ReactNode } from "react";
import Link from "next/link";

type AppShellProps = {
  heading: string;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function AppShell({
  heading,
  eyebrow,
  description,
  actions,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#f8fafc,white_38%)]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="text-sm font-semibold tracking-[0.24em] text-zinc-950">
          LEFTCLICK
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-zinc-500 md:flex">
          <Link href="/dashboard" className="transition hover:text-zinc-950">
            Dashboard
          </Link>
          <Link href="/dashboard/new" className="transition hover:text-zinc-950">
            New proposal
          </Link>
          <Link href="/login" className="transition hover:text-zinc-950">
            Sign in
          </Link>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-16 lg:px-10">
        <section className="flex flex-col gap-5 rounded-[2rem] border border-white/80 bg-white/85 px-8 py-10 shadow-[0_20px_70px_rgba(15,23,42,0.06)] backdrop-blur xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl space-y-4">
            {eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              {heading}
            </h1>
            {description ? (
              <p className="max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 gap-3">{actions}</div> : null}
        </section>

        {children}
      </main>
    </div>
  );
}
