import ContactForm from "@/components/ContactForm";
import { Arrow, DmButton, FaqList, PageHero } from "@/components/Ui";
import { meta } from "@/lib/meta";
import { site, socials } from "@/lib/site";

export const metadata = meta("Contact — AutoJukti", "Message AutoJukti about your automation needs. Email autojukti@gmail.com or use the contact form.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[["Contact", "/contact"]]} eyebrow="Contact us" a="How can" b="we help?" bn="আজই মেসেজ দিন — আমরা বাংলায় কথা বলি।" />
      <section className="bg-[radial-gradient(ellipse_at_20%_30%,#14243A,#0B1220_65%)] py-12">
        <div className="wrap grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <div>
            <h2 className="h2">Talk <em>directly</em></h2>
            <p className="mt-4"><a className="inline-flex min-h-11 items-center break-all text-xl text-cyan underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></p>
            <div className="mt-4 flex flex-wrap gap-3">
              <DmButton />
              {site.whatsappNumber && <a className="btn btn-ghost" href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener">WhatsApp <Arrow /></a>}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {socials.map((s) => <li key={s.name}>{s.url ? <a className="btn btn-ghost btn-sm" href={s.url} target="_blank" rel="noopener">{s.name}</a> : <span className="inline-flex min-h-11 items-center px-3 text-white/50">{s.name}</span>}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="light mt-12 py-20">
        <div className="wrap"><h2 className="h2 mb-8 text-center">Before you <em>message</em></h2>
          <FaqList items={[["What should I write?", "Tell us what your business does and which messages or tasks take the most time."], ["Is the consultation free?", "Yes. We quote after understanding your process."], ["Can I write in Bangla?", "Yes, Bangla is welcome."]]} />
        </div>
      </section>
    </>
  );
}
