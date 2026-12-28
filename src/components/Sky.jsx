import { useEffect, useRef } from "react";

const BODY = "M22 .5C21 -2 17 -3.2 13 -3.2L-13 -3.2L-18.5 -10.5L-22 -10.5L-20 -2.6L-23 -1.6C-20 .6 -14 3 -8 3L15 3C19 3 22 2 22 .5Z";
const WINGS = "M6 .8L-6 9L-9.5 9L-4 .8ZM-14.5 -1.2L-21 1.6L-23.5 1.6L-19.5 -1.2Z";
const ENGINE = "M1 4.2H6.5Q7.6 5.5 6.5 6.8H1Q.2 5.5 1 4.2Z";
const COCKPIT = "M16.6 -2L19.4 -.8H16.6Z";
const HIT_RADIUS = 36;
const TRAIL = 150;

export function Sky() {
  const ref = useRef(null);
  const tipRef = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const tip = tipRef.current;
    const ctx = canvas.getContext("2d");
    const [body, wings, engine, cockpit] = [BODY, WINGS, ENGINE, COCKPIT].map((d) => new Path2D(d));
    const pointer = { x: -999, y: -999 };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, stars = [], raf = 0, last = 0, clock = 0;
    let plane = null;
    let nextPlane = 4000;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.floor((w * h) / 7500);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() ** 2 * 0.8 + 0.5,
        a: Math.random() * 0.35 + 0.2, ph: Math.random() * 6.28, sp: Math.random() * 0.8 + 0.3,
        z: Math.random() * 0.06 + 0.01,
      }));
    };

    const spawn = () => {
      const dir = Math.random() < 0.5 ? 1 : -1;
      const top = h * 0.14, bottom = h * 0.78;
      const ys = [top + Math.random() * (bottom - top)];
      while (ys.length < 4) {
        const next = ys[ys.length - 1] + (Math.random() - 0.5) * 0.36 * w;
        ys.push(Math.max(top, Math.min(bottom, next)));
      }
      plane = { dir, ys, t: 0, dur: 16000 + Math.random() * 6000, speed: 1 };
    };

    const pointAt = (p) => {
      const q = 1 - p;
      const [a, b, c, d] = plane.ys;
      const along = p * (w + 60) - 30;
      return {
        p,
        x: plane.dir > 0 ? along : w - along,
        y: q * q * q * a + 3 * q * q * p * b + 3 * q * p * p * c + p * p * p * d,
        pitch: Math.atan2(3 * (q * q * (b - a) + 2 * q * p * (c - b) + p * p * (d - c)), w + 60),
      };
    };
    const locate = () => pointAt(plane.t / plane.dur);

    const drawPlane = (t) => {
      const { p, x, y, pitch } = locate();
      const fade = Math.max(0, Math.min(1, p / 0.04, (1 - p) / 0.04));

      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1.2;
      const steps = 24;
      const back = (px) => pointAt(p - px / (w + 60));
      let from = back(24);
      for (let i = 1; i <= steps; i++) {
        const to = back(24 + (TRAIL * i) / steps);
        ctx.globalAlpha = 0.24 * (1 - i / steps) * fade;
        ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(to.x, to.y); ctx.stroke();
        from = to;
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(plane.dir, 1);
      ctx.rotate(pitch);
      ctx.globalAlpha = fade;
      ctx.fillStyle = "#d3cdc1"; ctx.fill(body);
      ctx.fillStyle = "#8f897d"; ctx.fill(engine); ctx.fill(wings);
      ctx.fillStyle = "#24221e"; ctx.fill(cockpit);
      for (let i = -11; i <= 13; i += 3) ctx.fillRect(i, -1.6, 1.3, 1.3);
      ctx.globalAlpha = (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t / 350))) * fade;
      ctx.fillStyle = "#ff6a3d";
      ctx.beginPath(); ctx.arc(-1, -4, 1.4, 0, 6.28); ctx.fill();
      ctx.restore();
    };

    const updateHover = () => {
      const at = plane && locate();
      const hit = !!at && Math.hypot(pointer.x - at.x, pointer.y - at.y) < HIT_RADIUS;
      if (hit) {
        const half = tip.offsetWidth / 2 + 8;
        const x = Math.max(half, Math.min(w - half, at.x));
        tip.style.transform = `translate(${x}px, ${at.y + 28}px) translateX(-50%)`;
      }
      tip.style.opacity = hit ? 1 : 0;
      if (plane) plane.speed += ((hit ? 0.12 : 1) - plane.speed) * 0.12;
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY;
      ctx.fillStyle = "#fff";
      for (const s of stars) {
        const tw = reduce ? 1 : 0.6 + 0.4 * Math.sin(t / 1000 * s.sp + s.ph);
        ctx.globalAlpha = s.a * tw;
        let y = (s.y - sy * s.z) % h; if (y < 0) y += h;
        ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.28); ctx.fill();
      }
      if (plane) drawPlane(t);
      ctx.globalAlpha = 1;
    };

    const frame = (now) => {
      const dt = Math.min(now - last, 100); last = now; clock += dt;
      if (plane) { plane.t += dt * plane.speed; if (plane.t >= plane.dur) { plane = null; nextPlane = clock + 15000 + Math.random() * 15000; } }
      else if (clock >= nextPlane) spawn();
      updateHover();
      draw(clock);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const onResize = () => { build(); if (reduce) draw(0); };

    const onPointer = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; };
    const onLeave = (e) => { if (e.pointerType !== "touch") pointer.x = pointer.y = -999; };

    build();
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    if (reduce) draw(0);
    else { start(); document.addEventListener("visibilitychange", onVis); }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
      <div
        ref={tipRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1 font-mono text-[12px] text-ink opacity-0 transition-opacity duration-200"
      >
        i love planes
      </div>
    </>
  );
}
