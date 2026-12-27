"use client";
import { useState } from "react";
import { services, site } from "@/lib/site";

const businessTypes = ["Online shop / F-commerce", "Coaching / training centre", "Clinic / healthcare", "Restaurant / salon / local service", "Real estate", "Software / digital service", "Other"];

export default function QuoteForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [mail, setMail] = useState("");
  const [body, setBody] = useState("");
  const [copied, setCopied] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (d.website) return; // honeypot: silently ignore bots
    const err: Record<string, string> = {};
    if (!d.name.trim()) err.name = "Please write your name.";
    if (!d.business.trim()) err.business = "Please write your business name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) err.email = "Please write a valid email address.";
    if (!d.type) err.type = "Please choose your business type.";
    if (!d.service) err.service = "Please choose a service.";
    if (d.problem.trim().length < 10) err.problem = "Tell us the current problem in at least 10 characters.";
    if (d.description.trim().length < 10) err.description = "Describe the project in at least 10 characters.";
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) {
      setState("error");
      (form.elements.namedItem(first) as HTMLElement)?.focus();
      return;
    }
    setState("loading");
    const text = [
      `Name: ${d.name}`,
      `Business: ${d.business}`,
      `Email: ${d.email}`,
      `Business type: ${d.type}`,
      `Required service: ${d.service}`,
      "",
      `Current business problem:\n${d.problem}`,
      "",
      `Project description:\n${d.description}`,
    ].join("\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent(`Custom proposal request — ${d.business}`)}&body=${encodeURIComponent(text)}`;
    setTimeout(() => {
      setBody(text);
      setMail(href);
      setCopied(false);
      setState("done");
      window.location.href = href;
    }, 600);
  }

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block">{label}
      <input name={name} className="field" aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-e` : undefined} {...props} />
      {errors[name] && <span id={`${name}-e`} className="text-sm text-orange">{errors[name]}</span>}
    </label>
  );

  const select = (name: string, label: string, options: string[]) => (
    <label className="block">{label}
      <select name={name} className="field" defaultValue="" aria-invalid={!!errors[name]}>
        <option value="" disabled>Choose one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      {errors[name] && <span className="text-sm text-orange">{errors[name]}</span>}
    </label>
  );

  const area = (name: string, label: string, rows = 3) => (
    <label className="block">{label}
      <textarea name={name} rows={rows} className="field py-3" aria-invalid={!!errors[name]} />
      {errors[name] && <span className="text-sm text-orange">{errors[name]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="glass space-y-4 p-5 sm:p-8" onInput={() => state === "done" && setState("idle")}>
      <div className="grid gap-4 sm:grid-cols-2">
        {field("name", "Your name", { autoComplete: "name" })}
        {field("business", "Business name", { autoComplete: "organization" })}
      </div>
      {field("email", "Email", { type: "email", autoComplete: "email" })}
      <div className="grid gap-4 sm:grid-cols-2">
        {select("type", "Business type", businessTypes)}
        {select("service", "Required service", [...services.map((s) => s.name), "Not sure yet"])}
      </div>
      {area("problem", "Current business problem")}
      {area("description", "Project description", 4)}
      {/* honeypot spam trap — humans never see or fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={state === "loading"} className="btn btn-cta w-full disabled:opacity-60">
        {state === "loading" ? "Preparing your request…" : "Request a Custom Proposal →"}
      </button>
      <div role="status" aria-live="polite">
        {state === "done" && mail && (
          <div className="rounded-2xl border border-cyan/40 bg-cyan/10 p-4">
            <b>Your proposal request is ready.</b>
            <p className="mt-1 text-sm text-white/75">
              It opens in your email app addressed to {site.email} — press Send there and our team will reply with next steps.
              Nothing opened? <a className="underline" href={mail}>Open it again</a> or copy the text and email it to us.
            </p>
            <button type="button" className="btn btn-ghost btn-sm mt-3" onClick={() => navigator.clipboard?.writeText(body).then(() => setCopied(true))}>
              {copied ? "Copied" : "Copy request"}
            </button>
          </div>
        )}
        {state === "error" && (
          <p className="rounded-2xl border border-orange/40 bg-orange/10 p-4 text-sm">Please fix the highlighted fields and try again.</p>
        )}
      </div>
    </form>
  );
}
