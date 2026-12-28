import { useEffect, useState } from "react";
import { Globe } from "@/components/Globe";
import { Arrow } from "@/components/ui";

const API = "https://api.wheretheiss.at/v1/satellites/25544";
const STEP = 5 * 60;
const POLL = 6000;

const fmtCoord = (v, pos, neg) => `${Math.abs(v).toFixed(2)}° ${v >= 0 ? pos : neg}`;

export function IssReadout({ liveUrl }) {
  const [now, setNow] = useState(null);
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    let timer = 0;
    const ctrl = new AbortController();

    const t0 = Math.floor(Date.now() / 1000);
    const stamps = (from) => Array.from({ length: 10 }, (_, i) => t0 + (from + i) * STEP).join(",");
    Promise.all([
      fetch(`${API}/positions?timestamps=${stamps(-9)}`, { signal: ctrl.signal }).then((r) => r.json()),
      fetch(`${API}/positions?timestamps=${stamps(1)}`, { signal: ctrl.signal }).then((r) => r.json()),
    ])
      .then(([p, f]) => {
        if (!alive || !Array.isArray(p) || !Array.isArray(f)) return;
        setPast(p);
        setFuture(f);
      })
      .catch(() => {});

    const tick = async () => {
      if (document.hidden) { timer = setTimeout(tick, POLL); return; }
      try {
        const r = await fetch(API, { signal: ctrl.signal });
        if (!r.ok) throw new Error(String(r.status));
        const d = await r.json();
        if (!alive) return;
        setNow(d);
        setFailed(false);
        setPast((prev) => (prev.length ? [...prev.slice(-60), d] : prev));
      } catch (e) {
        if (alive && e.name !== "AbortError") setFailed(true);
      }
      if (alive) timer = setTimeout(tick, POLL);
    };
    tick();

    return () => { alive = false; clearTimeout(timer); ctrl.abort(); };
  }, []);

  return (
    <figure className="relative border border-line bg-surface/60 p-4 sm:p-5" aria-labelledby="iss-cap">
      <div className="flex items-center justify-between">
        <p className="eyebrow flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${failed ? "bg-mute" : "pulse bg-signal"}`} aria-hidden="true" />
          {failed ? "Signal lost" : "Live · ISS overhead now"}
        </p>
        <p className="font-mono text-[10.5px] text-mute">NORAD 25544</p>
      </div>

      <div className="graph relative mt-4 overflow-hidden border border-line" role="img"
        aria-label={now ? `Globe showing the ISS at ${fmtCoord(now.latitude, "N", "S")}, ${fmtCoord(now.longitude, "E", "W")}` : "Globe showing the path of the ISS, loading"}>
        <Globe now={now} past={past} future={future} />
        <span className="pointer-events-none absolute bottom-1.5 left-2 font-mono text-[9.5px] text-mute">drag to turn</span>
        <span className="pointer-events-none absolute right-2 top-1.5 font-mono text-[9.5px] text-mute">−− next orbit</span>
      </div>

      <figcaption id="iss-cap" className="mt-4">
        <p className="font-mono text-[13px] tabular-nums text-ink">
          {now ? `${fmtCoord(now.latitude, "N", "S")}  ${fmtCoord(now.longitude, "E", "W")}` : failed ? "Couldn't reach the station just now." : "Acquiring signal…"}
        </p>
        <dl className="mt-3 grid grid-cols-3 gap-3 border-t border-line pt-3">
          {[
            ["Altitude", now ? `${Math.round(now.altitude)} km` : "—"],
            ["Speed", now ? `${Math.round(now.velocity).toLocaleString("en-US")} km/h` : "—"],
            ["Light", now ? (now.visibility === "daylight" ? "Sunlit" : "In shadow") : "—"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow !text-[10px]">{k}</dt>
              <dd className="mt-0.5 font-mono text-[12.5px] tabular-nums text-soft">{v}</dd>
            </div>
          ))}
        </dl>
        <a href={liveUrl} target="_blank" rel="noreferrer" className="group mt-4 inline-flex items-center gap-1.5 text-[14px] text-soft hover:text-ink">
          <span className="ulink">Follow it in 3D in my ISS Tracker</span>
          <Arrow className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
