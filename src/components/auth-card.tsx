import Link from "next/link";

type AuthCardProps = {
  title: string;
  description: string;
  modeLabel: string;
  footerLabel: string;
  footerHref: string;
  footerText: string;
  action: (formData: FormData) => Promise<void>;
  includeFullName?: boolean;
};

export function AuthCard({
  title,
  description,
  modeLabel,
  footerLabel,
  footerHref,
  footerText,
  action,
  includeFullName = false,
}: AuthCardProps) {
  return (
    <div className="w-full max-w-md rounded-[2rem] border border-white/80 bg-white/90 p-8 shadow-[0_20px_70px_rgba(15,23,42,0.07)] backdrop-blur">
      <div className="mb-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
          {modeLabel}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">
          {title}
        </h1>
        <p className="text-sm leading-6 text-zinc-600">{description}</p>
      </div>

      <form action={action} className="space-y-4">
        {includeFullName ? (
          <label className="block space-y-2">
            <span className="text-sm font-medium text-zinc-700">Full name</span>
            <input
              name="fullName"
              required
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
              placeholder="Jane Smith"
            />
          </label>
        ) : null}

        <label className="block space-y-2">
          <span className="text-sm font-medium text-zinc-700">Email</span>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            placeholder="jane@client.com"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-zinc-700">Password</span>
          <input
            name="password"
            type="password"
            required
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            placeholder="At least 8 characters"
          />
        </label>

        <button
          type="submit"
          className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
        >
          Continue
        </button>
      </form>

      <p className="mt-6 text-sm text-zinc-500">
        {footerLabel}{" "}
        <Link href={footerHref} className="font-medium text-zinc-950">
          {footerText}
        </Link>
      </p>
    </div>
  );
}
