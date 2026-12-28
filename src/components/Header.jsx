import { useEffect, useRef, useState } from "react";
import { useActiveSection, prefersReducedMotion } from "@/lib/hooks";
import { PROFILE } from "@/data";

const NAV = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];
const IDS = NAV.map((n) => n.id);

function ThemeToggle({ theme, onToggle }) {
  const light = theme === "light";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={light ? "Switch to night theme" : "Switch to day theme"}
      title={light ? "Night" : "Day"}
      className="grid h-9 w-9 place-items-center rounded-full text-soft transition-colors hover:text-ink"
    >
      <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
        {light ? (
          <path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5 6.5 6.5 0 1 0 15.5 12.6Z" strokeLinejoin="round" />
        ) : (
          <>
            <circle cx="10" cy="10" r="3.4" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <line key={a} x1="10" y1="2" x2="10" y2="3.8" transform={`rotate(${a} 10 10)`} strokeLinecap="round" />
            ))}
          </>
        )}
      </svg>
    </button>
  );
}

export function Header({ theme, onToggleTheme }) {
  const active = useActiveSection(IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const links = () => panel.current?.querySelectorAll("a, button") ?? [];
    links()[0]?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); }
      if (e.key === "Tab") {
        const els = [menuBtn.current, ...links()];
        const i = els.indexOf(document.activeElement);
        const next = e.shiftKey ? (i <= 0 ? els.length - 1 : i - 1) : (i + 1) % els.length;
        e.preventDefault();
        els[next]?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const goMobile = (e, id) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-bg focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-baseline gap-0.5 display text-[22px] font-[460] leading-none" aria-label={`${PROFILE.name}, back to top`}>
          <span>sm</span>
          <span className="text-signal transition-transform duration-500 ease-out-expo group-hover:translate-x-1">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className={`ulink text-[14.5px] transition-colors ${active === n.id ? "text-ink" : "text-soft hover:text-ink"}`}
            >
              {n.label}
            </a>
          ))}
          <span className="h-4 w-px bg-line" aria-hidden="true" />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuBtn}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="eyebrow flex h-9 items-center gap-2 px-2 !text-ink"
          >
            {open ? "Close" : "Menu"}
            <span className="relative block h-2.5 w-4" aria-hidden="true">
              <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`} />
            </span>
          </button>
        </div>
      </div>
    </header>

      {open && (
        <div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-between overflow-y-auto bg-bg px-5 pb-10 pt-8 md:hidden"
        >
          <nav aria-label="Mobile">
            <ul>
              {NAV.map((n, i) => (
                <li key={n.id} className="border-b border-line fade-in" style={{ "--delay": `${i * 50}ms` }}>
                  <a href={`#${n.id}`} onClick={(e) => goMobile(e, n.id)} className="flex items-baseline justify-between py-4">
                    <span className="display text-[2.1rem] font-[360] leading-none">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex gap-6 text-soft">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="ulink">GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="ulink">LinkedIn</a>
            <a href={`mailto:${PROFILE.email}`} className="ulink">Email</a>
          </div>
        </div>
      )}
    </>
  );
}
