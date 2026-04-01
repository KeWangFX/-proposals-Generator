import type { ProposalStatus } from "@/lib/types";

const classes: Record<ProposalStatus, string> = {
  draft: "bg-zinc-100 text-zinc-700",
  sent: "bg-amber-100 text-amber-800",
  signed: "bg-sky-100 text-sky-800",
  paid: "bg-emerald-100 text-emerald-800",
};

export function StatusBadge({ status }: { status: ProposalStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${classes[status]}`}
    >
      {status}
    </span>
  );
}
