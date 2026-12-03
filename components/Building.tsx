import SimulatedMonitor from "./SimulatedMonitor";
import SectionHead from "./SectionHead";
import { Reveal } from "./ui";
import { building } from "@/lib/content";

export default function Building() {
  return (
    <section id="building" data-theme="dark" aria-labelledby="building-title" className="scroll-mt-16 bg-ink py-24 text-paper md:py-36">
      <div className="frame">
        <SectionHead
          id="building-title"
          tone="dark"
          title="Currently building"
          lede="Two systems in progress at Al-Khair. Neither is finished, so nothing here is presented as shipped."
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col lg:col-span-5">
            {building.map((b, i) => (
              <Reveal key={b.title} delay={0.06 * i} as="article" className="border-t border-ink-line py-8 first:pt-8">
                <p className="ui flex items-center gap-2 text-[0.8125rem] font-semibold text-amber-hi">
                  <span className="dot bg-amber-hi" aria-hidden="true" />
                  In progress
                </p>
                <h3 className="display-3 mt-3 text-paper">{b.title}</h3>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-mist">{b.text}</p>
                <ul className="ui mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.875rem] text-paper/85">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <span className="h-px w-2.5 bg-mist" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-4">
            <SimulatedMonitor />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
