import { PageHero } from "@/components/Ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("Privacy Policy — AutoJukti", "How the AutoJukti website handles your information.", "/privacy");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[["Privacy Policy", "/privacy"]]} eyebrow="Legal" a="Privacy Policy" />
      <section className="light py-16">
        <div className="wrap prose-post !max-w-3xl">
          <p>Last updated: 27 December 2026</p>
          <h2>This website</h2>
          <p>This website has no user accounts, no analytics trackers and no advertising cookies added by us. Our hosting provider may keep standard server logs such as IP address and browser type.</p>
          <h2>Contact form</h2>
          <p>The form does not send data to a server. It prepares an email in your own email app. We receive it only if you press Send.</p>
          <h2>What we do with your message</h2>
          <p>We use what you send us to reply and to discuss your project. We do not sell it. Ask us any time to delete it.</p>
          <h2>Other services</h2>
          <p>Links to Facebook, YouTube, X, Student Tools and other sites follow their own privacy policies.</p>
          <h2>Client projects</h2>
          <p>Data handled inside a system we build for a client is agreed with that client before work starts.</p>
          <h2>Contact</h2>
          <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
