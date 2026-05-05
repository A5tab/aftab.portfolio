import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section id="experience" className="mx-auto w-[min(1120px,92vw)] py-20 md:py-24">
      <SectionHeading
        eyebrow="Experience"
        title="Software Development Intern at Texinity Technologies"
        description="Built and improved internal products with a focus on maintainability, performance, and clean architecture practices."
      />

      <MotionReveal className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur lg:p-8">
        <ul className="space-y-4 text-zinc-300">
          <li className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
            Worked on HRMS modules, improving reliability and developer onboarding through cleaner boundaries.
          </li>
          <li className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
            Delivered blogging platform features with performance-conscious APIs and reusable UI patterns.
          </li>
          <li className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
            Collaborated with team members to keep architecture clear, scalable, and production-ready.
          </li>
        </ul>
      </MotionReveal>
    </section>
  );
}
