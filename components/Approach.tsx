"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SectionHead from "./SectionHead";
import { approach } from "@/lib/content";

/** Five steps on a conduit; a packet moves along it as you scroll through the section. */
export default function Approach() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const pos = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="approach" data-theme="light" aria-labelledby="approach-title" className="scroll-mt-16 py-24 md:py-36">
      <div className="frame">
        <SectionHead
          id="approach-title"
          title="How I approach a system"
          lede="The same five steps whether it is a sign-in page or a server fleet."
        />

        <ol ref={ref} className="relative mt-14 grid gap-0 md:mt-20 lg:grid-cols-5">
          {/* conduit: horizontal on desktop, vertical on small screens */}
          <span aria-hidden="true" className="absolute left-[5px] top-0 h-full w-px bg-rule lg:left-0 lg:top-[5px] lg:h-px lg:w-full" />
          <motion.span
            aria-hidden="true"
            className="absolute left-[5px] top-0 w-px bg-ink lg:hidden"
            style={{ height: pos }}
          />
          <motion.span aria-hidden="true" className="absolute left-0 top-[5px] hidden h-px bg-ink lg:block" style={{ width: pos }} />

          {approach.map((a, i) => (
            <li key={a.step} className="relative pb-10 pl-10 lg:pb-0 lg:pl-0 lg:pr-8">
              <span aria-hidden="true" className="absolute left-0 top-0 size-[11px] rounded-full border border-ink bg-paper lg:top-0" />
              <p className="ui pt-0 text-[0.8125rem] font-semibold tabular-nums text-slate lg:pt-8">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display-2 mt-1 text-ink">{a.step}</h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-slate">{a.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
