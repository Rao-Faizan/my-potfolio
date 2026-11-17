"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/ready";

type Kind = "ok" | "w" | "e";
type LogRow = { id: number; ts: string; kind: Kind; msg: string };

const SERVERS = [
  { name: "web-01", v: 38 },
  { name: "lms-01", v: 54 },
  { name: "db-01", v: 61 },
  { name: "mail-01", v: 22 },
  { name: "cms-01", v: 30 },
];

const EVENTS: [Kind, string][] = [
  ["ok", "GET /login 200 lms-01 38ms"], ["ok", "health check passed web-01"],
  ["w", "cpu 81% db-01, watching"], ["e", "ssh brute force blocked 185.220.x.x"],
  ["ok", "backup completed db-01"], ["ok", "deploy cms@main succeeded"],
  ["w", "disk 78% mail-01"], ["e", "5 failed logins, ip banned 45.155.x.x"],
  ["ok", "ssl renewed ait.iak.ngo"], ["ok", "uptime check 200 all.iak.ngo"],
  ["ok", "GET /dashboard 200 ams-01 52ms"], ["w", "slow query 1.2s db-01"],
];
const LABEL: Record<Kind, string> = { ok: "OK", w: "WARN", e: "BLOCK" };
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Demo of the monitoring dashboard. All numbers are simulated in the browser. */
export default function Dashboard() {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [servers, setServers] = useState(SERVERS);
  const [req, setReq] = useState(418);
  const [cpu, setCpu] = useState(32);
  const [threats, setThreats] = useState(1284);
  const [log, setLog] = useState<LogRow[]>([]);

  useEffect(() => {
    const canvas = cv.current, el = root.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !el || !ctx) return;
    const reduce = prefersReducedMotion();

    const reqs = Array.from({ length: 60 }, (_, i) => 380 + Math.sin(i / 5) * 40 + Math.random() * 30);
    const cpus = Array.from({ length: 60 }, (_, i) => 30 + Math.cos(i / 7) * 8 + Math.random() * 5);
    let ev = 0, id = 0;
    const nextRow = (): LogRow => {
      const [kind, msg] = EVENTS[ev++ % EVENTS.length];
      return { id: id++, ts: new Date().toLocaleTimeString("en-GB"), kind, msg };
    };
    setLog(Array.from({ length: 7 }, nextRow));

    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(255,255,255,.05)";
      ctx.lineWidth = 1;
      for (let g = 1; g < 4; g++) {
        ctx.beginPath();
        ctx.moveTo(0, (h * g) / 4);
        ctx.lineTo(w, (h * g) / 4);
        ctx.stroke();
      }
      const line = (arr: number[], min: number, max: number, c1: string, c2: string, fill: boolean) => {
        ctx.beginPath();
        arr.forEach((v, i) => {
          const x = (i / (arr.length - 1)) * w;
          const y = h - ((v - min) / (max - min)) * h * 0.9 - 4;
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, c1);
        g.addColorStop(1, c2);
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.stroke();
        if (fill) {
          ctx.lineTo(w, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          const f = ctx.createLinearGradient(0, 0, 0, h);
          f.addColorStop(0, "rgba(139,92,246,.28)");
          f.addColorStop(1, "rgba(139,92,246,0)");
          ctx.fillStyle = f;
          ctx.fill();
        }
      };
      line(reqs, 250, 520, "#8B5CF6", "#A78BFA", true);
      line(cpus, 0, 100, "#22D3EE", "#67E8F9", false);
    };
    draw();
    window.addEventListener("resize", draw);

    let on = false;
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting));
    io.observe(el);

    const iv = window.setInterval(() => {
      if (!on || reduce) return;
      const r = clamp(reqs[reqs.length - 1] + (Math.random() - 0.5) * 60, 260, 510);
      reqs.push(r);
      reqs.shift();
      const c = clamp(cpus[cpus.length - 1] + (Math.random() - 0.5) * 10, 12, 88);
      cpus.push(c);
      cpus.shift();
      setReq(Math.round(r));
      setCpu(Math.round(c));
      const deltas = SERVERS.map(() => (Math.random() - 0.5) * 14);
      setServers((list) => list.map((s, i) => ({ ...s, v: clamp(s.v + deltas[i], 8, 92) })));
      draw();
      if (Math.random() > 0.35) {
        const row = nextRow();
        if (row.kind === "e") {
          const add = 1 + Math.floor(Math.random() * 3);
          setThreats((t) => t + add);
        }
        setLog((l) => [...l, row].slice(-9));
      }
    }, 1000);

    return () => {
      window.clearInterval(iv);
      io.disconnect();
      window.removeEventListener("resize", draw);
    };
  }, []);

  const up = servers.length + 7;

  return (
    <div className="dash" ref={root} aria-label="Demo of the monitoring dashboard with simulated data">
      <div className="dash-top">
        <div className="dots"><i /><i /><i /></div>
        <span>infra-monitor / overview</span>
        <span className="live"><i />Live</span>
      </div>
      <div className="dash-body">
        <div className="tile">
          <div className="k">Servers up</div>
          <div className="v">{up}<small>/{up}</small></div>
        </div>
        <div className="tile">
          <div className="k">Avg CPU</div>
          <div className="v">{cpu}<small>%</small></div>
        </div>
        <div className="tile">
          <div className="k">Req / sec</div>
          <div className="v">{req}</div>
        </div>
        <div className="tile">
          <div className="k">Threats blocked</div>
          <div className="v">{threats.toLocaleString("en-US")}</div>
        </div>
        <div className="tile chart">
          <div className="hd">
            <span>Traffic, last 60s</span>
            <span>
              <b style={{ background: "var(--violet)" }} />requests
              <b className="gap" style={{ background: "var(--cyan)" }} />cpu
            </span>
          </div>
          <canvas className="chart-cv" ref={cv} />
        </div>
        <div className="tile servers">
          {servers.map((s) => (
            <div className={`srv${s.v > 80 ? " warn" : ""}`} key={s.name}>
              <i />
              <span>{s.name}</span>
              <span className="pct">{Math.round(s.v)}%</span>
              <div className="bar"><b style={{ width: `${s.v}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="tile log" aria-hidden="true">
          {log.map((r) => (
            <div key={r.id}>
              <span className="t">{r.ts}</span> <span className={r.kind}>{LABEL[r.kind]}</span> {r.msg}
            </div>
          ))}
        </div>
      </div>
      <div className="dash-note">Demo with simulated data. The real dashboard runs on Al-Khair&apos;s private network.</div>
    </div>
  );
}
