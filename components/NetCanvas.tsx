"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { onReady, prefersReducedMotion } from "@/lib/ready";

/** 3D network of servers with packets travelling between them (hero background). */
export default function NetCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const canvas = ref.current;
      if (disposed || !canvas) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return; // no WebGL: the hero still works without the background
      }
      const reduce = prefersReducedMotion();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      cam.position.z = 13;
      const group = new THREE.Group();
      scene.add(group);

      const N = window.innerWidth < 760 ? 90 : 170;
      const R = 6.2;
      const pos: number[] = [];
      const col: number[] = [];
      const cV = new THREE.Color("#8B5CF6");
      const cC = new THREE.Color("#22D3EE");
      for (let i = 0; i < N; i++) {
        const th = 2 * Math.PI * Math.random();
        const ph = Math.acos(2 * Math.random() - 1);
        const r = R * (0.75 + Math.random() * 0.35);
        pos.push(r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph));
        const c = cV.clone().lerp(cC, Math.random());
        col.push(c.r, c.g, c.b);
      }

      const sc = document.createElement("canvas");
      sc.width = sc.height = 64;
      const g2 = sc.getContext("2d")!;
      const gr = g2.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, "rgba(255,255,255,1)");
      gr.addColorStop(0.25, "rgba(255,255,255,.9)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      g2.fillStyle = gr;
      g2.fillRect(0, 0, 64, 64);
      const sprite = new THREE.CanvasTexture(sc);

      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      pg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      const nodeMat = new THREE.PointsMaterial({
        size: 0.22, map: sprite, vertexColors: true, transparent: true,
        depthWrite: false, blending: THREE.AdditiveBlending,
      });
      group.add(new THREE.Points(pg, nodeMat));

      const lp: number[] = [];
      const links: [number, number][] = [];
      for (let i = 0; i < N; i++)
        for (let j = i + 1; j < N; j++) {
          const dx = pos[i * 3] - pos[j * 3];
          const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
          const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < 3.4) {
            lp.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
            links.push([i, j]);
          }
        }
      const lg = new THREE.BufferGeometry();
      lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
      const lineMat = new THREE.LineBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.16 });
      group.add(new THREE.LineSegments(lg, lineMat));

      // packets travelling along links
      const P = Math.min(40, links.length);
      const pk = new Float32Array(P * 3);
      const pick = () => links[Math.floor(Math.random() * links.length)];
      const pkState = Array.from({ length: P }, () => ({ l: pick(), t: Math.random(), s: 0.004 + Math.random() * 0.01 }));
      const pkg = new THREE.BufferGeometry();
      pkg.setAttribute("position", new THREE.BufferAttribute(pk, 3));
      const pkMat = new THREE.PointsMaterial({
        size: 0.34, map: sprite, color: 0x9bf6ff, transparent: true,
        depthWrite: false, blending: THREE.AdditiveBlending,
      });
      group.add(new THREE.Points(pkg, pkMat));

      const ringGeo = new THREE.TorusGeometry(8.4, 0.008, 8, 200);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.25 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = 1.25;
      group.add(ring);

      let tx = 0, ty = 0, visible = true, scrollK = 0, raf = 0;
      const onMove = (e: MouseEvent) => {
        tx = e.clientX / window.innerWidth - 0.5;
        ty = e.clientY / window.innerHeight - 0.5;
      };
      const onScroll = () => {
        scrollK = Math.min(1, window.scrollY / window.innerHeight);
      };
      const size = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
        group.position.x = w > 1020 ? 3.2 : 0;
      };
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(canvas);
      window.addEventListener("mousemove", onMove);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", size);
      size();

      group.scale.setScalar(0.001);
      const offReady = onReady(() => {
        if (reduce) group.scale.setScalar(1);
        else gsap.to(group.scale, { x: 1, y: 1, z: 1, duration: 2.2, ease: "expo.out" });
      });

      const anim = () => {
        raf = requestAnimationFrame(anim);
        if (!visible) return;
        if (!reduce) group.rotation.y += 0.0016;
        group.rotation.x += (ty * 0.4 - group.rotation.x) * 0.04;
        group.rotation.z += (tx * 0.2 - group.rotation.z) * 0.04;
        cam.position.z = 13 + scrollK * 6;
        if (!reduce && P > 0) {
          for (let k = 0; k < P; k++) {
            const s = pkState[k];
            s.t += s.s;
            if (s.t > 1) { s.t = 0; s.l = pick(); }
            const [a, b] = s.l;
            for (let d = 0; d < 3; d++) pk[k * 3 + d] = pos[a * 3 + d] + (pos[b * 3 + d] - pos[a * 3 + d]) * s.t;
          }
          pkg.attributes.position.needsUpdate = true;
          ring.rotation.z += 0.001;
        }
        renderer.render(scene, cam);
      };
      anim();

      cleanup = () => {
        cancelAnimationFrame(raf);
        offReady();
        io.disconnect();
        gsap.killTweensOf(group.scale);
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", size);
        [pg, lg, pkg, ringGeo].forEach((x) => x.dispose());
        [nodeMat, lineMat, pkMat, ringMat].forEach((x) => x.dispose());
        sprite.dispose();
        renderer.dispose();
      };
      if (disposed) cleanup();
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas id="net" ref={ref} aria-hidden="true" />;
}
