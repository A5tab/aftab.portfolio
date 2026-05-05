import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      {...props}
      className="mt-10 text-2xl font-semibold tracking-tight text-zinc-100 first:mt-0"
    />
  ),
  h3: (props) => <h3 {...props} className="mt-8 text-xl font-semibold text-zinc-100" />,
  p: (props) => <p {...props} className="mt-4 leading-relaxed text-zinc-300" />,
  ul: (props) => <ul {...props} className="mt-4 list-disc space-y-2 pl-6 text-zinc-300" />,
  li: (props) => <li {...props} className="leading-relaxed" />,
  strong: (props) => <strong {...props} className="font-semibold text-zinc-100" />,
  a: (props) => (
    <a
      {...props}
      className="text-cyan-200 underline decoration-cyan-200/50 underline-offset-4 hover:text-cyan-100"
    />
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="mt-6 border-l-2 border-cyan-300/50 pl-4 italic text-zinc-300"
    />
  ),
  code: (props) => (
    <code
      {...props}
      className="rounded-md border border-white/10 bg-zinc-900 px-1.5 py-0.5 text-sm text-zinc-200"
    />
  ),
};
