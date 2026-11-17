import NetCanvas from "./NetCanvas";
import { Clock, Rotator } from "./HeroBits";
import { ArrowRight } from "./Icons";
import { NAME, PROJECTS, ROTATE } from "@/lib/site";

const Chars = ({ text, className = "" }: { text: string; className?: string }) => (
  <span className={`split ${className}`}>
    {[...text].map((c, i) => (
      <span className="ch" key={i}>
        {c === " " ? " " : c}
      </span>
    ))}
  </span>
);

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <NetCanvas />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-meta hero-fade">
          <span className="chip">
            <i />
            All {PROJECTS.length} systems live
          </span>
          <span className="chip">
            Karachi, PK, <Clock />
          </span>
        </div>
        <h1 aria-label="I build systems that stay online.">
          <span className="ln" aria-hidden="true">
            <Chars text="I build" />
          </span>
          <span className="ln" aria-hidden="true">
            <Chars text="systems that" className="outline" />
          </span>
          <span className="ln" aria-hidden="true">
            <Chars text="stay " />
            <Rotator words={ROTATE} />
          </span>
        </h1>
        <div className="hero-foot hero-fade">
          <p>
            I&apos;m <b>{NAME}</b>, a full-stack developer at Al-Khair. I build the portals and learning systems
            students use every day, and now the <b>CMS and server monitoring</b> that keep them running.
          </p>
          <div className="scroll-ind" aria-hidden="true">
            <div className="mouse" />
            Scroll
          </div>
          <div className="hero-ctas">
            <a className="pill magnetic" href="#work">
              See my work <ArrowRight />
            </a>
            <a className="pill ghost magnetic" href="#contact">
              Contact me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
