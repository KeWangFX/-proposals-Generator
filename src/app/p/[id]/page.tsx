import Link from "next/link";
import { notFound } from "next/navigation";

import { ProposalDocument } from "@/components/proposal-document";
import { SignaturePanel } from "@/components/signature-panel";
import { StatusBadge } from "@/components/status-badge";
import { getPublicProposal } from "@/lib/proposals";

export default async function ProposalPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const proposal = await getPublicProposal(id);

  if (!proposal) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#efede8]">
      <header className="sticky top-0 z-20 border-b border-zinc-200/80 bg-[#efede8]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-[0.24em] text-zinc-950">
              LEFTCLICK
            </p>
            <p className="text-sm text-zinc-500">
              Proposal for {proposal.clientCompany}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={proposal.status} />
            <Link
              href="/"
              className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-950"
            >
              Home
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-6 lg:grid-cols-[1fr_360px] lg:px-10 lg:py-8">
        <ProposalDocument proposal={proposal} />
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SignaturePanel
            proposalId={proposal.id}
            status={proposal.status}
            signerName={proposal.signerName}
            signerEmail={proposal.signerEmail}
          />
        </div>
      </main>
    </div>
  );
}
