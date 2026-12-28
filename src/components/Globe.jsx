import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/hooks";

const RAD = Math.PI / 180;
const ORBIT = 1.09;
const RETURN_AFTER = 3000;

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 size;
uniform float radius;
uniform vec2 center;
uniform vec3 sun;
uniform sampler2D earth;
const float PI = 3.14159265359;
void main() {
  vec2 p = (gl_FragCoord.xy - size * 0.5) / radius;
  float d = length(p);
  float px = 1.0 / radius;
  float disc = 1.0 - smoothstep(1.0 - px, 1.0 + px, d);
  float halo = d > 1.0 ? pow(max(0.0, 1.0 - (d - 1.0) / 0.12), 2.5) * 0.35 : 0.0;
  float z = sqrt(max(0.0, 1.0 - d * d));
  float s = sin(center.y);
  float c = cos(center.y);
  float lat = asin(clamp(p.y * c + z * s, -1.0, 1.0));
  float lon = center.x + atan(p.x, z * c - p.y * s);
  vec3 tex = texture2D(earth, vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI)).rgb;
  float day = smoothstep(-0.12, 0.22, dot(vec3(p, z), sun));
  vec3 lit = tex * 1.35 + 0.02;
  vec3 dark = tex * 0.34 + vec3(0.01, 0.015, 0.035);
  vec3 col = mix(dark, lit, day);
  col += vec3(0.32, 0.55, 0.9) * pow(1.0 - z, 3.0) * mix(0.18, 0.5, day);
  vec3 glow = vec3(0.42, 0.64, 0.95);
  gl_FragColor = vec4(col * disc + glow * halo * (1.0 - disc), disc + halo * (1.0 - disc));
}`;

function createEarth(canvas, onReady) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl || gl.isContextLost()) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const at = Object.fromEntries(["size", "radius", "center", "sun"].map((n) => [n, gl.getUniformLocation(program, n)]));

  const earth = { ready: false };
  const image = new Image();
  image.onload = () => {
    if (gl.isContextLost()) return;
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    earth.ready = true;
    onReady();
  };
  image.src = "/earth.jpg";
  earth.draw = (radius, view, sun) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at.size, canvas.width, canvas.height);
    gl.uniform1f(at.radius, radius);
    gl.uniform2f(at.center, view.lon * RAD, view.lat * RAD);
    gl.uniform3f(at.sun, ...sun);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  return earth;
}

function project(lat, lon, view) {
  const f = lat * RAD;
  const f0 = view.lat * RAD;
  const d = (lon - view.lon) * RAD;
  return [
    Math.cos(f) * Math.sin(d),
    Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(d),
    Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(d),
  ];
}

function subsolar(date) {
  const day = (date - Date.UTC(date.getUTCFullYear(), 0, 0)) / 864e5;
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60;
  return [-23.44 * Math.cos(((day + 10) * 2 * Math.PI) / 365.24), (12 - hours) * 15];
}

const toVec = (p) => project(p.latitude, p.longitude, { lat: 0, lon: 0 });

function smoothTrack(points) {
  const out = [];
  points.forEach((p, i) => {
    const b = toVec(p);
    if (i) {
      const a = toVec(points[i - 1]);
      const angle = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
      const steps = Math.ceil(angle / (3 * RAD));
      for (let k = 1; k < steps; k++) {
        const v = a.map((n, j) => n + (b[j] - n) * (k / steps));
        const l = Math.hypot(...v);
        out.push([Math.asin(v[1] / l) / RAD, Math.atan2(v[0], v[2]) / RAD]);
      }
    }
    out.push([p.latitude, p.longitude]);
  });
  return out;
}

const turn = (from, to) => ((((to - from) % 360) + 540) % 360) - 180;

export function Globe({ now, past, future }) {
  const box = useRef(null);
  const glRef = useRef(null);
  const inkRef = useRef(null);
  const data = useRef({ now: null, past: [], future: [], version: 0 });

  useEffect(() => {
    data.current = {
      now,
      past: smoothTrack(now ? [...past, now] : past),
      future: smoothTrack(now ? [now, ...future] : future),
      version: data.current.version + 1,
    };
  }, [now, past, future]);

  useEffect(() => {
    const el = box.current;
    const glCanvas = glRef.current;
    const canvas = inkRef.current;
    const ctx = canvas.getContext("2d");
    const still = prefersReducedMotion();
    const view = { lat: 18, lon: 78 };
    let w = 0;
    let h = 0;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    let last = "";
    let drag = null;
    let released = -Infinity;
    let earth = createEarth(glCanvas, () => { last = ""; });

    const draw = () => {
      const { now: iss, past: before, future: after } = data.current;
      const css = getComputedStyle(document.documentElement);
      const color = (n) => css.getPropertyValue(n).trim();
      const r = Math.min(w, h) * 0.42;
      const cx = w / 2;
      const cy = h / 2;
      earth?.draw(r * dpr, view, project(...subsolar(new Date()), view));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const line = (points, lift) => {
        ctx.beginPath();
        let pen = false;
        for (const [lat, lon] of points) {
          const [x, y, z] = project(lat, lon, view);
          const seen = z > 0 || Math.hypot(x, y) * lift > 1;
          const at = [cx + x * lift * r, cy - y * lift * r];
          if (seen && pen) ctx.lineTo(...at);
          else if (seen) ctx.moveTo(...at);
          pen = seen;
        }
        ctx.stroke();
      };

      if (!earth?.ready) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, 7);
        ctx.fillStyle = color("--surface");
        ctx.fill();
        ctx.strokeStyle = color("--mute");
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.globalAlpha = 0.5;
        const span = Array.from({ length: 61 }, (_, i) => i);
        for (let lon = -180; lon < 180; lon += 30) line(span.map((i) => [i * 3 - 90, lon]), 1);
        for (let lat = -60; lat <= 60; lat += 30) line(span.map((i) => [lat, i * 6 - 180]), 1);
        ctx.globalAlpha = 1;
      }

      ctx.lineJoin = "round";
      ctx.strokeStyle = "#ff6a3d";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 4]);
      line(after, ORBIT);
      ctx.setLineDash([]);
      ctx.lineWidth = 1.8;
      line(before, ORBIT);

      if (!iss) return;
      const [x, y, z] = project(iss.latitude, iss.longitude, view);
      if (z <= 0 && Math.hypot(x, y) * ORBIT <= 1) return;
      const dot = (size, fill, alpha) => {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(cx + x * ORBIT * r, cy - y * ORBIT * r, size, 0, 7);
        ctx.fill();
        ctx.globalAlpha = 1;
      };
      dot(12, "#ff6a3d", 0.28);
      dot(5.5, "#ffffff", 1);
      dot(4, "#ff6a3d", 1);
    };

    const loop = (t) => {
      frame = visible ? requestAnimationFrame(loop) : 0;
      const { now: iss, version } = data.current;
      if (iss && !drag && t - released > RETURN_AFTER) {
        const ease = still ? 1 : 0.045;
        view.lat += (iss.latitude * 0.55 - view.lat) * ease;
        view.lon += turn(view.lon, iss.longitude + 16) * ease;
      }
      const key = [view.lat.toFixed(2), view.lon.toFixed(2), version, w, h, dpr, document.documentElement.className].join();
      if (key === last || !w) return;
      last = key;
      draw();
    };

    const resize = new ResizeObserver(() => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      for (const c of [glCanvas, canvas]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      last = "";
    });
    resize.observe(el);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    seen.observe(el);

    const down = (e) => {
      if (e.button) return;
      drag = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!drag) return;
      const k = 57.3 / (Math.min(w, h) * 0.42);
      view.lon -= (e.clientX - drag.x) * k;
      view.lat = Math.max(-80, Math.min(80, view.lat + (e.clientY - drag.y) * k));
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => {
      if (!drag) return;
      drag = null;
      released = performance.now();
    };
    const lost = () => { earth = null; last = ""; };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    glCanvas.addEventListener("webglcontextlost", lost);
    frame = requestAnimationFrame(loop);

    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      glCanvas.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    <div ref={box} className="relative aspect-[8/5] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing">
      <canvas ref={glRef} className="absolute inset-0 h-full w-full" />
      <canvas ref={inkRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
