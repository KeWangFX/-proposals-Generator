import Link from "next/link";

import { loginAction } from "@/app/actions/auth";
import { AuthCard } from "@/components/auth-card";
import { features } from "@/lib/env";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const error =
    typeof params.error === "string" ? decodeURIComponent(params.error) : null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#f8fafc,white_32%)] px-6 py-12">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[0.9fr_0.7fr]">
        <div className="flex flex-col justify-between rounded-[2.5rem] border border-white/80 bg-white/85 p-8 shadow-[0_20px_70px_rgba(15,23,42,0.07)] backdrop-blur lg:p-10">
          <div className="space-y-6">
            <p className="text-sm font-semibold tracking-[0.24em] text-zinc-950">
              LEFTCLICK
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-zinc-950">
              Sign in to create, manage, and ship premium proposals.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-zinc-600">
              The workspace is intentionally quiet and minimal. The proposal itself
              carries the visual weight.
            </p>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Environment
            </p>
            <p className="text-sm leading-7 text-zinc-600">
              {features.supabase
                ? "Supabase auth is configured. Credentials are verified against your project."
                : "Supabase is not configured yet, so sign-in falls back to a local demo session for development."}
            </p>
            <Link href="/p/demo-leftclick-proposal" className="text-sm font-medium text-zinc-950">
              Preview the public example proposal
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <AuthCard
            title="Welcome back"
            description="Sign in to generate new proposals, review status, and share client-facing links."
            modeLabel="Login"
            footerLabel="Need an account?"
            footerHref="/signup"
            footerText="Create one"
            action={loginAction}
          />
          {error ? (
            <p className="w-full max-w-md rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
