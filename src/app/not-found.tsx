import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-zinc-950 px-6 text-zinc-100">
      <div className="max-w-lg rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Case study not found</h1>
        <p className="mt-4 text-zinc-400">
          The project page you requested does not exist yet. Explore the portfolio for available work.
        </p>
        <Link
          href="/#projects"
          className="mt-6 inline-flex rounded-full border border-cyan-300/40 bg-cyan-300/20 px-5 py-2 text-sm text-cyan-100 transition hover:bg-cyan-300/30"
        >
          View Projects
        </Link>
      </div>
    </main>
  );
}
