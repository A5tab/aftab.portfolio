import { compileMDX } from "next-mdx-remote/rsc";
import matter from "gray-matter";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { mdxComponents } from "@/components/mdx-content";
import { getProjectBySlug } from "@/lib/projects";

const CONTENT_DIR = path.join(process.cwd(), "content", "projects");

type CaseStudyFrontmatter = {
  title: string;
  excerpt: string;
  outcome: string;
};

export async function getProjectCaseStudy(slug: string) {
  const project = getProjectBySlug(slug);

  if (!project) {
    return null;
  }

  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  const source = await readFile(filePath, "utf-8");
  const { data } = matter(source);

  const { content } = await compileMDX<CaseStudyFrontmatter>({
    source,
    components: mdxComponents,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug],
      },
    },
  });

  return {
    project,
    frontmatter: {
      title: String(data.title ?? project.title),
      excerpt: String(data.excerpt ?? project.summary),
      outcome: String(data.outcome ?? "High-impact engineering outcomes."),
    },
    content,
  };
}
