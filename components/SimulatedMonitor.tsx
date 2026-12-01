"use client";

import { useEffect, useRef, useState } from "react";

type Kind = "ok" | "warn" | "block";
type Row = { id: number; ts: string; kind: Kind; msg: string };

const HOSTS = ["web-01", "lms-01", "db-01", "mail-01", "cms-01"];
const EVENTS: [Kind, string][] = [
  ["ok", "health check passed web-01"], ["ok", "GET /login 200 lms-01 41ms"],
  ["warn", "cpu 82% db-01"], ["block", "ssh brute force blocked"],
  ["ok", "backup completed db-01"], ["ok", "deploy cms@main succeeded"],
  ["warn", "disk 78% mail-01"], ["block", "5 failed logins, ip banned"],
  ["ok", "certificate renewed"], ["ok", "uptime check 200"], ["warn", "slow query 1.2s db-01"],
];
const TAG: Record<Kind, string> = { ok: "OK", warn: "WARN", block: "BLOCK" };
const TONE: Record<Kind, string> = { ok: "text-signal-hi", warn: "text-amber-hi", block: "text-[#f19a8e]" };
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/**
 * Preview of the monitoring dashboard being built.
 * Every number is generated in the browser. None of it is a real server.
 */
export default function SimulatedMonitor() {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [load, setLoad] = useState(HOSTS.map((_, i) => [34, 52, 61, 22, 30][i]));
  const [cpu, setCpu] = useState(34);
  const [rps, setRps] = useState(412);
  const [blocked, setBlocked] = useState(128);
  const [log, setLog] = useState<Row[]>([]);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = cv.current, el = root.current, ctx = canvas?.getContext("2d");
    if (!canvas || !el || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setPaused(true);

    const req = Array.from({ length: 60 }, (_, i) => 380 + Math.sin(i / 5) * 40 + Math.random() * 30);
    const cpus = Array.from({ length: 60 }, (_, i) => 32 + Math.cos(i / 7) * 8 + Math.random() * 5);
    let ev = 0, id = 0;
    const next = (): Row => {
      const [kind, msg] = EVENTS[ev++ % EVENTS.length];
      return { id: id++, ts: new Date().toLocaleTimeString("en-GB"), kind, msg };
    };
    setLog(Array.from({ length: 6 }, next));

    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(201,209,220,.09)";
      ctx.lineWidth = 1;
      for (let g = 1; g < 4; g++) { ctx.beginPath(); ctx.moveTo(0, (h * g) / 4 + 0.5); ctx.lineTo(w, (h * g) / 4 + 0.5); ctx.stroke(); }
      const line = (arr: number[], min: number, max: number, color: string, fill?: string) => {
        ctx.beginPath();
        arr.forEach((v, i) => {
          const x = (i / (arr.length - 1)) * w, y = h - ((v - min) / (max - min)) * h * 0.88 - 4;
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        });
        ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke();
        if (fill) { ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
      };
      line(req, 250, 520, "#f1efea", "rgba(241,239,234,.06)");
      line(cpus, 0, 100, "#6fd3a4");
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);

    let on = false;
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting));
    io.observe(el);
    const iv = window.setInterval(() => {
      if (!on || pausedRef.current) return;
      const r = clamp(req[req.length - 1] + (Math.random() - 0.5) * 60, 260, 510);
      const c = clamp(cpus[cpus.length - 1] + (Math.random() - 0.5) * 10, 12, 88);
      req.push(r); req.shift(); cpus.push(c); cpus.shift();
      setRps(Math.round(r)); setCpu(Math.round(c));
      const d = HOSTS.map(() => (Math.random() - 0.5) * 14);
      setLoad((l) => l.map((v, i) => clamp(v + d[i], 8, 92)));
      draw();
      if (Math.random() > 0.4) {
        const row = next();
        if (row.kind === "block") setBlocked((b) => b + 1);
        setLog((l) => [...l, row].slice(-6));
      }
    }, 1200);

    return () => { window.clearInterval(iv); io.disconnect(); ro.disconnect(); };
  }, []);

  return (
    <div ref={root} className="overflow-hidden rounded-[3px] bg-ink-2 ring-1 ring-ink-line" role="group" aria-label="Simulated preview of the monitoring dashboard">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line px-4 py-3">
        <span className="font-mono text-[0.8125rem] text-mist">infra-monitor / overview</span>
        <span className="ui inline-flex items-center gap-2 rounded-full bg-amber-hi/10 px-3 py-1 text-[0.8125rem] font-semibold text-amber-hi ring-1 ring-amber-hi/30">
          <span className="dot bg-amber-hi" aria-hidden="true" />
          Simulated data, not live metrics
        </span>
      </div>

      <dl className="grid grid-cols-2 border-b border-ink-line sm:grid-cols-4">
        {[
          ["Hosts", `${HOSTS.length}`],
          ["Avg CPU", `${cpu}%`],
          ["Requests / s", `${rps}`],
          ["Blocked logins", `${blocked}`],
        ].map(([k, v], i) => (
          <div key={k} className={`px-4 py-3 ${i % 2 === 0 ? "border-r" : "sm:border-r"} ${i < 2 ? "border-b sm:border-b-0" : ""} border-ink-line last:border-r-0`}>
            <dt className="ui text-[0.75rem] text-mist">{k}</dt>
            <dd className="mt-0.5 font-mono text-[1.375rem] tabular-nums text-paper">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="border-b border-ink-line px-4 pb-2 pt-3">
        <div className="ui flex justify-between text-[0.75rem] text-mist">
          <span>Last 60 samples</span>
          <span className="flex gap-4">
            <span className="flex items-center gap-1.5"><span className="h-px w-3 bg-paper" />requests</span>
            <span className="flex items-center gap-1.5"><span className="h-px w-3 bg-signal-hi" />cpu</span>
          </span>
        </div>
        <canvas ref={cv} className="mt-2 block h-28 w-full" aria-hidden="true" />
      </div>

      <div className="grid md:grid-cols-[0.9fr_1.1fr]">
        <ul className="border-b border-ink-line px-4 py-3 md:border-b-0 md:border-r">
          {HOSTS.map((h, i) => (
            <li key={h} className="grid grid-cols-[auto_1fr_2.5rem] items-center gap-x-3 py-1.5 font-mono text-[0.75rem]">
              <span className={`dot ${load[i] > 80 ? "bg-amber-hi" : "bg-signal-hi"}`} aria-hidden="true" />
              <span className="text-paper/85">{h}</span>
              <span className="text-right tabular-nums text-mist">{Math.round(load[i])}%</span>
              <span className="col-span-3 mt-1 h-1 overflow-hidden rounded-full bg-ink-line">
                <span className={`block h-full rounded-full transition-[width] duration-700 ${load[i] > 80 ? "bg-amber-hi" : "bg-paper/70"}`} style={{ width: `${load[i]}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <div className="flex h-[184px] flex-col justify-end overflow-hidden px-4 py-3 font-mono text-[0.75rem] leading-[1.75]" aria-hidden="true">
          {log.map((r) => (
            <div key={r.id} className="truncate text-mist">
              <span className="text-mist/60">{r.ts}</span> <span className={TONE[r.kind]}>{TAG[r.kind]}</span> {r.msg}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-ink-line px-4 py-2.5">
        <p className="ui text-[0.75rem] text-mist">Generated in your browser. The real dashboard runs on a private network.</p>
        <button type="button" onClick={() => setPaused((p) => !p)} className="ui min-h-8 rounded-full px-3 text-[0.75rem] font-semibold text-paper ring-1 ring-ink-line hover:ring-mist">
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </div>
  );
}
