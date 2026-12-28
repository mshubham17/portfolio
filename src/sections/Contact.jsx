import { useState } from "react";
import { CONTACT } from "@/data";

function Form() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!key) { setStatus("The form isn't configured yet. Please email me directly."); return; }
    const f = new FormData(form);
    setSending(true);
    setStatus("Sending…");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `Portfolio message from ${f.get("name")}`,
          name: f.get("name"),
          email: f.get("email"),
          message: f.get("message"),
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      form.reset();
      setStatus("Thanks! Your message is on its way.");
    } catch {
      setStatus("Something went wrong. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };
  const field = "peer w-full border-0 border-b border-line bg-transparent px-0 pb-2 pt-6 text-[16px] text-ink outline-none transition-colors placeholder:text-transparent focus:border-signal focus-visible:outline-none";
  const label = "pointer-events-none absolute left-0 top-6 origin-left text-mute transition-all duration-300 ease-out-expo peer-focus:top-0 peer-focus:text-[11px] peer-focus:tracking-wider peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-wider font-mono text-[13px]";
  return (
    <form onSubmit={submit} className="space-y-6" aria-label="Contact form">
      {[["name", "Name", "text", "name"], ["email", "Email", "email", "email"]].map(([n, l, t, ac]) => (
        <div key={n} className="relative">
          <input id={`f-${n}`} name={n} type={t} required autoComplete={ac} placeholder={l} className={field} />
          <label htmlFor={`f-${n}`} className={label}>{l}</label>
        </div>
      ))}
      <div className="relative">
        <textarea id="f-message" name="message" rows={4} required placeholder="Message" className={`${field} resize-y`} />
        <label htmlFor="f-message" className={label}>Message</label>
      </div>
      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button type="submit" disabled={sending}
          className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-bg transition-[opacity,transform] duration-300 hover:opacity-90 active:scale-[.98] disabled:opacity-60">
          {sending ? "Sending…" : "Send message"}
          <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" aria-hidden="true">→</span>
        </button>
        <p role="status" aria-live="polite" className="text-[14px] text-soft">{status}</p>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="relative scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-32">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <h2 id="contact-h" data-reveal className="display text-[clamp(2.75rem,8vw,5.5rem)] font-[320] leading-[0.9]">
              Say <span className="italic">hello</span><span className="text-signal">.</span>
            </h2>
            <div className="mt-8 max-w-[44ch] space-y-4 text-[16.5px] text-soft" data-reveal>
              {CONTACT.note.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8" data-reveal style={{ "--d": 1 }}>
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
}
