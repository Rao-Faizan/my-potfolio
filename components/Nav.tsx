"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "./Icons";

const LINKS = [
  ["About", "#about"],
  ["Now", "#ops"],
  ["Work", "#work"],
  ["Stack", "#stack"],
];

export default function Nav() {
  const nav = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      nav.current?.classList.toggle("scrolled", y > 40);
      nav.current?.classList.toggle("hide", y > lastY && y > 500);
      lastY = y;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="progress" ref={progress} aria-hidden="true" />
      <header className="nav" ref={nav}>
        <a href="#top" className="logo" data-cursor="">
          faizan<i />
        </a>
        <nav className="links" aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a className="roll" href={href} key={href}>
              <span>{label}</span>
              <span aria-hidden="true">{label}</span>
            </a>
          ))}
          <a className="pill magnetic" href="#contact">
            Let&apos;s talk <ArrowRight />
          </a>
        </nav>
      </header>
    </>
  );
}
