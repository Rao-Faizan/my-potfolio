import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import StackModel from "./StackModel";
import { LocalTime } from "./ui";
import { profile } from "@/lib/content";

const LINES = ["I build digital", "systems that", "work beyond", "the interface."];

export default function Hero() {
  return (
    <section data-theme="dark" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink text-paper">
      <div className="frame grid min-h-[100svh] gap-y-8 lg:grid-rows-[auto_1fr_auto] pb-10 pt-28 md:pt-32 lg:grid-cols-12 lg:gap-x-8">
        {/* Who and where */}
        <div className="hero-in ui flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem] text-mist lg:col-span-12" style={{ animationDelay: "0.05s" }}>
          <span className="text-paper">{profile.roles.slice(0, 2).join(" · ")}</span>
          <span className="flex items-center gap-2">
            {profile.location}, <LocalTime timeZone={profile.timeZone} />
          </span>
        </div>

        {/* Headline */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <h1 id="hero-title" className="display-hero" aria-label={profile.headline}>
            {LINES.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.04em]" aria-hidden="true">
                <span className="hero-line block" style={{ animationDelay: `${0.1 + i * 0.09}s` }}>
                  {l}
                </span>
              </span>
            ))}
          </h1>
        </div>

        {/* Model */}
        <div className="hero-in relative -mx-4 h-[340px] sm:h-[420px] lg:col-span-5 lg:mx-0 lg:h-auto lg:min-h-[480px]" style={{ animationDelay: "0.3s" }}>
          <StackModel />
        </div>

        {/* Intro + actions */}
        <div className="hero-in grid gap-8 border-t border-ink-line pt-8 lg:col-span-12 lg:grid-cols-12 lg:items-end lg:gap-8" style={{ animationDelay: "0.5s" }}>
          <p className="measure text-[1.1875rem] leading-relaxed text-paper/85 lg:col-span-6">{profile.intro}</p>
          <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <Link href="/#work" className="btn btn-light">
              Explore my work <ArrowDown />
            </Link>
            <Link href="/#contact" className="btn btn-line-light">
              Let&apos;s connect <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
