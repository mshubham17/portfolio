import { PROFILE } from "@/data";
import { Arrow } from "@/components/ui";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-8 text-[14px] text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p>
          Made with <span role="img" aria-label="love" className="text-signal">{"\u2665\uFE0E"}</span> and lots of coffee
        </p>
        <a href="#top" className="group inline-flex items-center gap-2 text-soft hover:text-ink">
          <span className="ulink">Cleared for takeoff</span>
          <Arrow dir="up" className="group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}
