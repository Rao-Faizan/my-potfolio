"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { onReady, prefersReducedMotion } from "@/lib/ready";

/** Smooth scrolling plus every scroll-driven animation on the page. Renders nothing. */
export default function Motion({ projectCount }: { projectCount: number }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const ac = new AbortController();
    let lenis: Lenis | null = null;
    let ctx: gsap.Context | null = null;
    const raf = (t: number) => lenis?.raf(t * 1000);

    const off = onReady(() => {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      document.addEventListener(
        "click",
        (e) => {
          const a = (e.target as Element).closest?.('a[href^="#"]');
          const id = a?.getAttribute("href");
          if (!id || !lenis) return;
          const target = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
          if (target === null) return;
          e.preventDefault();
          lenis.scrollTo(target, { duration: 1.4 });
        },
        { signal: ac.signal }
      );

      ctx = gsap.context(() => {
        const $$ = (s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<HTMLElement>(s));

        // Hero intro
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hero h1 .ch", { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.025 })
          .from(".hero h1 .rot", { yPercent: 120, duration: 1.2 }, "-=1")
          .from(".hero-fade", { y: 30, opacity: 0, duration: 1.1, stagger: 0.12 }, "-=.9")
          .from([".logo", ".links"], { y: -30, opacity: 0, duration: 1, stagger: 0.1 }, "-=1");
        gsap.to(".hero-inner", {
          yPercent: -18, opacity: 0.2, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });

        // Marquees: speed up and lean with scroll velocity
        const mA = gsap.to(".mq-row.a", { xPercent: -50, repeat: -1, duration: 56, ease: "none" });
        const mB = gsap.fromTo(".mq-row.b", { xPercent: -50 }, { xPercent: 0, repeat: -1, duration: 64, ease: "none" });
        const skew = gsap.quickTo(".mq-row", "skewX", { duration: 0.5, ease: "power3" });
        ScrollTrigger.create({
          onUpdate: (s) => {
            const v = s.getVelocity();
            skew(gsap.utils.clamp(-12, 12, v / -300));
            const k = 1 + Math.min(4, Math.abs(v) / 800);
            mA.timeScale(k);
            mB.timeScale(k);
          },
        });

        // Section headings rise line by line
        $$(".h2").forEach((h) =>
          gsap.from($$(".ln > span", h), {
            yPercent: 110, rotate: 4, duration: 1.1, ease: "expo.out", stagger: 0.1,
            scrollTrigger: { trigger: h, start: "top 85%" },
          })
        );
        $$(".kicker").forEach((k) =>
          gsap.from(k, { opacity: 0, x: -30, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: k, start: "top 90%" } })
        );

        // About: words light up as you read, counters run up
        gsap.fromTo(
          ".reveal-text .w",
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: "#revealText", start: "top 80%", end: "bottom 45%", scrub: true } }
        );
        $$("[data-count]").forEach((n) => {
          const o = { v: 0 };
          const end = Number(n.dataset.count);
          gsap.to(o, {
            v: end, duration: 2, ease: "power3.out",
            scrollTrigger: { trigger: n, start: "top 88%" },
            onStart: () => { n.textContent = "0"; },
            onUpdate: () => { n.textContent = String(Math.round(o.v)); },
          });
        });
        gsap.from(".stat", { x: -40, opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 80%" } });

        // Building now
        gsap.from(".ops-item", { y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ops-list", start: "top 80%" } });
        gsap.from(".dash", { y: 100, rotateX: 12, opacity: 0, duration: 1.4, ease: "expo.out", transformPerspective: 1200, scrollTrigger: { trigger: ".dash", start: "top 85%" } });

        // Work: pinned horizontal scroll on desktop, simple reveal on phones
        const mm = gsap.matchMedia();
        mm.add("(min-width: 761px)", () => {
          const track = document.getElementById("track")!;
          const rail = document.getElementById("hRail");
          const idx = document.getElementById("hIdx");
          const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
          const tw = gsap.to(track, {
            x: () => -dist(), ease: "none",
            scrollTrigger: {
              trigger: "#hwrap", start: "center center", end: () => "+=" + dist(),
              pin: true, scrub: 1, invalidateOnRefresh: true,
              onUpdate: (s) => {
                if (rail) rail.style.width = s.progress * 100 + "%";
                if (idx) idx.textContent = String(Math.min(projectCount, Math.floor(s.progress * projectCount) + 1)).padStart(2, "0");
              },
            },
          });
          $$(".card .cover .bgx").forEach((b) =>
            gsap.fromTo(b, { xPercent: -6 }, {
              xPercent: 6, ease: "none",
              scrollTrigger: { trigger: b.closest(".card"), containerAnimation: tw, start: "left right", end: "right left", scrub: true },
            })
          );
        });
        mm.add("(max-width: 760px)", () => {
          $$(".card").forEach((c) =>
            gsap.from(c, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%" } })
          );
        });

        // Stack
        gsap.from(".bx", { y: 70, opacity: 0, scale: 0.96, stagger: 0.1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: "#bento", start: "top 80%" } });

        // Contact
        gsap.from("#bigA .wv", { yPercent: 100, opacity: 0, stagger: 0.035, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".big", start: "top 85%" } });
        gsap.from(".big .row2", { xPercent: -15, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".big", start: "top 80%" } });
        gsap.fromTo(".contact .glow", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "center center", scrub: true } });
        gsap.from(".contact-row > *", { y: 40, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".contact-row", start: "top 90%" } });
      });

      // Fonts change heading heights; re-measure once they land.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });

    return () => {
      off();
      ac.abort();
      ctx?.revert();
      gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, [projectCount]);

  return null;
}
