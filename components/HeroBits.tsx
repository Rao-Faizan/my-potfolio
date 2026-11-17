"use client";

import { useEffect, useRef, useState } from "react";
import { onReady, prefersReducedMotion } from "@/lib/ready";

/** Karachi local time, refreshed every 15s. */
export function Clock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" })
      );
    tick();
    const iv = window.setInterval(tick, 15000);
    return () => window.clearInterval(iv);
  }, []);
  return <span>{time}</span>;
}

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

/** The last word of the headline, cycling through `words` with a scramble effect. */
export function Rotator({ words }: { words: string[] }) {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || words.length < 2) return;
    let i = 0, raf = 0, iv = 0;

    const scramble = (text: string) => {
      const node = el.current;
      if (!node) return;
      const from = node.textContent ?? "";
      const len = Math.max(from.length, text.length);
      const q = Array.from({ length: len }, (_, k) => ({
        from: from[k] ?? "",
        to: text[k] ?? "",
        start: Math.floor(Math.random() * 10),
        end: Math.floor(Math.random() * 10) + 12,
      }));
      let f = 0;
      cancelAnimationFrame(raf);
      const upd = () => {
        let out = "", done = 0;
        for (const o of q) {
          if (f >= o.end) { done++; out += o.to; }
          else if (f >= o.start) out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          else out += o.from;
        }
        node.textContent = out;
        f++;
        if (done < q.length) raf = requestAnimationFrame(upd);
      };
      upd();
    };

    const off = onReady(() => {
      iv = window.setInterval(() => {
        i = (i + 1) % words.length;
        scramble(words[i]);
      }, 2600);
    });
    return () => {
      off();
      window.clearInterval(iv);
      cancelAnimationFrame(raf);
    };
  }, [words]);

  return (
    <span className="rot" ref={el}>
      {words[0]}
    </span>
  );
}
