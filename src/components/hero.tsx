"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-20 md:pt-28">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.24),transparent_44%),radial-gradient(circle_at_80%_10%,rgba(14,165,233,0.22),transparent_36%),radial-gradient(circle_at_70%_80%,rgba(67,56,202,0.22),transparent_40%)]" />
      <div className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="mx-auto grid w-[min(1120px,92vw)] gap-12 pb-24 md:grid-cols-[1.1fr_0.9fr] md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs tracking-[0.2em] text-cyan-200/90 uppercase backdrop-blur">
            Available for Software Engineering Roles
          </p>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight text-zinc-100 md:text-6xl">
            Muhammad Aftab
          </h1>

          <p className="mt-4 text-balance text-lg text-zinc-300 md:text-xl">
            Full Stack Developer | MERN | Next.js | AI Systems
          </p>

          <p className="mt-5 max-w-2xl text-pretty text-zinc-400 md:text-lg">
            Building scalable, intelligent systems that solve real-world problems.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full border border-cyan-200/40 bg-cyan-300/90 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-200"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 shadow-[0_18px_55px_-30px_rgba(56,189,248,0.8)] backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-400">Engineering Snapshot</p>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-3xl font-semibold text-cyan-200">5+</p>
                <p className="text-sm text-zinc-400">Production-grade projects shipped</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-cyan-200">MERN + Next.js</p>
                <p className="text-sm text-zinc-400">Strong backend and architecture focus</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-cyan-200">AI Integration</p>
                <p className="text-sm text-zinc-400">Applied LLM workflows for practical outcomes</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
