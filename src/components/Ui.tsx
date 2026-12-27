import Link from "next/link";
import { dmHref, site, type Faq, type Service } from "@/lib/site";

export const Arrow = () => <span className="arr" aria-hidden="true">→</span>;

export function DmButton({ label = "DM Us Now" }: { label?: string }) {
  return <a href={dmHref} className="btn btn-cta">{label} <Arrow /></a>;
}

export function Pill({ children }: { children: React.ReactNode }) {
  return <span className="pill">{children}</span>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Crumbs({ items }: { items: [string, string][] }) {
  const all: [string, string][] = [["Home", "/"], ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-4 text-sm opacity-70">
        <ol className="flex flex-wrap gap-x-2">
          {all.map(([n, h], i) => (
            <li key={h} className="flex items-center gap-2">
              {i < all.length - 1 ? <><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={h}>{n}</Link><span>/</span></> : <span aria-current="page">{n}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + h })) }} />
    </>
  );
}

export function FaqList({ items, schema = true }: { items: Faq[]; schema?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map(([q, a]) => (
        <details key={q} className="faq rv">
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      {schema && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />}
    </div>
  );
}

const paths: Record<Service["icon"], React.ReactNode> = {
  lead: <><path d="M8 10h48L38 32v18l-12 6V32z" /><circle cx="32" cy="18" r="3" /></>,
  facebook: <><path d="M8 12h48v32H28L14 56V44H8z" /><path d="M22 24h20M22 33h12" /></>,
  messenger: <><path d="M32 8C18 8 8 17 8 30c0 7 3 12 8 16v10l9-5c2 1 5 1 7 1 14 0 24-9 24-22S46 8 32 8z" /><path d="M19 37l10-11 7 6 9-7-10 12-7-6z" /></>,
  web: <><rect x="6" y="10" width="52" height="44" rx="5" /><path d="M6 22h52M14 16h1M21 16h1M16 34h20M16 43h12" /><circle cx="46" cy="40" r="5" /></>,
  email: <><rect x="6" y="14" width="52" height="36" rx="5" /><path d="M8 18l24 19 24-19" /></>,
};
export function Icon({ name }: { name: Service["icon"] }) {
  return <svg viewBox="0 0 64 64" className="ico h-14 w-14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{paths[name]}</svg>;
}

export function ServiceCards({ list, as: H = "h3" }: { list: Service[]; as?: "h2" | "h3" }) {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {list.map((s, i) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className="card rv group flex w-full flex-col sm:w-[calc(50%-.65rem)] lg:w-[calc(33.333%-.85rem)]" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
          <div className="card-art"><Icon name={s.icon} /></div>
          <H className="mt-5 text-2xl font-semibold">{s.name}</H>
          <p className="mt-2 text-sm text-white/55"><b className="text-white/80">Problem:</b> {s.problem}</p>
          <p className="mt-2 text-white/65"><b className="text-white/80">Solution:</b> {s.short}</p>
          <ul className="mt-3 flex-1 space-y-1.5 text-sm text-white/70">
            {s.benefits.map((b) => <li key={b} className="flex gap-2"><span className="text-cyan" aria-hidden="true">✓</span>{b}</li>)}
          </ul>
          <span className="mt-5 font-semibold text-cyan">Learn More <Arrow /></span>
        </Link>
      ))}
    </div>
  );
}

export function PageHero({ eyebrow, a, b, sub, bn, crumbs, children }: { eyebrow: string; a: string; b?: string; sub?: string; bn?: string; crumbs: [string, string][]; children?: React.ReactNode }) {
  return (
    <header data-scene="top" className="page-hero relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="orb -top-24 -right-24 bg-violet" /><div className="orb -bottom-40 -left-32 bg-blue" />
      <div className="wrap relative">
        <Crumbs items={crumbs} />
        <Pill>{eyebrow}</Pill>
        <h1 className="h1 mt-5 max-w-4xl">{a} {b && <em>{b}</em>}</h1>
        {bn && <p lang="bn" className="bn mt-4 text-xl text-cyan">{bn}</p>}
        {sub && <p className="mt-5 max-w-2xl text-lg text-white/70">{sub}</p>}
        {children}
      </div>
    </header>
  );
}

export function CtaOrb() {
  return (
    <section data-scene className="relative grid min-h-[640px] place-items-center overflow-hidden px-5 py-24 text-center">
      <Fx scene="sphere" />
      <div className="rv relative max-w-[19rem] sm:max-w-md">
        <Pill>Contact us</Pill>
        <h2 className="h2 mt-4">How can <em>we help?</em></h2>
        <p lang="bn" className="bn mt-3 text-lg text-cyan">আজই মেসেজ দিন — আমরা বাংলায় কথা বলি।</p>
        <p className="mt-2 text-sm text-white/70">{site.tagline}</p>
        <div className="mt-6 flex flex-col items-center gap-3">
          <DmButton label="Book a Free Consultation" />
          <a className="inline-flex min-h-11 items-center break-all text-white/80 underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </section>
  );
}
import Fx from "./Fx";
