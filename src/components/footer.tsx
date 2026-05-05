export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex w-[min(1120px,92vw)] flex-col items-center justify-between gap-3 text-sm text-zinc-500 md:flex-row">
        <p>© {new Date().getFullYear()} Muhammad Aftab. Built with Next.js and TypeScript.</p>
        <p>Focused on reliable engineering and real-world impact.</p>
      </div>
    </footer>
  );
}
