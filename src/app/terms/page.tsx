import { PageHero } from "@/components/Ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("Terms — AutoJukti", "Terms for using the AutoJukti website.", "/terms");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[["Terms", "/terms"]]} eyebrow="Legal" a="Terms" />
      <section className="light py-16">
        <div className="wrap prose-post !max-w-3xl">
          <p>Last updated: 27 December 2026</p>
          <h2>Using this website</h2>
          <p>You may read and share this website for lawful purposes. Please do not try to disrupt it or copy it as your own.</p>
          <h2>Information only</h2>
          <p>Pages and blog posts are general information, not a promise of particular results. Chat animations on this site are demonstrations.</p>
          <h2>Projects and pricing</h2>
          <p>Scope, price, timeline, ownership and support for any project are agreed separately with you before work starts. Nothing on this website is a binding offer.</p>
          <h2>Third-party platforms</h2>
          <p>Automation often depends on platforms such as Meta and email providers. Their rules and availability can change and are outside our control.</p>
          <h2>Changes</h2>
          <p>We may update these terms. The date above shows the latest version.</p>
          <h2>Contact</h2>
          <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
