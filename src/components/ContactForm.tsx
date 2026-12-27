"use client";
import { useState } from "react";
import { services, site } from "@/lib/site";

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mail, setMail] = useState("");
  const [body, setBody] = useState("");
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (d.website) return; // honeypot: silently ignore bots
    const err: Record<string, string> = {};
    if (!d.name.trim()) err.name = "Please write your name.";
    if (!d.business.trim()) err.business = "Please write your business name.";
    if (d.phone.replace(/[^\d০-৯]/g, "").length < 10 || /[^\d০-৯+\-\s()]/.test(d.phone)) err.phone = "Please write a valid phone or WhatsApp number.";
    if (!d.service) err.service = "Please choose a service.";
    if (d.message.trim().length < 10) err.message = "Please write at least 10 characters.";
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) { setMail(""); setState("error"); (form.elements.namedItem(first) as HTMLElement).focus(); return; }
    const text = `Name: ${d.name}\nBusiness: ${d.business}\nPhone/WhatsApp: ${d.phone}\nService: ${d.service}\n\n${d.message}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(`${d.service} — ${d.business}`)}&body=${encodeURIComponent(text)}`;
    setState("loading");
    setTimeout(() => {
      setBody(text); setMail(href); setCopied(false); setState("done");
      window.location.href = href;
    }, 600);
  }

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block">{label}
      <input name={name} className="field" aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-e` : undefined} {...props} />
      {errors[name] && <span id={`${name}-e`} className="text-sm text-orange">{errors[name]}</span>}
    </label>
  );
  return (
    <form onSubmit={submit} noValidate className="glass space-y-4 p-5 sm:p-8" onInput={() => mail && setMail("")}>
      {field("name", "Your name", { autoComplete: "name" })}
      {field("business", "Business name", { autoComplete: "organization" })}
      {field("phone", "Phone / WhatsApp", { type: "tel", autoComplete: "tel" })}
      <label className="block">Service needed
        <select name="service" className="field" defaultValue="" aria-invalid={!!errors.service}>
          <option value="" disabled>Choose one</option>
          {services.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>Not sure yet</option>
        </select>
        {errors.service && <span className="text-sm text-orange">{errors.service}</span>}
      </label>
      <label className="block">Message
        <textarea name="message" rows={4} className="field py-3" aria-invalid={!!errors.message} />
        {errors.message && <span className="text-sm text-orange">{errors.message}</span>}
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={state === "loading"} className="btn btn-cta w-full disabled:opacity-60">{state === "loading" ? "Preparing your message…" : "Message Us →"}</button>
      <div role="status" aria-live="polite">
        {state === "error" && <p className="rounded-2xl border border-orange/40 bg-orange/10 p-4 text-sm">Please fix the highlighted fields and try again.</p>}
        {mail && (
          <div className="rounded-2xl border border-cyan/40 bg-cyan/10 p-4">
            <b>Your email draft is ready.</b>
            <p className="mt-1 text-sm text-white/75">It is <u>not sent yet</u> — press Send in your email app. Nothing opened? <a className="underline" href={mail}>Open it again</a> or copy the text and email it to {site.email}.</p>
            <button type="button" className="btn btn-ghost btn-sm mt-3" onClick={() => navigator.clipboard?.writeText(body).then(() => setCopied(true))}>{copied ? "Copied" : "Copy message"}</button>
          </div>
        )}
      </div>
    </form>
  );
}
