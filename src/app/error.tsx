"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[var(--bg)] px-6 text-center text-[var(--ink)]">
      <h1 className="text-3xl font-bold md:text-4xl">Something went wrong.</h1>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-3 text-[var(--ink)] transition-colors hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
      >
        Try again
      </button>
    </main>
  );
}
