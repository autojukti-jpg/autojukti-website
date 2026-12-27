import { CtaOrb, DmButton, FaqList, PageHero } from "@/components/Ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("Pricing — AutoJukti", "How AutoJukti prices automation projects: what affects the price and what every project includes. Free consultation.", "/pricing");

export default function Pricing() {
  return (
    <>
      <PageHero crumbs={[["Pricing", "/pricing"]]} eyebrow="Pricing" a="Priced for" b="your business." sub={site.pricing}>
        <div className="mt-8"><DmButton label="Book a free consultation by DM" /></div>
      </PageHero>
      <section className="light py-20">
        <div className="wrap">
          <h2 className="h2">What affects <em>the price</em></h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[["Number of services", "One system or several working together."], ["Conversation paths", "How many questions and branches the flow needs."], ["Connections", "Which tools, sheets, websites or inboxes must connect."], ["Content", "Whether replies and emails are ready or need writing."], ["Third-party fees", "Some platforms charge their own fees. We tell you first."], ["Support needs", "How much help you want after launch."]].map(([t, d]) => (
              <li key={t} className="post rv p-6"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-20">
        <div className="wrap">
          <h2 className="h2">In <em>every project</em></h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["A conversation about your process first", "A clear written scope before building", "Testing with you before launch", "Handover guidance", "Support in Bangla", "No hidden charges"].map((x) => <li key={x} className="card rv flex gap-3"><span className="text-cyan" aria-hidden="true">✓</span>{x}</li>)}
          </ul>
        </div>
      </section>
      <section className="light py-20">
        <div className="wrap"><h2 className="h2 mb-8 text-center">Pricing <em>questions</em></h2>
          <FaqList items={[["Is the consultation really free?", "Yes. The first consultation is free, and you are not obliged to buy anything."], ["Why is there no price list?", site.pricing], ["Are there third-party costs?", "Some tools charge their own fees. We tell you about them before you decide."]]} />
        </div>
      </section>
      <CtaOrb />
    </>
  );
}
