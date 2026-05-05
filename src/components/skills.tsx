import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";

const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++", "Java"],
  },
  {
    title: "Frontend + Backend",
    items: ["React", "Next.js", "Node.js", "Express"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    title: "Engineering Toolkit",
    items: ["Docker", "APIs", "WebSockets"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="mx-auto w-[min(1120px,92vw)] py-20 md:py-24">
      <SectionHeading
        eyebrow="Skills"
        title="A practical stack for modern product engineering"
        description="Hands-on experience across frontend, backend, databases, and real-time systems for full-cycle delivery."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <MotionReveal
            key={group.title}
            delay={index * 0.08}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur"
          >
            <h3 className="text-lg font-semibold text-zinc-100">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1.5 text-sm text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
