import { Reveal } from "./ui";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experience" data-theme="light" aria-labelledby="experience-title" className="scroll-mt-16 border-t border-rule py-24 md:py-36">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 id="experience-title" className="display-1">
            Experience
          </h2>
        </Reveal>

        <Reveal delay={0.06} as="article" className="lg:col-span-7">
          <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-ink pt-6">
            <h3 className="display-3 text-ink">{experience.org}</h3>
            <p className="ui text-[0.9375rem] text-slate">
              {experience.place} · {experience.span}
            </p>
          </header>
          <p className="ui mt-1 text-[1rem] font-semibold text-charcoal">{experience.title}</p>
          <ul className="mt-8 space-y-4">
            {experience.responsibilities.map((r) => (
              <li key={r} className="grid grid-cols-[1.25rem_1fr] text-[1.0625rem] leading-relaxed text-charcoal">
                <span className="mt-[0.8em] h-px w-2.5 bg-ink" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
