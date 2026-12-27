/** Placeholder frame until real Student Tools screenshots are added (see README). */
export function ShotFrame({ label }: { label: string }) {
  return (
    <figure className="frame">
      <div className="flex gap-1.5 border-b border-white/10 p-3" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /></div>
      <div className="grid aspect-video place-items-center bg-[radial-gradient(circle_at_50%_40%,#14243A99,transparent_70%)] p-4 text-center text-white/60">
        <span>Screenshot placeholder<br /><b className="text-white">{label}</b></span>
      </div>
      <figcaption className="sr-only">{label} screenshot placeholder</figcaption>
    </figure>
  );
}

export function Hex({ size, className = "", delay = 0 }: { size: number; className?: string; delay?: number }) {
  return (
    <svg className={`hexa ${className}`} style={{ animationDelay: `${delay}s` }} width={size} height={size * 1.15} viewBox="0 0 100 115" aria-hidden="true">
      <path d="M50 0L100 28.75L50 57.5L0 28.75Z" fill="#60A5FA" opacity=".8" />
      <path d="M0 28.75L50 57.5V115L0 86.25Z" fill="#3B82F6" opacity=".55" />
      <path d="M100 28.75L50 57.5V115L100 86.25Z" fill="#14243A" opacity=".85" />
      <ellipse cx="34" cy="78" rx="13" ry="8" fill="#22D3EE" opacity=".55" style={{ filter: "blur(6px)" }} />
    </svg>
  );
}

export function Star() {
  return (
    <svg className="star h-[min(90vw,520px)] w-[min(90vw,520px)]" viewBox="-100 -100 200 200" aria-hidden="true">
      <path d="M0-100C8-30 30-8 100 0C30 8 8 30 0 100C-8 30-30 8-100 0C-30-8-8-30 0-100Z" fill="#3B82F6" opacity=".55" transform="rotate(12)" />
      <path d="M0-92C7-28 28-7 92 0C28 7 7 28 0 92C-7 28-28 7-92 0C-28-7-7-28 0-92Z" fill="#22D3EE" opacity=".6" />
      <path d="M0-70C4-18 18-4 70 0C18 4 4 18 0 70C-4 18-18 4-70 0C-18-4-4-18 0-70Z" fill="#fff" />
    </svg>
  );
}

const BP2 = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Real screenshot in a browser frame. */
export function Shot({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <figure className="shot">
      <div className="flex gap-1.5 border-b border-white/10 p-3" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /></div>
      <img src={`${BP2}${src}`} alt={alt} width={1280} height={800} loading={eager ? "eager" : "lazy"} />
    </figure>
  );
}

const flowSteps = [
  ["Lead Capture", "Ad, comment or form"],
  ["AI Processing", "Instant, smart reply"],
  ["CRM Update", "Lead saved & organised"],
  ["Automated Follow-up", "Reminders that send themselves"],
  ["Business Result", "More conversations, more sales"],
] as const;

/** Animated automation workflow: Lead Capture → AI → CRM → Follow-up → Result. */
export function WorkflowFlow() {
  return (
    <div className="glass bg-[#0B1220]/85 p-5 sm:p-7" role="img" aria-label="Automation workflow: lead capture, AI processing, CRM update, automated follow-up, business result">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-cyan">Live automation workflow</p>
      <ol className="mt-5">
        {flowSteps.map(([t, d], i) => (
          <li key={t}>
            <div className="flow-node flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3" style={{ animationDelay: `${i * 0.45}s` }}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue to-cyan font-serif text-lg italic text-white">{i + 1}</span>
              <span><b className="block leading-tight">{t}</b><span className="text-sm text-white/60">{d}</span></span>
              <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
            </div>
            {i < flowSteps.length - 1 && <div className="flow-line flow-line-v mx-auto h-6 w-0.5 bg-white/15" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-white/50">Demonstration animation — your workflow is built around your business.</p>
    </div>
  );
}

const demoRows: Record<string, [string, string][]> = {
  lead: [["New lead", "Facebook ad · just now"], ["Auto-reply sent", "Within seconds"], ["Saved to lead list", "Name, phone, service"], ["Follow-up scheduled", "Tomorrow 10:00 AM"]],
  facebook: [["Comment: “price?”", "On your latest post"], ["Public reply", "“Check your inbox”"], ["DM with form link", "Sent automatically"], ["Lead saved", "Team notified"]],
  web: [["Visitor opens chat", "On your website"], ["Asks about booking", "Answered instantly"], ["Form submitted", "Name + phone captured"], ["You get notified", "Email + Messenger"]],
  email: [["Welcome email", "Sent at sign-up"], ["Follow-up 1", "Day 2 · helpful tips"], ["Reminder", "Day 5 · gentle nudge"], ["Reply received", "Back to your team"]],
};

/** Different realistic demo visualisation per service. Messenger uses the chat demo instead. */
export function ServiceDemo({ icon }: { icon: string }) {
  const rows = demoRows[icon] ?? demoRows.lead;
  return (
    <div className="glass w-full max-w-md bg-[#0B1220]/85 p-5" role="img" aria-label="Example automation flow">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-cyan">Example flow</p>
      <ol className="mt-4">
        {rows.map(([t, d], i) => (
          <li key={t}>
            <div className="flow-node flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3" style={{ animationDelay: `${i * 0.45}s` }}>
              <span className="h-2 w-2 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
              <span><b className="block text-sm leading-tight">{t}</b><span className="text-xs text-white/60">{d}</span></span>
            </div>
            {i < rows.length - 1 && <div className="flow-line flow-line-v mx-auto h-5 w-0.5 bg-white/15" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-white/50">Demonstration — not real customer data.</p>
    </div>
  );
}
