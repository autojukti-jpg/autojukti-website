import { CtaOrb, FaqList, PageHero } from "@/components/Ui";
import { meta } from "@/lib/meta";
import { faqs } from "@/lib/site";

export const metadata = meta("FAQ — AutoJukti", "Honest answers about AutoJukti's automation services, pricing, Bangla support and how to start.", "/faq");

export default function FaqPage() {
  return (
    <>
      <PageHero crumbs={[["FAQ", "/faq"]]} eyebrow="FAQ" a="Honest" b="answers." />
      <section className="light py-20"><div className="wrap"><FaqList items={faqs} /></div></section>
      <CtaOrb />
    </>
  );
}
