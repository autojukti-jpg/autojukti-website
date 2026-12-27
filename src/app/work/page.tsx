import { Arrow, CtaOrb, PageHero } from "@/components/Ui";
import { ShotFrame } from "@/components/Visuals";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("Work and Projects — AutoJukti", "Student Tools: a free platform for Bangladeshi students, built and run by AutoJukti.", "/work");

const built = ["CGPA/GPA calculator", "CV maker", "Scholarships", "Jobs", "Exam preparation", "Leaderboard", "Book shop"];

export default function Work() {
  return (
    <>
      <PageHero crumbs={[["Work", "/work"]]} eyebrow="Featured project" a="Student" b="Tools" sub="A free platform for Bangladeshi students, built and run by AutoJukti.">
        <a href={site.studentTools} target="_blank" rel="noopener" className="btn btn-light mt-8">Visit student.autojukti.com <Arrow /></a>
      </PageHero>
      <section className="py-20">
        <div className="wrap grid gap-5 md:grid-cols-3">
          <div className="rv md:col-span-3"><ShotFrame label="Home screen" /></div>
          {["CGPA calculator", "CV maker", "Scholarships"].map((l) => <div key={l} className="rv"><ShotFrame label={l} /></div>)}
        </div>
      </section>
      <section className="light py-20">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div className="rv">
            <h2 className="h2">What was <em>built</em></h2>
            <ul className="mt-6 flex flex-wrap gap-2">{built.map((b) => <li key={b} className="rounded-full bg-deep/8 px-4 py-2">{b}</li>)}</ul>
          </div>
          <div className="rv">
            <h2 className="h2">Tech <em>used</em></h2>
            <ul className="mt-6 flex flex-wrap gap-2">{["Next.js", "TypeScript", "Tailwind", "Supabase"].map((b) => <li key={b} className="rounded-full border border-deep/20 px-4 py-2 font-semibold">{b}</li>)}</ul>
          </div>
          <p className="rv rounded-2xl bg-deep/5 p-6 md:col-span-2">Client case studies will be added as projects complete. We do not show made-up clients or results.</p>
        </div>
      </section>
      <CtaOrb />
    </>
  );
}
