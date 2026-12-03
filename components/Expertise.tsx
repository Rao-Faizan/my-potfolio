import SectionHead from "./SectionHead";
import { Reveal } from "./ui";
import { expertise } from "@/lib/content";

export default function Expertise() {
  return (
    <section id="expertise" data-theme="light" aria-labelledby="expertise-title" className="scroll-mt-16 bg-paper-2 py-24 md:py-36">
      <div className="frame">
        <SectionHead
          id="expertise-title"
          title="Technical expertise"
          lede="Grouped by where it sits in a system. Where I can point to it in the work above, the right-hand column says where."
        />
        <dl className="mt-14 border-t border-ink md:mt-20">
          {expertise.map((e, i) => (
            <Reveal key={e.area} delay={0.04 * i} className="grid gap-2 border-b border-rule py-6 md:grid-cols-12 md:gap-8 md:py-7">
              <dt className="display-3 text-ink md:col-span-3">{e.area}</dt>
              <dd className="ui text-[1.0625rem] font-medium text-charcoal md:col-span-5">{e.tools.join(" · ")}</dd>
              <dd className="text-[0.9375rem] text-slate md:col-span-4">{e.evidence ?? ""}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
