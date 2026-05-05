import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="mx-auto w-[min(1120px,92vw)] py-20 md:py-24">
      <SectionHeading
        eyebrow="About"
        title="Building software with architecture-first thinking"
        description="Web Developer with expertise in MERN, React Native, and Next.js, specializing in full-stack development and scalable systems."
      />

      <MotionReveal className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_14px_44px_-28px_rgba(0,0,0,0.9)] backdrop-blur lg:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article>
            <h3 className="text-lg font-semibold text-zinc-100">Academic Foundation</h3>
            <p className="mt-2 text-zinc-400">COMSATS University Islamabad (BSCS)</p>
          </article>

          <article>
            <h3 className="text-lg font-semibold text-zinc-100">Engineering Strength</h3>
            <p className="mt-2 text-zinc-400">
              Strong in system design, backend systems, and practical AI integration for product workflows.
            </p>
          </article>
        </div>
      </MotionReveal>
    </section>
  );
}
