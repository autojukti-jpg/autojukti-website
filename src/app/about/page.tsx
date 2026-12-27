import { CtaOrb, PageHero } from "@/components/Ui";
import { Star } from "@/components/Visuals";
import { meta } from "@/lib/meta";
import { site, team, teamPhotos } from "@/lib/site";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata = meta("About Us and Team — AutoJukti", "Meet the five co-founders of AutoJukti, an AI automation agency serving businesses in Bangladesh and worldwide.", "/about");

export default function About() {
  return (
    <>
      <PageHero crumbs={[["About", "/about"]]} eyebrow="About AutoJukti" a="Smart automation for" b="smart business." sub={site.about} />
      <section className="light py-20">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div className="rv">
            <h2 className="h2">Our <em>story</em></h2>
            <p className="mt-4 text-lg">Many businesses in Bangladesh talk to customers through comments and inboxes. Messages arrive at every hour, but people cannot sit beside a phone all day and night.</p>
            <p className="mt-4 text-lg">AutoJukti builds systems that handle this repeated work, so owners can spend their time on the business itself.</p>
          </div>
          <div className="rv">
            <h2 className="h2">Our <em>mission</em></h2>
            <p className="mt-4 text-2xl font-semibold text-violet">Smart Automation for Smart Business.</p>
            <p className="mt-4 text-lg">Make useful automation simple enough for any business owner to understand and use.</p>
            <h2 className="h2 mt-10">Our <em>vision</em></h2>
            <p className="mt-4 text-lg">A world where small businesses compete with big companies — because their messages, leads and follow-ups run automatically, day and night, in Bangladesh and worldwide.</p>
          </div>
        </div>
      </section>
      <section data-p className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute -right-40 -top-20 opacity-25"><Star /></div>
        <div className="wrap relative">
          <h2 className="h2">What we <em>value</em></h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[["Honesty", "No invented numbers or promises we cannot keep."], ["Simplicity", "Systems your team can actually use."], ["People first", "A human takes over when it matters."], ["Bangla-friendly", "We talk in the language you are comfortable with."]].map(([t, d]) => (
              <li key={t} className="card rv"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 text-white/65">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="light py-20">
        <div className="wrap">
          <h2 className="h2 text-center">Meet the <em>team</em></h2>
          <ul className="mt-10 flex flex-wrap justify-center gap-5">
            {team.map(([name, role, ini, duty], i) => (
              <li key={name} className="post rv w-full p-7 text-center sm:w-72" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                {teamPhotos.includes(ini)
                  ? <img src={`${BP}/team/${ini}.jpg`} alt={name} loading="lazy" className="mx-auto h-28 w-28 rounded-full object-cover" />
                  : <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-violet to-blue font-serif text-4xl italic text-white" role="img" aria-label={`Initials of ${name}`}>{ini}</div>}
                <h3 className="mt-4 text-lg font-semibold">{name}</h3>
                <p className="text-sm font-semibold text-violet">{role}</p>
                <p className="mt-2 text-sm">{duty}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaOrb />
    </>
  );
}
