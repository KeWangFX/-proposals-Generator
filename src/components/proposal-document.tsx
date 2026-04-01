import {
  contractClauses,
  teamMembers,
  trustCards,
  whyThatMattersPoints,
} from "@/lib/constants";
import type { Proposal } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

function SectionHeading({
  lead,
  accent,
}: {
  lead: string;
  accent: string;
}) {
  return (
    <h2 className="font-serif-display text-5xl leading-none tracking-tight text-zinc-950 sm:text-6xl">
      <span className="font-semibold">{lead} </span>
      <span className="font-normal">{accent}</span>
    </h2>
  );
}

export function ProposalDocument({ proposal }: { proposal: Proposal }) {
  return (
    <article className="overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-[#f6f3ee] shadow-[0_30px_100px_rgba(15,23,42,0.12)]">
      <section className="border-b border-zinc-200 bg-[#ece8e1]">
        <div className="mx-auto grid min-h-[80vh] max-w-7xl gap-10 px-8 py-10 sm:px-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:py-16">
          <div className="flex flex-col justify-between gap-12">
            <div className="space-y-8">
              <p className="text-lg font-semibold tracking-[0.15em] text-zinc-950">
                LEFTCLICK
              </p>
              <div className="space-y-5">
                <div className="inline-flex bg-[#efe277] px-3 py-2">
                  <h1 className="font-serif-display text-5xl leading-[0.95] tracking-tight text-black sm:text-7xl">
                    [{proposal.clientCompany}]
                  </h1>
                </div>
                <div className="inline-flex bg-[#efe277] px-2 py-1">
                  <p className="text-lg text-zinc-800 sm:text-2xl">
                    {proposal.projectTitle}
                  </p>
                </div>
                <div className="inline-flex bg-[#efe277] px-2 py-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-zinc-700">
                    {proposal.aiContent.coverFooter}
                  </p>
                </div>
              </div>
            </div>

            <p className="max-w-xl text-base leading-7 text-zinc-600">
              A premium, web-native proposal designed to be reviewed, signed, and
              paid without leaving the page.
            </p>
          </div>

          <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(180deg,#f8fbff_0%,#e6eaf5_40%,#d7e2ea_100%)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.96),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(120,197,255,0.25),transparent_25%)]" />
            <div className="absolute left-8 top-10 h-14 w-48 rounded-2xl bg-white/80 shadow-lg shadow-slate-300/20" />
            <div className="absolute left-20 top-28 h-28 w-40 rounded-[1.75rem] bg-white/70 shadow-lg shadow-slate-300/30" />
            <div className="absolute bottom-16 left-8 h-16 w-24 rounded-2xl bg-white/80 shadow-lg shadow-slate-300/20" />
            <div className="absolute right-10 top-14 h-24 w-36 rounded-[1.75rem] bg-white/70 shadow-lg shadow-slate-300/25" />
            <div className="absolute bottom-10 right-8 h-24 w-44 rounded-[1.75rem] bg-white/80 shadow-lg shadow-cyan-200/30" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/50 to-transparent" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-b border-zinc-200 px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1fr]">
          <div className="space-y-8">
            <SectionHeading lead="YOUR" accent="problem areas." />
            <div className="max-w-xl space-y-6">
              <p className="text-lg leading-8 text-zinc-700">
                {proposal.aiContent.problemIntro}
              </p>
              <div className="h-px w-full max-w-md bg-zinc-400" />
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {proposal.aiContent.problems.map((problem) => (
              <div key={problem.number} className="space-y-3">
                <p className="font-serif-display text-6xl leading-none text-zinc-950">
                  {String(problem.number).padStart(2, "0")}
                </p>
                <div className="inline bg-[#efe277] px-1 text-sm text-zinc-800">
                  {problem.title}
                </div>
                <p className="max-w-sm text-base leading-7 text-zinc-600">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-b border-zinc-200 px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1fr]">
          <div className="space-y-8">
            <SectionHeading lead="YOUR" accent="solution." />
            <div className="max-w-xl space-y-6">
              <p className="text-lg leading-8 text-zinc-700">
                {proposal.aiContent.solutionIntro}
              </p>
              <div className="h-px w-full max-w-md bg-zinc-400" />
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {proposal.aiContent.solutions.map((solution) => (
              <div key={solution.number} className="space-y-3">
                <p className="font-serif-display text-6xl leading-none text-zinc-950">
                  {String(solution.number).padStart(2, "0")}
                </p>
                <div className="inline bg-[#efe277] px-1 text-sm text-zinc-800">
                  {solution.title}
                </div>
                <p className="max-w-sm text-base leading-7 text-zinc-600">
                  {solution.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-b border-zinc-200 px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1fr]">
          <div className="space-y-6">
            <SectionHeading lead="WHY" accent="us?" />
            <p className="max-w-xl text-lg leading-8 text-zinc-700">
              {proposal.aiContent.whyUsBridge}
            </p>
            <p className="text-xl font-medium text-zinc-950">
              Why that matters to you:
            </p>
            <ul className="space-y-4 text-base leading-7 text-zinc-600">
              {whyThatMattersPoints.map((point) => (
                <li key={point} className="rounded-3xl border border-zinc-200 bg-white/70 px-5 py-4">
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {trustCards.map((card) => (
              <div
                key={card.title}
                className="rounded-[1.75rem] border border-zinc-200 bg-white/80 p-6"
              >
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-b border-zinc-200 px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.55fr_1fr]">
          <div className="space-y-4">
            <SectionHeading lead="OUR" accent="team." />
            <p className="max-w-lg text-lg leading-8 text-zinc-700">
              Two operators focused on translating strategy into practical systems,
              client-ready communication, and fast implementation.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="rounded-[1.75rem] border border-zinc-200 bg-white/75 p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  {member.role}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-zinc-950">
                  {member.name}
                </h3>
                <p className="mt-4 text-sm leading-7 text-zinc-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-b border-zinc-200 px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="space-y-10">
          <div className="max-w-2xl space-y-4">
            <SectionHeading lead="WHAT" accent="working with us looks like." />
            <p className="text-lg leading-8 text-zinc-700">
              A six-step working model designed to make the engagement clear, easy
              to approve, and predictable to deliver.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {proposal.aiContent.scopeSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-[1.75rem] border border-zinc-200 bg-white/80 p-6"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  Step {step.step}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-zinc-950">
                  {step.title}
                </h3>
                <div className="mt-5 space-y-4 text-sm leading-7 text-zinc-600">
                  <p>
                    <span className="font-medium text-zinc-950">What happens:</span>{" "}
                    {step.whatHappens}
                  </p>
                  <p>
                    <span className="font-medium text-zinc-950">Why it matters:</span>{" "}
                    {step.whyItMatters}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-b border-zinc-200 px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.62fr_1fr]">
          <div className="space-y-5">
            <SectionHeading lead="WHAT" accent="you're investing." />
            <p className="text-lg leading-8 text-zinc-700">
              {proposal.aiContent.pricingIntro}
            </p>
          </div>
          <div className="space-y-4">
            {proposal.pricing.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-[1.75rem] border border-zinc-200 bg-white/85 px-6 py-5"
              >
                <p className="text-base font-medium text-zinc-700">{item.label}</p>
                <p className="text-2xl font-semibold tracking-tight text-zinc-950">
                  {formatCurrency(item.amount)}
                </p>
              </div>
            ))}
            <div className="flex items-center justify-between rounded-[1.75rem] bg-zinc-950 px-6 py-5 text-white">
              <p className="text-base font-medium text-white/75">Total investment</p>
              <p className="text-2xl font-semibold tracking-tight">
                {formatCurrency(proposal.totalAmount)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-b border-zinc-200 px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="space-y-8">
          <div className="max-w-2xl space-y-4">
            <SectionHeading lead="YOUR" accent="contract." />
            <p className="text-lg leading-8 text-zinc-700">
              The agreement below is intentionally concise and can be adapted
              further during implementation. For V1, variables are substituted
              directly from the proposal record.
            </p>
          </div>
          <div className="rounded-[2rem] border border-zinc-200 bg-white/80 p-8">
            <div className="space-y-4 text-base leading-8 text-zinc-700">
              {contractClauses.map((clause) => (
                <p key={clause}>
                  {clause.replaceAll("{clientCompany}", proposal.clientCompany)}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1fr]">
          <div className="space-y-4">
            <SectionHeading lead="SIGNATURE" accent="and payment." />
            <p className="text-lg leading-8 text-zinc-700">
              Once the proposal is approved, the client can sign directly on the
              page and complete payment in the next step.
            </p>
          </div>
          <div className="rounded-[2rem] border border-zinc-200 bg-white/80 p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-zinc-200 bg-zinc-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  Status
                </p>
                <p className="mt-3 text-2xl font-semibold capitalize text-zinc-950">
                  {proposal.status}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-zinc-200 bg-zinc-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  Signed at
                </p>
                <p className="mt-3 text-base font-medium text-zinc-950">
                  {formatDate(proposal.signedAt)}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-zinc-200 bg-zinc-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  Signer
                </p>
                <p className="mt-3 text-base font-medium text-zinc-950">
                  {proposal.signerName ?? "Awaiting signature"}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-zinc-200 bg-zinc-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  Payment
                </p>
                <p className="mt-3 text-base font-medium text-zinc-950">
                  {proposal.paidAt ? `Received ${formatDate(proposal.paidAt)}` : "Awaiting payment"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
