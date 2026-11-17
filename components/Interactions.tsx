"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/ready";

/** Custom cursor, magnetic buttons, 3D card tilt and the bento spotlight. Desktop pointers only. */
export default function Interactions() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const lab = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    const $$ = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

    // Spotlight follows the pointer on bento cards
    $$(".bx").forEach((b) =>
      b.addEventListener(
        "pointermove",
        (e) => {
          const r = b.getBoundingClientRect();
          b.style.setProperty("--mx", e.clientX - r.left + "px");
          b.style.setProperty("--my", e.clientY - r.top + "px");
        },
        { signal }
      )
    );

    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    if (!fine || prefersReducedMotion()) return () => ac.abort();

    document.body.classList.add("has-cursor");
    let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my, raf = 0;
    window.addEventListener(
      "mousemove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (dot.current) dot.current.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
      },
      { signal }
    );
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    document.addEventListener(
      "mouseover",
      (e) => {
        const r = ring.current;
        if (!r) return;
        const t = (e.target as Element).closest?.("[data-cursor], a, button");
        if (!t) return r.classList.remove("hover", "label");
        const l = t.getAttribute("data-cursor");
        if (l) {
          if (lab.current) lab.current.textContent = l;
          r.classList.add("label");
          r.classList.remove("hover");
        } else {
          r.classList.add("hover");
          r.classList.remove("label");
        }
      },
      { signal }
    );

    $$(".magnetic").forEach((m) => {
      m.addEventListener(
        "mousemove",
        (e) => {
          const r = m.getBoundingClientRect();
          const x = e.clientX - r.left - r.width / 2;
          const y = e.clientY - r.top - r.height / 2;
          m.style.transition = "";
          m.style.transform = `translate(${x * 0.3}px,${y * 0.4}px)`;
        },
        { signal }
      );
      m.addEventListener(
        "mouseleave",
        () => {
          m.style.transition = "transform .6s cubic-bezier(.2,.8,.2,1)";
          m.style.transform = "";
        },
        { signal }
      );
    });

    $$(".card:not(.end)").forEach((c) => {
      const inn = c.querySelector<HTMLElement>(".card-in");
      if (!inn) return;
      c.addEventListener(
        "mousemove",
        (e) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          inn.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
        },
        { signal }
      );
      c.addEventListener("mouseleave", () => (inn.style.transform = ""), { signal });
    });

    return () => {
      ac.abort();
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="cursor" ref={dot} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true">
        <span ref={lab} />
      </div>
    </>
  );
}
