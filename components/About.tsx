import { Reveal } from "./ui";
import { about, lifecycle } from "@/lib/content";

export default function About() {
  return (
    <section id="about" data-theme="light" aria-labelledby="about-title" className="scroll-mt-16 py-24 md:py-36">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 id="about-title" className="display-1">
            Most of the work happens behind the screen.
          </h2>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="prose-lead measure text-ink">{about.lead}</p>
          </Reveal>
          <div className="mt-8 space-y-5 text-slate">
            {about.body.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="measure">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* The lifecycle: the hero's stack, laid flat */}
      <div className="frame mt-20 md:mt-28">
        <Reveal>
          <h3 className="display-3 text-ink">The whole lifecycle, not one layer of it</h3>
        </Reveal>
        <ol className="mt-8 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-5">
          {lifecycle.map((l, i) => (
            <Reveal
              as="li"
              key={l.layer}
              delay={0.06 * i}
              className={`relative border-b border-rule py-6 pr-6 lg:border-b-0 ${i % 2 === 0 ? "sm:border-r" : ""} ${i > 0 ? "lg:pl-6" : ""} ${i < 4 ? "lg:border-r" : "lg:border-r-0"}`}
            >
              <span aria-hidden="true" className={`absolute -top-[5px] size-[9px] rounded-full bg-ink ${i > 0 ? "lg:left-6" : ""} left-0`} />
              <p className="ui text-[1.0625rem] font-bold text-ink">{l.layer}</p>
              <p className="mt-2 text-[0.9875rem] leading-relaxed text-slate">{l.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
