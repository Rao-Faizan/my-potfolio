"use client";

import { useEffect, useRef, useState } from "react";
import type * as T3 from "three";

export const LAYERS = [
  { name: "Interface", note: "What people see and touch" },
  { name: "API", note: "Rules, auth and endpoints" },
  { name: "Data", note: "Records that must stay correct" },
  { name: "Infrastructure", note: "Servers that must stay up" },
];

const W = 6, D = 4, GAP = 1.85;
const layerY = (i: number) => (1.5 - i) * GAP;

/**
 * The hero's systems stack: four layers with requests travelling down and
 * responses travelling back up. Hover (or tap) a layer to highlight it.
 * Renders an SVG drawing first, and swaps in WebGL once it is ready.
 */
export default function StackModel() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);
  activeRef.current = active;

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const el = canvas.current, box = wrap.current;
      if (disposed || !el || !box) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return; // keep the SVG drawing
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      cam.position.set(0, 0, 24);
      const root = new THREE.Group();
      root.rotation.set(0.52, -0.72, 0);
      scene.add(root);

      const C = {
        face: new THREE.Color("#18263f"),
        faceHi: new THREE.Color("#1f3252"),
        edge: new THREE.Color("#c9d1dc"),
        paper: new THREE.Color("#f1efea"),
        signal: new THREE.Color("#6fd3a4"),
        grid: new THREE.Color("#3a4a66"),
      };
      const disposables: { dispose: () => void }[] = [];
      const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

      type Layer = { group: T3.Group; face: T3.Mesh; faceMat: T3.MeshBasicMaterial; edgeMat: T3.LineBasicMaterial; y: number };
      const layers: Layer[] = [];
      const slab = track(new THREE.BoxGeometry(W, 0.07, D));
      const slabEdges = track(new THREE.EdgesGeometry(slab));

      // inner grid lines for each slab
      const gridPts: number[] = [];
      for (let x = -W / 2 + 1; x < W / 2; x += 1) gridPts.push(x, 0.04, -D / 2, x, 0.04, D / 2);
      for (let z = -D / 2 + 1; z < D / 2; z += 1) gridPts.push(-W / 2, 0.04, z, W / 2, 0.04, z);
      const gridGeo = track(new THREE.BufferGeometry());
      gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(gridPts, 3));
      const gridMat = track(new THREE.LineBasicMaterial({ color: C.grid, transparent: true, opacity: 0.55 }));

      const detailMat = track(new THREE.LineBasicMaterial({ color: C.edge, transparent: true, opacity: 0.5 }));
      const outlined = (geo: T3.BufferGeometry, x: number, y: number, z: number) => {
        const e = track(new THREE.EdgesGeometry(track(geo)));
        const l = new THREE.LineSegments(e, detailMat);
        l.position.set(x, y, z);
        return l;
      };
      const leds: T3.Vector3[] = [];

      LAYERS.forEach((_, i) => {
        const g = new THREE.Group();
        const faceMat = track(new THREE.MeshBasicMaterial({ color: C.face, transparent: true, opacity: 0.92 }));
        const face = new THREE.Mesh(slab, faceMat);
        face.userData.layer = i;
        const edgeMat = track(new THREE.LineBasicMaterial({ color: C.edge, transparent: true, opacity: 0.6 }));
        g.add(face, new THREE.LineSegments(slabEdges, edgeMat), new THREE.LineSegments(gridGeo, gridMat));

        if (i === 0) {
          // interface: three panels on the surface
          g.add(outlined(new THREE.BoxGeometry(2.4, 0.02, 1.6), -1.4, 0.06, -0.6));
          g.add(outlined(new THREE.BoxGeometry(1.6, 0.02, 1.6), 1.3, 0.06, -0.6));
          g.add(outlined(new THREE.BoxGeometry(4.6, 0.02, 0.9), -0.1, 0.06, 1.1));
        } else if (i === 1) {
          // API: a row of endpoints
          for (let k = 0; k < 5; k++) g.add(outlined(new THREE.BoxGeometry(0.55, 0.35, 0.55), -2 + k, 0.21, 0));
        } else if (i === 2) {
          // data: three database cylinders
          for (let k = 0; k < 3; k++) g.add(outlined(new THREE.CylinderGeometry(0.42, 0.42, 0.6, 20, 1), -1.6 + k * 1.6, 0.33, 0.1));
        } else {
          // infrastructure: two racks of servers with status lights
          for (let r = 0; r < 2; r++)
            for (let k = 0; k < 4; k++) {
              const x = -1.95 + k * 1.3, z = -0.8 + r * 1.6;
              g.add(outlined(new THREE.BoxGeometry(1.0, 0.22, 1.1), x, 0.15, z));
              leds.push(new THREE.Vector3(x + 0.35, layerY(3) + 0.27, z + 0.56));
            }
        }
        root.add(g);
        layers.push({ group: g, face, faceMat, edgeMat, y: layerY(i) });
      });

      // conduits between layers
      const conduitXZ: [number, number][] = [[-1.9, -0.6], [-0.6, 0.6], [0.6, -0.2], [1.9, 0.9], [0.0, -1.2]];
      const cPts: number[] = [];
      conduitXZ.forEach(([x, z]) => cPts.push(x, layerY(0), z, x, layerY(3), z));
      const cGeo = track(new THREE.BufferGeometry());
      cGeo.setAttribute("position", new THREE.Float32BufferAttribute(cPts, 3));
      const cMat = track(new THREE.LineDashedMaterial({ color: C.edge, transparent: true, opacity: 0.28, dashSize: 0.12, gapSize: 0.1 }));
      const conduits = new THREE.LineSegments(cGeo, cMat);
      conduits.computeLineDistances();
      root.add(conduits);

      // packets: requests travel down (paper), responses travel up (signal)
      const dotTex = (() => {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const g = c.getContext("2d")!;
        const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, "rgba(255,255,255,1)");
        gr.addColorStop(0.35, "rgba(255,255,255,.85)");
        gr.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = gr;
        g.fillRect(0, 0, 64, 64);
        return track(new THREE.CanvasTexture(c));
      })();
      const N = 14;
      const pk = new Float32Array(N * 3), pc = new Float32Array(N * 3);
      const state = Array.from({ length: N }, (_, k) => ({ c: k % conduitXZ.length, t: Math.random(), s: 0.0025 + Math.random() * 0.003, up: k % 2 === 1 }));
      const pGeo = track(new THREE.BufferGeometry());
      pGeo.setAttribute("position", new THREE.BufferAttribute(pk, 3));
      pGeo.setAttribute("color", new THREE.BufferAttribute(pc, 3));
      const pMat = track(new THREE.PointsMaterial({ size: 0.34, map: dotTex, vertexColors: true, transparent: true, depthWrite: false }));
      root.add(new THREE.Points(pGeo, pMat));

      const lGeo = track(new THREE.BufferGeometry());
      const lp = new Float32Array(leds.length * 3);
      leds.forEach((v, k) => v.toArray(lp, k * 3));
      lGeo.setAttribute("position", new THREE.BufferAttribute(lp, 3));
      const lMat = track(new THREE.PointsMaterial({ size: 0.16, map: dotTex, color: C.signal, transparent: true, depthWrite: false }));
      root.add(new THREE.Points(lGeo, lMat));

      const placePackets = () => {
        const top = layerY(0), bottom = layerY(3);
        state.forEach((s, k) => {
          const [x, z] = conduitXZ[s.c];
          const t = s.up ? 1 - s.t : s.t;
          pk[k * 3] = x; pk[k * 3 + 1] = top + (bottom - top) * t; pk[k * 3 + 2] = z;
          (s.up ? C.signal : C.paper).toArray(pc, k * 3);
        });
        pGeo.attributes.position.needsUpdate = true;
        pGeo.attributes.color.needsUpdate = true;
      };
      placePackets();

      // sizing + label projection
      const v = new THREE.Vector3();
      const size = () => {
        const w = box.clientWidth, h = box.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        // fit the stack (plus room for labels on the right) in both directions
        const t = Math.tan(((cam.fov / 2) * Math.PI) / 180);
        cam.position.z = Math.max(5.6 / t, 6.2 / (t * cam.aspect));
        cam.updateProjectionMatrix();
      };
      root.position.x = -0.9; // leave space on the right for the labels
      const corners: [number, number][] = [[W / 2, D / 2], [W / 2, -D / 2], [-W / 2, D / 2], [-W / 2, -D / 2]];
      const placeLabels = () => {
        const w = box.clientWidth, h = box.clientHeight;
        layers.forEach((L, i) => {
          const lab = labels.current[i];
          if (!lab) return;
          // anchor each label to the slab's right-most corner on screen
          let bx = -Infinity, by = 0;
          for (const [cx, cz] of corners) {
            v.set(cx, L.group.position.y, cz).applyMatrix4(root.matrixWorld).project(cam);
            if (v.x > bx) { bx = v.x; by = v.y; }
          }
          lab.style.transform = `translate(${((bx + 1) / 2) * w + 12}px, ${((1 - by) / 2) * h - 10}px)`;
        });
      };

      // hover / tap
      const ray = new THREE.Raycaster();
      const ptr = new THREE.Vector2();
      let tx = 0, ty = 0;
      const pick = (cx: number, cy: number) => {
        const r = el.getBoundingClientRect();
        ptr.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ptr, cam);
        const hit = ray.intersectObjects(layers.map((l) => l.face))[0];
        return hit ? (hit.object.userData.layer as number) : null;
      };
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5;
        ty = (e.clientY - r.top) / r.height - 0.5;
        if (e.pointerType === "mouse") setActive(pick(e.clientX, e.clientY));
      };
      const onLeave = () => { tx = ty = 0; setActive(null); };
      const onTap = (e: PointerEvent) => { if (e.pointerType !== "mouse") setActive(pick(e.clientX, e.clientY)); };
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      el.addEventListener("pointerup", onTap);

      let visible = true, raf = 0, start = performance.now();
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); });
      io.observe(box);
      const ro = new ResizeObserver(() => { size(); renderer.render(scene, cam); placeLabels(); });
      ro.observe(box);
      size();

      const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);
      const frame = (now: number) => {
        const t = (now - start) / 1000;
        layers.forEach((L, i) => {
          const k = reduce ? 1 : ease((t - 0.15 - i * 0.14) / 0.9);
          L.group.position.y = L.y + (1 - k) * 3;
          L.faceMat.opacity = 0.92 * k;
          const on = activeRef.current === i;
          L.edgeMat.opacity = (on ? 1 : activeRef.current === null ? 0.6 : 0.3) * k;
          L.faceMat.color.copy(on ? C.faceHi : C.face);
        });
        cMat.opacity = 0.28 * ease((t - 0.9) / 0.6);
        if (!reduce) {
          state.forEach((s) => { s.t += s.s; if (s.t > 1) { s.t = 0; s.c = (s.c + 2) % conduitXZ.length; } });
          placePackets();
          lMat.opacity = 0.55 + 0.45 * Math.sin(t * 2.2);
          root.rotation.y += (-0.72 + tx * 0.35 - root.rotation.y) * 0.05;
          root.rotation.x += (0.52 + ty * 0.18 - root.rotation.x) * 0.05;
        }
        root.updateMatrixWorld();
        renderer.render(scene, cam);
        placeLabels();
      };
      const loop = () => {
        raf = 0;
        if (!visible) return;
        frame(performance.now());
        if (!reduce || performance.now() - start < 100) raf = requestAnimationFrame(loop);
      };
      if (reduce) start -= 10_000;
      loop();
      setReady(true);
      // in reduced motion, re-render when hover changes
      const rerender = window.setInterval(() => { if (reduce && visible) frame(performance.now()); }, 250);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.clearInterval(rerender);
        io.disconnect();
        ro.disconnect();
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("pointerup", onTap);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
      if (disposed) cleanup();
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={wrap} className="relative h-full w-full select-none">
      {/* Drawing shown before WebGL is ready, and kept if WebGL is unavailable */}
      <svg
        viewBox="0 0 420 470"
        className={`absolute inset-0 m-auto h-full w-full max-w-[520px] transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
        aria-hidden="true"
      >
        {LAYERS.map((l, i) => {
          const cy = 90 + i * 100;
          return (
            <g key={l.name}>
              <path d={`M40 ${cy} L190 ${cy - 62} L340 ${cy} L190 ${cy + 62} Z`} fill="#18263f" stroke="#c9d1dc" strokeOpacity=".6" />
              <text x="352" y={cy + 4} fill="#9aa3b2" fontSize="13" fontFamily="var(--font-ui)">{l.name}</text>
            </g>
          );
        })}
      </svg>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      />
      {ready &&
        LAYERS.map((l, i) => (
          <div
            key={l.name}
            ref={(n) => { labels.current[i] = n; }}
            className="ui pointer-events-none absolute left-0 top-0 whitespace-nowrap will-change-transform"
            aria-hidden="true"
          >
            <span className={`block text-[0.8125rem] font-semibold transition-colors ${active === i ? "text-paper" : "text-mist"}`}>
              {l.name}
            </span>
            <span
              className={`block text-[0.75rem] text-mist transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
            >
              {l.note}
            </span>
          </div>
        ))}
      <p className="sr-only">
        Diagram of a software system as four stacked layers: interface, API, data and infrastructure, with requests
        travelling down through them and responses travelling back up.
      </p>
    </div>
  );
}
