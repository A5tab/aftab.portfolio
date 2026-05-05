import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProjectCaseStudy } from "@/lib/mdx";
import { projects } from "@/lib/projects";

type ProjectCaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectCaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getProjectCaseStudy(slug);

  if (!caseStudy) {
    return {
      title: "Case Study Not Found | Muhammad Aftab",
    };
  }

  return {
    title: `${caseStudy.project.title} Case Study | Muhammad Aftab`,
    description: caseStudy.frontmatter.excerpt,
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectCaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = await getProjectCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  const { project, frontmatter, content } = caseStudy;

  return (
    <main className="min-h-screen bg-zinc-950 pb-20 pt-12 text-zinc-100">
      <div className="mx-auto w-[min(900px,92vw)]">
        <Link href="/#projects" className="text-sm text-cyan-200 hover:text-cyan-100">
          ← Back to Projects
        </Link>

        <article className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_16px_42px_-22px_rgba(0,0,0,0.9)] backdrop-blur md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/90">Case Study</p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">{frontmatter.title}</h1>
          <p className="mt-4 text-zinc-300">{frontmatter.excerpt}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="prose prose-invert mt-10 max-w-none">{content}</div>

          <div className="mt-10 rounded-2xl border border-cyan-300/30 bg-cyan-300/10 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-100">Outcome</p>
            <p className="mt-2 text-zinc-100">{frontmatter.outcome}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm">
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
          </div>
        </article>
      </div>
    </main>
  );
}
