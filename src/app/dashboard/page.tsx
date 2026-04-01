import Link from "next/link";

import { logoutAction } from "@/app/actions/auth";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { requireUser } from "@/lib/auth";
import { listProposalsByUser } from "@/lib/proposals";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  const proposals = await listProposalsByUser(user.id);

  return (
    <AppShell
      eyebrow={user.source === "demo" ? "Dashboard / Demo mode" : "Dashboard"}
      heading={`Proposal workspace for ${user.fullName}`}
      description="Create new proposals, monitor commercial status, and open the public client page for review."
      actions={
        <>
          <Link
            href="/dashboard/new"
            className="inline-flex items-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white"
          >
            New proposal
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-950"
            >
              Sign out
            </button>
          </form>
        </>
      }
    >
      <section className="grid gap-5 lg:grid-cols-3">
        {[
          "Document-first proposal design based on the reference layout.",
          "AI content generation with schema validation and safe fallback output.",
          "Client close flow with signature capture and Stripe checkout.",
        ].map((item) => (
          <div
            key={item}
            className="rounded-[1.75rem] border border-white/70 bg-white/85 p-6 text-sm leading-7 text-zinc-700 shadow-[0_20px_70px_rgba(15,23,42,0.04)]"
          >
            {item}
          </div>
        ))}
      </section>

      <section className="rounded-[2rem] border border-zinc-200 bg-white/90 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
              Proposals
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
              Current pipeline
            </h2>
          </div>
          <p className="text-sm text-zinc-500">
            {proposals.length} proposal{proposals.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="mt-6 grid gap-4">
          {proposals.map((proposal) => (
            <div
              key={proposal.id}
              className="grid gap-5 rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-5 lg:grid-cols-[1fr_auto]"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={proposal.status} />
                  <p className="text-sm text-zinc-500">
                    Updated {formatDate(proposal.updatedAt)}
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
                    {proposal.clientCompany}
                  </h3>
                  <p className="mt-1 text-base text-zinc-600">
                    {proposal.projectTitle}
                  </p>
                </div>
                <p className="max-w-3xl text-sm leading-7 text-zinc-600">
                  {proposal.briefDescription}
                </p>
              </div>

              <div className="flex min-w-[220px] flex-col gap-3">
                <div className="rounded-[1.5rem] border border-zinc-200 bg-white px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
                    Total
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
                    {formatCurrency(proposal.totalAmount)}
                  </p>
                </div>
                <Link
                  href={`/p/${proposal.id}`}
                  className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white"
                >
                  Open proposal
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
