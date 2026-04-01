import Link from "next/link";
import { notFound } from "next/navigation";

import { SuccessConfetti } from "@/components/success-confetti";
import { markProposalPaid, getProposalById } from "@/lib/proposals";
import { formatCurrency } from "@/lib/utils";

export default async function ProposalSuccessPage(
  props: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  },
) {
  const { id } = await props.params;
  const query = await props.searchParams;
  const sessionId =
    typeof query.session_id === "string" ? query.session_id : null;
  const demoMode = query.demo === "1";

  let proposal = await getProposalById(id);

  if (!proposal) {
    notFound();
  }

  if (proposal.status !== "paid" && (sessionId || demoMode)) {
    proposal = await markProposalPaid(id, sessionId);
  }

  if (!proposal) {
    notFound();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#f8fafc,white_35%)] px-6 py-12">
      <SuccessConfetti />
      <div className="w-full max-w-3xl rounded-[2.5rem] border border-white/80 bg-white/90 p-8 text-center shadow-[0_20px_80px_rgba(15,23,42,0.08)] lg:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
          Payment received
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-zinc-950">
          {proposal.clientCompany} is fully approved.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-600">
          The proposal has been signed and the total payment of{" "}
          {formatCurrency(proposal.totalAmount)} has been recorded. This is the
          clean post-checkout state for the engagement.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
              Project
            </p>
            <p className="mt-2 text-lg font-semibold text-zinc-950">
              {proposal.projectTitle}
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
              Status
            </p>
            <p className="mt-2 text-lg font-semibold text-zinc-950">Paid</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={`/p/${proposal.id}`}
            className="rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-950"
          >
            Back to proposal
          </Link>
          <Link
            href="/dashboard"
            className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white"
          >
            Open dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
