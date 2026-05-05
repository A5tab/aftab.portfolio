import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";

export function Contact() {
  return (
    <section id="contact" className="mx-auto w-[min(1120px,92vw)] py-20 md:py-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let us build something meaningful"
        description="I am open to software engineering opportunities where product impact and quality engineering matter."
      />

      <MotionReveal className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur lg:p-8">
        <div className="grid gap-4 text-zinc-300 md:grid-cols-3">
          <a
            href="mailto:muhammadaftaabb@gmail.com"
            className="rounded-2xl border border-white/10 bg-zinc-950/60 p-5 transition hover:border-cyan-300/50"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Email</p>
            <p className="mt-2 break-all text-zinc-200">muhammadaftaabb@gmail.com</p>
          </a>

          <a
            href="https://github.com/A5tab"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/10 bg-zinc-950/60 p-5 transition hover:border-cyan-300/50"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">GitHub</p>
            <p className="mt-2 text-zinc-200">github.com/A5tab</p>
          </a>

          <a
            href="https://linkedin.com/muhammad-aftab-2bb8a8264"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/10 bg-zinc-950/60 p-5 transition hover:border-cyan-300/50"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">LinkedIn</p>
            <p className="mt-2 text-zinc-200">linkedin.com/muhammad-aftab-2bb8a8264</p>
          </a>
        </div>
      </MotionReveal>
    </section>
  );
}
