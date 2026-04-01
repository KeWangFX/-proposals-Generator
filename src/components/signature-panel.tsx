"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import type { ProposalStatus } from "@/lib/types";

type SignaturePanelProps = {
  proposalId: string;
  status: ProposalStatus;
  signerName?: string | null;
  signerEmail?: string | null;
};

export function SignaturePanel({
  proposalId,
  status,
  signerName,
  signerEmail,
}: SignaturePanelProps) {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [name, setName] = useState(signerName ?? "");
  const [email, setEmail] = useState(signerEmail ?? "");
  const [busy, setBusy] = useState<"idle" | "signing" | "payment">("idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;

      const context = canvas.getContext("2d");
      if (!context) {
        return;
      }

      context.scale(ratio, ratio);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.lineWidth = 2;
      context.strokeStyle = "#111111";
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  function pointerPosition(event: PointerEvent | ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) {
      return { x: 0, y: 0 };
    }

    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }

  function beginDrawing(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    const { x, y } = pointerPosition(event);
    drawingRef.current = true;
    context.beginPath();
    context.moveTo(x, y);
  }

  function draw(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!drawingRef.current || !canvas || !context) {
      return;
    }

    const { x, y } = pointerPosition(event);
    context.lineTo(x, y);
    context.stroke();
  }

  function endDrawing() {
    drawingRef.current = false;
  }

  function clearSignature() {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);
    setMessage(null);
  }

  async function submitSignature() {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    setBusy("signing");
    setMessage(null);

    try {
      const signatureData = canvas.toDataURL("image/png");
      const response = await fetch(`/api/proposals/${proposalId}/sign`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          signerName: name,
          signerEmail: email,
          signatureData,
        }),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "Could not save signature");
      }

      setMessage("Signature saved. You can now continue to payment.");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not save signature",
      );
    } finally {
      setBusy("idle");
    }
  }

  async function startPayment() {
    setBusy("payment");
    setMessage(null);

    try {
      const response = await fetch(`/api/proposals/${proposalId}/checkout`, {
        method: "POST",
      });

      const payload = (await response.json()) as {
        message?: string;
        url?: string;
      };

      if (!response.ok || !payload.url) {
        throw new Error(payload.message || "Could not start checkout");
      }

      window.location.href = payload.url;
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not start checkout",
      );
      setBusy("idle");
    }
  }

  const canPay = status === "signed" || status === "paid";

  return (
    <section className="rounded-[2rem] border border-zinc-200 bg-white/90 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Approve proposal
        </p>
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Sign and pay without leaving the page.
        </h3>
        <p className="text-sm leading-6 text-zinc-600">
          Capture a signature first, then continue directly to checkout.
        </p>
      </div>

      <div className="mt-6 grid gap-4">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700">Full name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            placeholder="Signer full name"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            placeholder="Signer email"
          />
        </label>
      </div>

      <div className="mt-6 rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-medium text-zinc-700">Signature</p>
          <button
            type="button"
            onClick={clearSignature}
            className="text-sm text-zinc-500 transition hover:text-zinc-900"
          >
            Clear
          </button>
        </div>
        <canvas
          ref={canvasRef}
          className="h-52 w-full touch-none rounded-2xl bg-white"
          onPointerDown={beginDrawing}
          onPointerMove={draw}
          onPointerUp={endDrawing}
          onPointerLeave={endDrawing}
        />
      </div>

      {message ? (
        <p className="mt-4 rounded-2xl bg-zinc-100 px-4 py-3 text-sm text-zinc-700">
          {message}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          disabled={busy !== "idle"}
          onClick={submitSignature}
          className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {busy === "signing" ? "Saving signature..." : "Save signature"}
        </button>
        <button
          type="button"
          disabled={!canPay || busy !== "idle"}
          onClick={startPayment}
          className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-950 transition hover:border-zinc-300 disabled:cursor-not-allowed disabled:text-zinc-400"
        >
          {busy === "payment" ? "Preparing checkout..." : "Continue to payment"}
        </button>
      </div>
    </section>
  );
}
