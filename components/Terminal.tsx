"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/ready";

const SCRIPT: { cmd?: string; out?: string }[] = [
  { cmd: "docker compose up -d" },
  { out: "✔ Container lms-api   Started" },
  { out: "✔ Container cms-web   Started" },
  { cmd: "systemctl status nginx" },
  { out: "● nginx.service active (running)" },
];

type Line = { prompt: boolean; text: string };
const FULL: Line[] = SCRIPT.map((s) => ({ prompt: !!s.cmd, text: s.cmd ?? s.out ?? "" }));

/** Types out a short deploy session once the box scrolls into view. */
export default function Terminal() {
  const box = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setLines(FULL);
      setDone(true);
      return;
    }
    let cancelled = false, started = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const run = async () => {
      const acc: Line[] = [];
      for (const s of FULL) {
        if (s.prompt) {
          const cur: Line = { prompt: true, text: "" };
          acc.push(cur);
          for (const ch of s.text) {
            if (cancelled) return;
            cur.text += ch;
            setLines(acc.map((l) => ({ ...l })));
            await wait(38);
          }
          await wait(300);
        } else {
          if (cancelled) return;
          acc.push({ ...s });
          setLines(acc.map((l) => ({ ...l })));
          await wait(220);
        }
      }
      if (!cancelled) setDone(true);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true;
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      setLines([]);
      setDone(false);
    };
  }, []);

  return (
    <div className="term-box" ref={box} aria-hidden="true">
      {lines.map((l, i) => (
        <div key={i}>
          {l.prompt ? (
            <>
              <span className="p">$ </span>
              {l.text}
              {!done && i === lines.length - 1 && <span className="caret" />}
            </>
          ) : (
            <span className="ok">{l.text}</span>
          )}
        </div>
      ))}
      {done && (
        <div>
          <span className="p">$ </span>
          <span className="caret" />
        </div>
      )}
    </div>
  );
}
