import { PROFILE, PROJECTS } from "@/data";
import { IssReadout } from "@/components/IssReadout";
import { GitHubIcon, IconLink, LinkedInIcon, MailIcon, OutLink } from "@/components/ui";

function Rise({ text, offset = 0, className = "" }) {
  return (
    <span className={`rise ${className}`} aria-hidden="true">
      {[...text].map((c, i) => (
        <span key={i} style={{ "--i": i + offset }}>{c}</span>
      ))}
    </span>
  );
}

export function Hero() {
  const iss = PROJECTS.find((p) => p.title === "ISS Tracker");
  return (
    <section id="top" aria-labelledby="hero-h" className="relative">
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-28 sm:px-8 md:pb-24 md:pt-36">
        <p className="eyebrow fade-in flex items-center gap-2.5" style={{ "--delay": ".1s" }}>
          <span className="pulse h-2 w-2 shrink-0 rounded-full bg-[#22c55e]" aria-hidden="true" />
          Open for internships and full time roles
        </p>

        <h1 id="hero-h" className="display mt-5 text-[clamp(3.25rem,12vw,8rem)] font-[340] leading-[0.86]">
          <span className="sr-only">{PROFILE.name}</span>
          <Rise text={PROFILE.first} />
          <br />
          <Rise text={PROFILE.last} offset={PROFILE.first.length} className="md:pl-[0.9em]" />
        </h1>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="fade-in md:col-span-6" style={{ "--delay": ".75s" }}>
            <p className="eyebrow">{PROFILE.role}</p>
            <p className="mt-4 max-w-[30ch] display text-[clamp(1.3rem,2vw,1.65rem)] font-[360] leading-[1.22] tracking-[-0.015em]">
              {PROFILE.intro}
            </p>
            <p className="mt-6 max-w-[46ch] text-soft">
              Right now I'm building small web apps, wiring up an ESP32 or two, and keeping an eye on
              the sky, sometimes literally (see the panel).
            </p>
            <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 text-[15px]" aria-label="Links">
              <li><IconLink href={PROFILE.github} label="GitHub"><GitHubIcon /></IconLink></li>
              <li><IconLink href={PROFILE.linkedin} label="LinkedIn"><LinkedInIcon /></IconLink></li>
              <li><IconLink href={`mailto:${PROFILE.email}`} label="Email"><MailIcon /></IconLink></li>
              <li className="ml-2"><OutLink href={PROFILE.cv} download="Shubham_Mehta_Resume.pdf">Résumé</OutLink></li>
            </ul>
          </div>

          <div className="fade-in md:col-span-5 md:col-start-8" style={{ "--delay": "1s" }}>
            <IssReadout liveUrl={iss?.live} />
          </div>
        </div>
      </div>
    </section>
  );
}
