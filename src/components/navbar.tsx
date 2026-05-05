const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-4 z-50 mx-auto w-[min(1120px,92vw)]">
      <nav className="rounded-2xl border border-white/15 bg-zinc-950/70 px-4 py-3 shadow-[0_12px_44px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl md:px-6">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="text-sm font-semibold tracking-wide text-zinc-100">
            Muhammad Aftab
          </a>

          <ul className="hidden items-center gap-5 text-sm text-zinc-300 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a className="transition hover:text-cyan-300" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs font-medium text-cyan-200 transition hover:border-cyan-200 hover:bg-cyan-200/20"
          >
            Hire Me
          </a>
        </div>
      </nav>
    </header>
  );
}
