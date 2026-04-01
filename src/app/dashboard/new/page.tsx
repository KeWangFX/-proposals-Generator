import Link from "next/link";

import { AppShell } from "@/components/app-shell";
import { ProposalCreator } from "@/components/proposal-creator";
import { requireUser } from "@/lib/auth";
import { features } from "@/lib/env";

export default async function NewProposalPage() {
  await requireUser();

  return (
    <AppShell
      eyebrow="Dashboard / New proposal"
      heading="Create a new proposal"
      description="Capture the core commercial inputs, then generate a premium proposal page aligned to the supplied template."
      actions={
        <Link
          href="/dashboard"
          className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-950"
        >
          Back to dashboard
        </Link>
      }
    >
      <section className="grid gap-5 lg:grid-cols-[0.68fr_1fr]">
        <div className="rounded-[2rem] border border-zinc-200 bg-white/90 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
            Generation notes
          </p>
          <div className="mt-5 space-y-4 text-sm leading-7 text-zinc-600">
            <p>
              The AI fills only the structured narrative sections. Trust blocks,
              team bios, and contract framing stay controlled for V1.
            </p>
            <p>
              Proposal output is validated against a schema before it is saved, so
              layout fidelity stays predictable.
            </p>
            <p>
              {features.anthropic
                ? "Anthropic is configured, so generation uses the live model first."
                : "Anthropic is not configured, so generation falls back to a deterministic local content strategy."}
            </p>
          </div>
        </div>

        <ProposalCreator />
      </section>
    </AppShell>
  );
}
