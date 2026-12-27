import QuoteForm from "@/components/QuoteForm";
import { CtaOrb, FaqList, PageHero } from "@/components/Ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("Get a Quote — AutoJukti", "AutoJukti builds custom AI automation. No fixed price lists: book a free consultation and request a custom proposal scoped to your business.", "/pricing");

export default function Pricing() {
  return (
    <>
      <PageHero
        crumbs={[["Get a Quote", "/pricing"]]}
        eyebrow="Get a Quote"
        a="Custom automation,"
        b="custom proposal."
        sub="AutoJukti is a custom AI automation agency, so there are no fixed packages or public prices. Every project is scoped according to your business requirements, then quoted honestly — no hidden charges."
      />
      <section className="py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="h2">Book a free <em>consultation</em></h2>
            <p className="mt-4 text-lg text-white/70">
              Tell us about your business and the problem you want solved. We will reply with questions, a clear scope and a custom proposal. The consultation is free and you are not obliged to buy anything.
            </p>
            <ul className="mt-8 space-y-3">
              {["A conversation about your process first", "A clear written scope before building", "Testing with you before launch", "Handover guidance", "Support in Bangla and English", "No hidden charges"].map((x) => (
                <li key={x} className="flex gap-3"><span className="text-cyan" aria-hidden="true">✓</span>{x}</li>
              ))}
            </ul>
          </div>
          <QuoteForm />
        </div>
      </section>
      <section className="light py-20">
        <div className="wrap">
          <h2 className="h2">What affects <em>the quote</em></h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[["Number of services", "One system or several working together."], ["Conversation paths", "How many questions and branches the flow needs."], ["Connections", "Which tools, sheets, websites or inboxes must connect."], ["Content", "Whether replies and emails are ready or need writing."], ["Third-party fees", "Some platforms charge their own fees. We tell you first."], ["Support needs", "How much help you want after launch."]].map(([t, d]) => (
              <li key={t} className="post rv p-6"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="light pb-20">
        <div className="wrap"><h2 className="h2 mb-8 text-center">Quote <em>questions</em></h2>
          <FaqList items={[["Is the consultation really free?", "Yes. The first consultation is free, and you are not obliged to buy anything."], ["Why is there no price list?", site.pricing], ["Are there third-party costs?", "Some tools charge their own fees. We tell you about them before you decide."]]} />
        </div>
      </section>
      <CtaOrb />
    </>
  );
}
