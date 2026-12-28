import { useEffect, useState } from "react";
import { ABOUT, STACK } from "@/data";
import { Section } from "@/components/ui";

function pickQuote() {
  let last = null;
  try { last = localStorage.getItem("quote"); } catch { last = null; }
  const options = ABOUT.quotes.filter((q) => q.text !== last);
  return options[Math.floor(Math.random() * options.length)];
}

function Quote() {
  const [q] = useState(pickQuote);
  useEffect(() => {
    try { localStorage.setItem("quote", q.text); } catch { return; }
  }, [q]);
  return (
    <figure className="border-l border-signal pl-5">
      <blockquote className="display text-[1.2rem] font-[340] italic leading-snug">“{q.text}”</blockquote>
      <figcaption className="eyebrow mt-3">{q.by}</figcaption>
    </figure>
  );
}

function StackList() {
  return (
    <div data-reveal style={{ "--d": 1 }}>
      <h3 className="eyebrow">Stack</h3>
      <dl className="mt-4 border-t border-line">
        {STACK.map((g) => (
          <div key={g.group} className="grid grid-cols-[9.5rem_1fr] items-baseline gap-4 border-b border-line py-3">
            <dt className="display text-[1.15rem] font-[400]">{g.group}</dt>
            <dd className="text-[14px] leading-snug text-mute">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Intro() {
  return (
    <div className="mt-12 space-y-5 text-[16.5px] text-soft" data-reveal>
      {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
      <div className="pt-7 text-ink">
        <Quote />
      </div>
    </div>
  );
}

export function About() {
  return <Section id="about" title={ABOUT.lead} main={<Intro />} side={<StackList />} />;
}
