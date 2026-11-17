import type { CSSProperties } from "react";
import { Heading, Kicker } from "./About";
import { ArrowUpRight } from "./Icons";
import { PROJECTS, type ProjectLayout } from "@/lib/site";

const Sk = ({ h, w, a, round }: { h: number; w?: string; a?: boolean; round?: boolean }) => (
  <div className={`sk${a ? " a" : ""}`} style={{ height: h, width: w, borderRadius: round ? "50%" : undefined }} />
);
const grid = (cols: string, extra?: CSSProperties): CSSProperties => ({
  display: "grid", gridTemplateColumns: cols, gap: 8, ...extra,
});

/** Abstract wireframe shown inside each card's browser window. */
function Skeleton({ layout }: { layout: ProjectLayout }) {
  if (layout === "site")
    return (
      <>
        <Sk h={46} a />
        <Sk h={8} w="60%" />
        <Sk h={8} w="40%" />
        <div style={grid("repeat(3,1fr)", { marginTop: 6 })}>
          <Sk h={46} /><Sk h={46} /><Sk h={46} />
        </div>
      </>
    );
  if (layout === "app")
    return (
      <div style={grid("60px 1fr", { gap: 10 })}>
        <div style={{ display: "grid", gap: 6 }}>
          <Sk h={10} a /><Sk h={8} /><Sk h={8} /><Sk h={8} /><Sk h={8} />
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          <div style={grid("repeat(3,1fr)")}>
            <Sk h={34} /><Sk h={34} a /><Sk h={34} />
          </div>
          <Sk h={62} />
        </div>
      </div>
    );
  if (layout === "table")
    return (
      <>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Sk h={10} w="30%" /><Sk h={10} w="16%" a />
        </div>
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} style={grid("2fr 1fr 1fr 14px", { alignItems: "center" })}>
            <Sk h={8} /><Sk h={8} /><Sk h={8} /><Sk h={14} a={i % 3 === 0} round />
          </div>
        ))}
      </>
    );
  return (
    <>
      <Sk h={10} w="40%" />
      <div style={grid("repeat(4,1fr)")}>
        {Array.from({ length: 8 }, (_, i) => (
          <Sk key={i} h={36} a={i === 1 || i === 6} />
        ))}
      </div>
    </>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="work-head">
        <div>
          <Kicker n="03">Selected work</Kicker>
          <Heading a="Shipped" b="and live" />
        </div>
        <p>Portals, learning tools and websites for an education network and the nonprofits around it.</p>
      </div>
      <div className="hwrap" id="hwrap">
        <div className="track" id="track">
          {PROJECTS.map((p, i) => (
            <a className="card" href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="Visit" key={p.url}>
              <div className="card-in">
                <div className="cover" style={{ "--a": p.a, "--b": p.b } as CSSProperties}>
                  <div className="bgx" />
                  <div className="gridp" />
                  <div className="browser" aria-hidden="true">
                    <div className="bbar"><i /><i /><i /><span>{p.domain}</span></div>
                    <div className="skel"><Skeleton layout={p.layout} /></div>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-top">
                    <span>{pad(i + 1)} / {p.kind}</span>
                    <span className="live-tag"><i />Live</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
          <div className="card end">
            <div className="end-in">
              <h3>
                Your project
                <br />
                <span className="grad">could be next</span>
              </h3>
              <a className="pill magnetic" href="#contact">
                Start a project <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="hcount" aria-hidden="true">
        <span id="hIdx">01</span>
        <div className="rail"><b id="hRail" /></div>
        <span>{pad(PROJECTS.length)}</span>
      </div>
    </section>
  );
}
