import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import DeviceFrame from "./DeviceFrame";
import SectionHead from "./SectionHead";
import { Reveal } from "./ui";
import { projects, type Project } from "@/lib/content";

function Spread({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article id={p.slug} aria-labelledby={`${p.slug}-name`} className="scroll-mt-24 border-t border-rule py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <DeviceFrame project={p} />
        </Reveal>

        <Reveal delay={0.08} className={`flex flex-col lg:col-span-5 ${flip ? "lg:order-1 lg:pr-6" : "lg:pl-6"}`}>
          <p className="ui text-[0.875rem] font-semibold text-slate">{p.category}</p>
          <h3 id={`${p.slug}-name`} className="display-2 mt-2 text-ink">
            {p.name}
          </h3>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-charcoal">{p.summary}</p>

          <dl className="mt-8 grid gap-x-6 gap-y-1 border-t border-rule pt-6 text-[0.9375rem] sm:grid-cols-[7rem_1fr] sm:gap-y-4">
            <dt className="ui font-semibold text-ink">Role</dt>
            <dd className="mb-3 text-slate sm:mb-0">{p.role}</dd>
            <dt className="ui font-semibold text-ink">Stack</dt>
            <dd className="mb-3 text-slate sm:mb-0">{p.stack.join(", ")}</dd>
            <dt className="ui font-semibold text-ink">Engineering</dt>
            <dd className="text-slate">{p.focus}</dd>
          </dl>

          <div className="ui mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-8 text-[0.9375rem] font-semibold text-ink">
            <Link href={`/work/${p.slug}`} className="group inline-flex items-center gap-2">
              <span className="link">Read the case study</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2">
              <span className="link">Visit {p.urlLabel}</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" data-theme="light" aria-labelledby="work-title" className="scroll-mt-16 bg-paper pb-12 pt-24 md:pt-36">
      <div className="frame">
        <SectionHead
          id="work-title"
          title="Selected work"
          lede="Seven live projects: the platforms an education network runs on, and websites for the organisations around it. Each one links to the live site and a short case study."
        />

        <Reveal>
          <nav aria-label="Projects" className="mt-12 md:mt-16">
            <ol className="ui grid border-t border-ink text-[0.9375rem] md:grid-cols-2 md:gap-x-10">
              {projects.map((p) => (
                <li key={p.slug} className="border-b border-rule">
                  <a href={`#${p.slug}`} className="group flex items-baseline justify-between gap-4 py-3.5 pr-4">
                    <span className="font-semibold text-ink group-hover:underline group-hover:underline-offset-4">{p.name}</span>
                    <span className="shrink-0 text-[0.8125rem] text-slate">{p.category}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <div className="mt-16 md:mt-24">
          {projects.map((p, i) => (
            <Spread key={p.slug} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
