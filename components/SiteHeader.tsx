"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/lib/content";

const NAV = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Now", href: "/#building" },
  { label: "Approach", href: "/#approach" },
  { label: "Experience", href: "/#experience" },
];

/**
 * Fixed header. Its colours follow whatever section is underneath it:
 * any element with data-theme="dark" turns the header light-on-ink.
 */
export default function SiteHeader() {
  const [dark, setDark] = useState(true);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = 62; // just above the header's bottom edge
      const els = document.elementsFromPoint(window.innerWidth / 2, y);
      const section = els.find((el) => el instanceof HTMLElement && el.dataset.theme);
      setDark((section as HTMLElement | undefined)?.dataset.theme === "dark");
      setSolid(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("a");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>("a, button"));
      const a = items[0], b = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
      else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      menuBtn.current?.focus();
    };
  }, [open]);

  const tone = dark
    ? "text-paper " + (solid ? "bg-ink/85 border-ink-line" : "border-transparent")
    : "text-ink " + (solid ? "bg-paper/90 border-rule" : "border-transparent");

  return (
    <header
      className={`ui fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${tone} ${solid ? "" : "backdrop-blur-none"}`}
    >
      <div className="frame flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link href="/" className="flex items-baseline gap-3" aria-label={`${profile.name}, home`}>
          <span className="text-[1.375rem] font-extrabold tracking-tight [font-stretch:75%]">{profile.name}</span>
          <span className={`hidden text-[0.8125rem] lg:inline ${dark ? "text-mist" : "text-slate"}`}>
            Full-stack · Backend & AI · Infrastructure
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-3 py-2 text-[0.9375rem] font-medium transition-colors ${dark ? "text-mist hover:text-paper" : "text-slate hover:text-ink"}`}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/#contact" className={`btn ml-3 min-h-10 py-2 ${dark ? "btn-light" : "btn-dark"}`}>
            Let&apos;s connect
          </Link>
        </nav>

        <button
          ref={menuBtn}
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-x-0 bottom-0 top-16 bg-ink text-paper md:hidden"
        >
          <nav aria-label="Mobile" className="frame flex h-full flex-col pb-10 pt-6">
            {[...NAV, { label: "Contact", href: "/#contact" }].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="display-2 border-b border-ink-line py-4"
              >
                {n.label}
              </Link>
            ))}
            <p className="mt-auto text-sm text-mist">{profile.location}</p>
          </nav>
        </div>
      )}
    </header>
  );
}
