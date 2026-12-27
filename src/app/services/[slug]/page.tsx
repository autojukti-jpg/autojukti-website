import { notFound } from "next/navigation";
import { ChatDemo } from "@/components/Motion";
import { Arrow, CtaOrb, DmButton, FaqList, Icon, JsonLd, PageHero } from "@/components/Ui";
import { meta } from "@/lib/meta";
import { services, site } from "@/lib/site";
import Link from "next/link";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug)!;
  return meta(`${s.name} — AutoJukti`, s.short, `/services/${s.slug}`);
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHero crumbs={[["Services", "/services"], [s.name, `/services/${s.slug}`]]} eyebrow={s.name} a={s.headline[0]} b={s.headline[1]} sub={s.short}>
        <div className="mt-8"><DmButton /></div>
      </PageHero>
      <section className="light py-20">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div className="rv">
            <h2 className="h2">What it <em>does</em></h2>
            {s.what.map((p) => <p key={p} className="mt-4 text-lg text-[#3d3560]">{p}</p>)}
          </div>
          <div className="rv">
            <h2 className="h2">Who it is <em>for</em></h2>
            <ul className="mt-5 space-y-3">{s.who.map((w) => <li key={w} className="rounded-2xl bg-deep/5 p-4">{w}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="wrap grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="h2">What is <em>included</em></h2>
            <ul className="mt-6 space-y-3">
              {s.included.map((x) => <li key={x} className="rv flex gap-3"><span className="text-cyan" aria-hidden="true">✓</span>{x}</li>)}
            </ul>
            <p className="mt-6 text-white/60"><b className="text-white">We will need:</b> {s.needs}</p>
          </div>
          <div className="flex justify-center">
            {s.icon === "messenger" || s.icon === "facebook" || s.icon === "lead" ? <ChatDemo /> : <div className="card-art h-72 w-full [&>svg]:h-32 [&>svg]:w-32"><Icon name={s.icon} /></div>}
          </div>
        </div>
      </section>
      <section className="bg-[radial-gradient(ellipse_at_50%_0%,#24106f,#07031c_70%)] py-20">
        <div className="wrap">
          <h2 className="h2">How it <em>works</em></h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map(([t, d], i) => (
              <li key={t} className="card rv" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="font-serif text-4xl italic text-cyan">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold">{t}</h3><p className="mt-2 text-white/65">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="light py-20">
        <div className="wrap">
          <h2 className="h2 mb-8 text-center">Questions about <em>this service</em></h2>
          <FaqList items={[...s.faq, ["What does it cost?", site.pricing]]} />
          <p className="mt-8 text-center"><Link href="/services" className="inline-flex min-h-11 items-center font-semibold text-violet">All services&nbsp;<Arrow /></Link></p>
        </div>
      </section>
      <CtaOrb />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.short, url: `${site.url}/services/${s.slug}`, areaServed: "Bangladesh", provider: { "@type": "Organization", name: site.name, url: site.url } }} />
    </>
  );
}
