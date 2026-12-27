import { Arrow, CtaOrb, PageHero } from "@/components/Ui";
import { Shot } from "@/components/Visuals";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("Work and Projects — AutoJukti", "Student Tools case study: a free platform for Bangladeshi students with CGPA calculator, CV maker, jobs and scholarships, built and run by AutoJukti.", "/work");

const shots: [string, string, string][] = [
  ["/work/student-tools-cgpa.jpg", "CGPA Calculator", "Student Tools CGPA calculator page"],
  ["/work/student-tools-cv.jpg", "CV Maker", "Student Tools CV maker with live preview"],
  ["/work/student-tools-jobs.jpg", "Jobs and Scholarships", "Student Tools jobs and scholarships listings"],
];

export default function Work() {
  return (
    <>
      <PageHero crumbs={[["Work", "/work"]]} eyebrow="Featured project · Case study" a="Student" b="Tools" sub="A free platform for Bangladeshi students, built and run by AutoJukti.">
        <a href={site.studentTools} target="_blank" rel="noopener" className="btn btn-light mt-8">Visit live project <Arrow /></a>
      </PageHero>

      <section className="py-20">
        <div className="wrap">
          <div className="rv"><Shot src="/work/student-tools-home.jpg" alt="Student Tools home page" eager /></div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="rv">
              <h2 className="text-2xl font-semibold">Project <em className="font-serif italic">overview</em></h2>
              <p className="mt-3 text-white/70">Student Tools brings the tools Bangladeshi students need into one free website: CGPA/GPA calculator, CV maker, scholarships, jobs, exam preparation, leaderboard and a book shop.</p>
            </div>
            <div className="rv">
              <h2 className="text-2xl font-semibold">The <em className="font-serif italic">problem</em></h2>
              <p className="mt-3 text-white/70">Students jump between scattered websites and Facebook posts for results, deadlines and documents — and still miss opportunities because nothing is organised in one place.</p>
            </div>
            <div className="rv">
              <h2 className="text-2xl font-semibold">Our <em className="font-serif italic">solution</em></h2>
              <p className="mt-3 text-white/70">One fast, mobile-first platform with accounts, live exam and leaderboard features, deadline listings that remove themselves when expired, and automated content updates.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="light py-20">
        <div className="wrap">
          <h2 className="h2">Inside the <em>platform</em></h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {shots.map(([src, label, alt]) => (
              <figure key={src} className="rv">
                <Shot src={src} alt={alt} />
                <figcaption className="mt-3 font-semibold">{label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div className="rv">
              <h2 className="h2">What was <em>built</em></h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {["CGPA/GPA calculator", "CV maker", "Scholarships", "Jobs", "Exam preparation", "Leaderboard", "Book shop", "Student resources"].map((b) => (
                  <li key={b} className="rounded-full bg-deep/8 px-4 py-2">{b}</li>
                ))}
              </ul>
            </div>
            <div className="rv">
              <h2 className="h2">Technologies <em>used</em></h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {["Next.js", "TypeScript", "Tailwind CSS", "Supabase"].map((b) => (
                  <li key={b} className="rounded-full border border-deep/20 px-4 py-2 font-semibold">{b}</li>
                ))}
              </ul>
              <p className="mt-6">
                <a href={site.studentTools} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-violet">
                  Open the live project&nbsp;<Arrow />
                </a>
              </p>
            </div>
          </div>
          <p className="rv mt-12 rounded-2xl bg-deep/5 p-6">Client case studies will be added as projects complete. We do not show made-up clients, testimonials or results.</p>
        </div>
      </section>
      <CtaOrb />
    </>
  );
}
