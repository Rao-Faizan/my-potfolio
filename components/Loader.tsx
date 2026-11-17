"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { markReady, prefersReducedMotion } from "@/lib/ready";

export type BootLine = { kind: "cmd" | "ok" | "text"; text: string };

export default function Loader({ lines }: { lines: BootLine[] }) {
  const [shown, setShown] = useState(0);
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const total = lines.length;

  useEffect(() => {
    if (prefersReducedMotion()) {
      setGone(true);
      markReady();
      return;
    }
    document.body.classList.add("loading");
    const iv = window.setInterval(() => setShown((n) => Math.min(total, n + 1)), 1700 / total);
    const start = performance.now();
    const dur = 1900;
    let raf = 0;
    let to = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      if (count.current) count.current.textContent = String(Math.round(e * 100));
      if (bar.current) bar.current.style.width = e * 100 + "%";
      if (p < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      window.clearInterval(iv);
      setShown(total);
      to = window.setTimeout(() => {
        document.body.classList.remove("loading");
        markReady();
        gsap.to(root.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1,
          ease: "expo.inOut",
          onComplete: () => setGone(true),
        });
      }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.clearInterval(iv);
      window.clearTimeout(to);
      cancelAnimationFrame(raf);
      document.body.classList.remove("loading");
    };
  }, [total]);

  if (gone) return null;

  return (
    <div id="loader" ref={root} aria-hidden="true">
      <div className="term">
        {lines.slice(0, shown).map((l, i) => (
          <div key={i}>
            {l.kind === "cmd" && <span className="p">$ </span>}
            {l.kind === "ok" && <span className="ok">[ OK ] </span>}
            {l.text}
          </div>
        ))}
      </div>
      <div className="bottom">
        <div className="who">faizan.dev / booting portfolio</div>
        <div className="count" ref={count}>0</div>
      </div>
      <div className="bar" ref={bar} />
    </div>
  );
}
