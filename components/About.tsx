import { ABOUT, FOCUS_WORDS, PROJECTS, IN_PROGRESS, STACK_WORDS } from "@/lib/site";

export const Heading = ({ a, b }: { a: string; b: string }) => (
  <h2 className="h2">
    <span className="ln">
      <span>{a}</span>
    </span>
    <span className="ln">
      <span className="grad">{b}</span>
    </span>
  </h2>
);

export const Kicker = ({ n, children }: { n: string; children: React.ReactNode }) => (
  <div className="kicker">
    <b>{n}</b> {children}
  </div>
);

const Row = ({ words, className }: { words: string[]; className: string }) => (
  <div className={`mq-row ${className}`}>
    {[...words, ...words, ...words, ...words].map((w, i) => (
      <span key={i}>{w}</span>
    ))}
  </div>
);

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <Row words={STACK_WORDS} className="a" />
      <Row words={FOCUS_WORDS} className="b" />
    </div>
  );
}

export default function About() {
  return (
    <section className="section" id="about">
      <Kicker n="01">About</Kicker>
      <Heading a="Code that" b="keeps running" />
      <div className="about-grid">
        <div className="stats">
          <div className="stat">
            <span className="n" data-count={PROJECTS.length}>{PROJECTS.length}</span>
            <span className="l">Live systems in daily use</span>
          </div>
          <div className="stat">
            <span className="n" data-count={IN_PROGRESS.length}>{IN_PROGRESS.length}</span>
            <span className="l">Big systems in progress</span>
          </div>
          <div className="stat">
            <span className="n">
              <span data-count={24}>24</span>
              <sup>/7</sup>
            </span>
            <span className="l">Monitoring for every Al-Khair server</span>
          </div>
        </div>
        <p className="reveal-text" id="revealText">
          {ABOUT.split(" ").map((w, i) => (
            <span className="w" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
