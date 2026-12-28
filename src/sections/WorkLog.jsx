import { EXPERIENCE } from "@/data";
import { Section } from "@/components/ui";

export function WorkLog() {
  return (
    <Section id="work" title="Work logs">
      <ol className="mt-12 border-t border-line" data-reveal>
        {EXPERIENCE.map((e) => (
          <li key={e.company} className="border-b border-line">
            <details className="group">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[9rem_1fr_auto] [&::-webkit-details-marker]:hidden">
                <span className="order-3 col-span-2 font-mono text-[12px] tabular-nums text-mute sm:order-none sm:col-span-1">{e.period}</span>
                <span>
                  <span className="display text-[1.2rem] font-[420]">{e.role}</span>
                  <span className="text-soft">, {e.company}</span>
                </span>
                <span className="relative h-3 w-3 self-center text-mute" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-px w-3 bg-current" />
                  <span className="absolute left-0 top-1/2 h-px w-3 rotate-90 bg-current transition-transform duration-300 group-open:rotate-0" />
                </span>
              </summary>
              <ul className="space-y-2 pb-6 text-[15.5px] text-soft sm:pl-[calc(9rem+1.5rem)]">
                {e.points.map((p) => (
                  <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-mute">{p}</li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ol>
    </Section>
  );
}
