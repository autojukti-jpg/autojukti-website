"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dmHref, nav, services, site, socials } from "@/lib/site";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Brand({ big = false }: { big?: boolean }) {
  return (
    <span className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      <img src={`${BP}/brand/icon-white.png`} alt="" width={476} height={460} className={big ? "h-12 w-auto" : "h-8 w-auto sm:h-9"} />
      <img src={`${BP}/brand/word-white.png`} alt="AutoJukti" width={622} height={230} className={big ? "h-10 w-auto" : "h-6 w-auto sm:h-7"} />
    </span>
  );
}

export function Navbar() {
  const path = usePathname();
  const [small, setSmall] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSmall(scrollY > 24);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${small || open ? "border-b border-white/10 bg-ink/80 py-2 backdrop-blur-lg" : "py-4"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:px-8">
        <Link href="/" aria-label="AutoJukti home" className="flex min-h-11 items-center"><Brand /></Link>
        <nav aria-label="Main" className="hidden gap-8 lg:flex">
          {nav.map(([n, h]) => (
            <Link key={h} href={h} aria-current={path.startsWith(h) ? "page" : undefined} className="navlink">{n}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <Link href="/pricing" className="btn btn-cta btn-sm shrink-0 px-3 text-[13px] sm:px-5 sm:text-sm" aria-label="Book a Free Consultation"><span className="sm:hidden">Book Free Call</span><span className="hidden sm:inline">Book a Free Consultation</span></Link>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" onClick={() => setOpen(!open)}>
            <span className={`burger ${open ? "open" : ""}`} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="mx-4 mt-3 mb-2 grid rounded-2xl border border-white/10 bg-ink p-2 lg:hidden">
          {[...nav, ["FAQ", "/faq"]].map(([n, h]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-xl px-4 hover:bg-white/10">{n}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Rail() {
  return (
    <div className="hidden xl:block">
      <div className="fixed left-6 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-1 mix-blend-difference" aria-hidden="true">
        <span className="h-1 w-3 border-x border-t border-white" />
        {Array.from({ length: 8 }, (_, i) => <span key={i} className="rail-dot" />)}
        <span className="h-1 w-3 border-x border-b border-white" />
        <span id="rail-pct" className="mt-2 font-serif text-sm italic">0%</span>
      </div>
      <ul className="fixed right-6 top-1/2 z-40 -translate-y-1/2 space-y-2">
        {socials.filter((s) => s.url).map((s) => (
          <li key={s.name}><a href={s.url} target="_blank" rel="noopener" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-violet/40 text-sm backdrop-blur hover:bg-violet">{s.short}</a></li>
        ))}
      </ul>
      <span className="scroll-hint fixed bottom-6 right-8 z-40 text-sm mix-blend-difference" aria-hidden="true">↓ Scroll down</span>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#070D18] pt-24 pb-10">
      <div className="horizon" aria-hidden="true" />
      <div className="wrap relative grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1fr]">
        <div>
          <img src={`${BP}/brand/logo-white.png`} alt="AutoJukti logo" width={622} height={746} loading="lazy" className="h-36 w-auto" />
          <p className="mt-4 max-w-xs text-white/70">{site.tagline}</p>
        </div>
        <FootCol title="Pages" links={[["Home", "/"], ...nav, ["FAQ", "/faq"]]} />
        <FootCol title="Services" links={services.map((s) => [s.name, `/services/${s.slug}`])} />
        <div>
          <h2 className="font-serif text-xl italic">Follow us</h2>
          <ul className="mt-3">
            {socials.map((s) => (
              <li key={s.name}>
                {s.url ? <a className="footlink" href={s.url} target="_blank" rel="noopener">{s.name}</a> : <span className="inline-flex min-h-11 items-center text-white/50">{s.name}</span>}
              </li>
            ))}
            <li><a className="footlink break-all" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap relative mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/60">
        <p>© {new Date().getFullYear()} AutoJukti</p>
        <p className="flex gap-5"><Link className="footlink" href="/privacy">Privacy Policy</Link><Link className="footlink" href="/terms">Terms</Link></p>
      </div>
    </footer>
  );
}

function FootCol({ title, links }: { title: string; links: (readonly [string, string])[] }) {
  return (
    <div>
      <h2 className="font-serif text-xl italic">{title}</h2>
      <ul className="mt-3">{links.map(([n, h]) => <li key={h}><Link className="footlink" href={h}>{n}</Link></li>)}</ul>
    </div>
  );
}
