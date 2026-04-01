"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const defaultPricing = [
  { label: "Strategy and systems architecture", amount: "4500" },
  { label: "Proposal production workflow", amount: "2500" },
  { label: "Launch support and optimization", amount: "1500" },
];

export function ProposalCreator() {
  const router = useRouter();
  const [clientCompany, setClientCompany] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [briefDescription, setBriefDescription] = useState("");
  const [pricing, setPricing] = useState(defaultPricing);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const total = useMemo(
    () =>
      pricing.reduce((sum, item) => {
        const next = Number(item.amount || 0);
        return sum + (Number.isNaN(next) ? 0 : next);
      }, 0),
    [pricing],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("Generating proposal...");

    try {
      const response = await fetch("/api/proposals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clientCompany,
          projectTitle,
          briefDescription,
          pricing: pricing.map((item) => ({
            label: item.label,
            amount: Math.round(Number(item.amount || 0) * 100),
          })),
        }),
      });

      const payload = (await response.json()) as {
        message?: string;
        proposalId?: string;
      };

      if (!response.ok || !payload.proposalId) {
        throw new Error(payload.message || "Could not generate proposal");
      }

      router.push(`/p/${payload.proposalId}`);
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not generate proposal",
      );
      setBusy(false);
    }
  }

  function updatePricing(
    index: number,
    field: "label" | "amount",
    value: string,
  ) {
    setPricing((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-zinc-200 bg-white/90 p-8 shadow-[0_20px_70px_rgba(15,23,42,0.06)]"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-zinc-700">Client company</span>
            <input
              value={clientCompany}
              onChange={(event) => setClientCompany(event.target.value)}
              required
              className="rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
              placeholder="Client.Company"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-zinc-700">Project title</span>
            <input
              value={projectTitle}
              onChange={(event) => setProjectTitle(event.target.value)}
              required
              className="rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
              placeholder="AI proposal generation platform"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-zinc-700">Brief description</span>
            <textarea
              value={briefDescription}
              onChange={(event) => setBriefDescription(event.target.value)}
              required
              rows={10}
              className="rounded-[1.5rem] border border-zinc-200 px-4 py-3 text-sm leading-7 outline-none transition focus:border-zinc-400"
              placeholder="Summarize the client context, the engagement scope, and the outcome the proposal should sell."
            />
          </label>
        </div>

        <div className="rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-5">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-zinc-500">
              Pricing rows
            </p>
            <p className="text-sm leading-6 text-zinc-600">
              Keep the commercial section simple for V1: three rows and one total.
            </p>
          </div>

          <div className="mt-5 space-y-4">
            {pricing.map((item, index) => (
              <div key={index} className="grid gap-3">
                <input
                  value={item.label}
                  onChange={(event) =>
                    updatePricing(index, "label", event.target.value)
                  }
                  required
                  className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
                  placeholder={`Line item ${index + 1}`}
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.amount}
                  onChange={(event) =>
                    updatePricing(index, "amount", event.target.value)
                  }
                  required
                  className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
                  placeholder="0.00"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[1.5rem] bg-zinc-950 px-5 py-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-white/60">
              Total
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">
              ${total.toLocaleString("en-US")}
            </p>
          </div>
        </div>
      </div>

      {message ? (
        <p className="mt-5 rounded-2xl bg-zinc-100 px-4 py-3 text-sm text-zinc-700">
          {message}
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {busy ? "Generating..." : "Generate proposal"}
        </button>
      </div>
    </form>
  );
}
