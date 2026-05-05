export default function Loading() {
  return (
    <main className="mx-auto w-[min(1120px,92vw)] animate-pulse py-20">
      <div className="h-12 w-2/3 rounded-xl bg-zinc-800" />
      <div className="mt-6 h-6 w-1/2 rounded bg-zinc-800" />
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="h-80 rounded-3xl border border-white/10 bg-zinc-900" />
        <div className="h-80 rounded-3xl border border-white/10 bg-zinc-900" />
      </div>
    </main>
  );
}
