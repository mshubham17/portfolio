import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/hooks";

const TAIL_MS = 220;
const TAIL_PX = 90;
const HEAD_R = 2.6;

export function Cursor() {
  const dotRef = useRef(null);
  const tailRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches) return;
    const root = document.documentElement;
    const dot = dotRef.current;
    const canvas = tailRef.current;
    const ctx = canvas.getContext("2d");
    const tail = !prefersReducedMotion();
    let points = [];
    let raf = 0;
    let x = 0, y = 0;
    const place = () => { dot.style.transform = `translate3d(${x}px, ${y}px, 0)`; };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const measure = () => {
      const head = points[points.length - 1];
      const path = [[head.x, head.y, 0]];
      let total = 0;
      for (let i = points.length - 2; i >= 0 && total < TAIL_PX; i--) {
        const [px, py] = path[path.length - 1];
        const dx = points[i].x - px, dy = points[i].y - py;
        const len = Math.hypot(dx, dy);
        if (len < 0.5) continue;
        const k = Math.min(1, (TAIL_PX - total) / len);
        total += len * k;
        path.push([px + dx * k, py + dy * k, total]);
      }
      return { path, total };
    };

    const draw = () => {
      raf = 0;
      place();
      const now = performance.now();
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      points = points.filter((p) => now - p.t < TAIL_MS);
      if (points.length < 2) return;

      const { path, total } = measure();
      if (path.length > 1) {
        const left = [], right = [];
        path.forEach(([px, py, d], i) => {
          const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)];
          const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          const r = HEAD_R * (1 - d / total);
          const nx = (-(b[1] - a[1]) / len) * r, ny = ((b[0] - a[0]) / len) * r;
          left.push([px + nx, py + ny]);
          right.unshift([px - nx, py - ny]);
        });
        const [hx, hy] = path[0];
        const rgb = root.classList.contains("light") ? "0,0,0" : "255,255,255";
        const fade = ctx.createRadialGradient(hx, hy, 0, hx, hy, Math.max(total, 1));
        fade.addColorStop(0, `rgba(${rgb},.75)`);
        fade.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = fade;
        ctx.beginPath();
        [...left, ...right].forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const hide = () => {
      dot.classList.remove("on");
      root.classList.remove("dot-cursor");
      points = [];
    };

    const onMove = (e) => {
      if (e.pointerType === "touch") return hide();
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest("input, textarea")) return hide();

      root.classList.add("dot-cursor");
      dot.classList.add("on");
      dot.classList.toggle("hover", !!target?.closest("a, button, summary, label"));
      x = e.clientX; y = e.clientY;
      if (!tail) return place();
      points.push({ x, y, t: performance.now() });
      if (!raf) raf = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(raf);
      hide();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <>
      <canvas ref={tailRef} className="cursor-tail" aria-hidden="true" />
      <div ref={dotRef} className="cursor" aria-hidden="true"><span /></div>
    </>
  );
}
