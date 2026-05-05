"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { projectFilters, projects, type ProjectFilter } from "@/lib/projects";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    if (activeFilter === "Featured") {
      return projects.filter((project) => project.featured);
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="mx-auto w-[min(1120px,92vw)] py-20 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/90">Selected Work</p>
        <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-100 md:text-4xl">
          Impact-driven projects with measurable engineering depth
        </h2>
        <p className="mt-4 text-zinc-400">
          Each build here focuses on solving a real product challenge, from low-latency systems to AI-first user experiences.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={clsx(
              "rounded-full border px-4 py-2 text-sm transition",
              activeFilter === filter
                ? "border-cyan-200/50 bg-cyan-300/20 text-cyan-100"
                : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              key={project.slug}
              className={clsx(
                "group overflow-hidden rounded-3xl border border-white/12 bg-white/[0.03] shadow-[0_12px_36px_-22px_rgba(0,0,0,0.9)] backdrop-blur",
                project.featured && "md:col-span-2"
              )}
            >
              <div className="relative aspect-[16/8] overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-cyan-100/40 bg-zinc-950/60 px-3 py-1 text-xs text-cyan-100">
                  {project.category}
                </span>
              </div>

              <div className="space-y-4 p-5 md:p-6">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-100">{project.title}</h3>
                  <p className="mt-1 text-zinc-400">{project.subtitle}</p>
                </div>

                <p className="text-sm leading-relaxed text-zinc-400">{project.problemSolved}</p>

                <ul className="space-y-2 text-sm text-zinc-300">
                  {project.keyFeatures.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 6).map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-cyan-300/40 bg-cyan-300/15 px-4 py-2 text-cyan-100 transition hover:bg-cyan-300/25"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-zinc-100 transition hover:bg-white/10"
                  >
                    GitHub
                  </a>
                  <Link href={`/projects/${project.slug}`} className="text-cyan-200 hover:text-cyan-100">
                    Read Case Study
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
