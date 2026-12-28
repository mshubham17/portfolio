import { useRef, useState } from "react";
import { PROJECTS } from "@/data";
import { Section, OutLink, Tag } from "@/components/ui";

function Media({ p, className = "", sizes }) {
  const href = p.live || p.code;
  const Tag = href ? "a" : "div";
  return (
    <Tag
      {...(href ? { href, target: "_blank", rel: "noreferrer", tabIndex: -1, "aria-hidden": "true" } : {})}
      className={`graph group/media relative block overflow-hidden border border-line bg-surface ${className}`}
    >
      <img
        src={p.image}
        alt=""
        width={p.width}
        height={p.height}
        sizes={sizes}
        loading="lazy"
        decoding="async"
        className="media-img h-full w-full object-cover object-top transition-[transform,filter] duration-[1.2s] ease-out-expo group-hover/media:scale-[1.035][filter:saturate(.85)]group-hover/media:[filter:saturate(1)]"
      />
      <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5" />
      {p.caption && (
        <span className="eyebrow absolute bottom-0 left-0 bg-bg/85 px-2.5 py-1.5 !text-[10px] backdrop-blur-sm">{p.caption}</span>
      )}
    </Tag>
  );
}

function Links({ p }) {
  return (
    <p className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
      {p.live && <OutLink href={p.live}>Live demo<span className="sr-only">: {p.title}</span></OutLink>}
      {p.code ? (
        <OutLink href={p.code}>Source<span className="sr-only">: {p.title}</span></OutLink>
      ) : (
        <span className="font-mono text-[12px] text-mute">Source not public</span>
      )}
    </p>
  );
}

function Card({ p, i }) {
  return (
    <article className="group flex flex-col" aria-labelledby={`proj-${i}`} data-reveal style={{ "--d": i % 2 }}>
      <Media p={p} className="aspect-[16/10]" sizes="(min-width: 768px) 420px, 100vw" />
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 id={`proj-${i}`} className="display text-[1.5rem] font-[400] leading-tight">{p.title}</h3>
        {p.year && <p className="eyebrow shrink-0">{p.year}</p>}
      </div>
      <p className="mt-3 text-soft">{p.blurb}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
      <div className="mt-auto pt-6"><div className="border-t border-line pt-4"><Links p={p} /></div></div>
    </article>
  );
}

const VISIBLE = 2;

export function Projects() {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const shown = open ? PROJECTS : PROJECTS.slice(0, VISIBLE);

  const toggle = () => {
    setOpen(!open);
    if (open) requestAnimationFrame(() => button.current?.scrollIntoView({ block: "center" }));
  };

  return (
    <Section id="projects" title="Some things I've built along the way.">
      <div id="project-list" className="mt-14 grid gap-x-8 gap-y-20 md:grid-cols-2">
        {shown.map((p, i) => <Card key={p.title} p={p} i={i} />)}
      </div>
      {PROJECTS.length > VISIBLE && (
        <div className="mt-16 flex justify-center">
          <button
            ref={button}
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="project-list"
            className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-mute/40 bg-surface px-6 py-3 text-[15px] text-ink transition-colors duration-300 hover:border-ink"
          >
            {open ? "Show fewer projects" : "Show more projects"}
            <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
              <path d="M2 4l4 4 4-4" />
            </svg>
          </button>
        </div>
      )}
    </Section>
  );
}
