import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[var(--bg)] px-6 text-center text-[var(--ink)]">
      <h1 className="text-3xl font-bold md:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <Link
        href="/"
        className="rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-3 text-[var(--ink)] transition-colors hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
      >
        Back to home
      </Link>
    </main>
  );
}
