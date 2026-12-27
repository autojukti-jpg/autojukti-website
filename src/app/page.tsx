import Link from "next/link";
import Fx from "@/components/Fx";
import { ChatDemo, Counter } from "@/components/Motion";
import { Arrow, CtaOrb, DmButton, FaqList, Pill, ServiceCards } from "@/components/Ui";
import { PostCard } from "@/components/PostCard";
import { Hex, Shot, Star, WorkflowFlow } from "@/components/Visuals";
import { getPosts } from "@/lib/blog";
import { meta } from "@/lib/meta";
import { homeFaq, services, site, steps } from "@/lib/site";

export const metadata = meta("AutoJukti — AI Automation Agency in Bangladesh", "AI automation agency from Bangladesh. Automatic customer replies, lead capture and follow-ups for Facebook, Messenger, websites and email.", "/");

const Words = ({ text, em }: { text: string; em?: boolean }) =>
  <>{text.split(" ").map((w, i) => <span key={i}><span className={`lw ${em ? "font-serif italic" : ""}`}>{w}</span> </span>)}</>;

const problems = [
  ["Missed messages", "Questions pile up in the inbox and comments while you are busy with real work.", <><rect x="10" y="16" width="44" height="32" rx="4" /><path d="M10 20l22 17 22-17" /><circle cx="52" cy="16" r="6" /></>],
  ["Late replies", "A customer asks at night. By morning they may have asked someone else.", <><circle cx="32" cy="32" r="22" /><path d="M32 18v14l10 7" /></>],
  ["Lost leads", "Names and numbers stay scattered in chats, and follow-up never happens.", <><path d="M10 12h44L38 32v14l-12 8V32z" /><path d="M50 40v14m0 0l-5-5m5 5l5-5" /></>],
] as const;

export default function Home() {
  const posts = getPosts().slice(0, 3);
  const headline = ["Your", "business", "replies", "even", "while", "you", "sleep."];
  return (
    <>
      {/* 1 · hero: cube cluster that bursts apart on scroll */}
      <section data-scene="top" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_65%_35%,#14243A,#0B1220_65%)] pt-[320px] pb-16 lg:min-h-screen lg:pt-36">
        <Fx scene="cubes" />
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Pill>AI automation agency for growing businesses</Pill>
            <h1 className="h1 mt-6 [text-shadow:0_4px_40px_#0B1220]">
              {headline.map((w, i) => (
                <span key={w}><span className="word" style={{ animationDelay: `${i * 90}ms` }}>{w === "sleep." ? <em>sleep.</em> : w}</span> </span>
              ))}
            </h1>
            <p lang="bn" className="bn mt-5 text-xl font-semibold text-cyan sm:text-2xl">আপনার ব্যবসা ঘুমিয়ে থাকলেও গ্রাহক উত্তর পাবে!</p>
            <p className="mt-4 max-w-xl text-lg text-white/75 [text-shadow:0_2px_16px_#0B1220]">We build automation systems that answer customers, capture leads, and follow up automatically.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/pricing" className="btn btn-cta">Book a Free Consultation <Arrow /></Link>
              <Link href="/work" className="btn btn-ghost">Explore Our Work <Arrow /></Link>
            </div>
            <p className="mt-4 text-sm text-white/55">Free consultation · No obligation · Custom quote for your business</p>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      {/* trust strip */}
      <section aria-label="Our services" className="marquee-box overflow-hidden border-y border-white/10 bg-ink py-4">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0" aria-hidden={k === 1}>
              {[...services, ...services].map((s, i) => (
                <li key={i} className="mr-3"><Link tabIndex={k || i >= services.length ? -1 : 0} href={`/services/${s.slug}`} className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 px-5 text-sm text-white/80 hover:border-cyan">✦ {s.name}</Link></li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* 2 · problem: three glass panels */}
      <section className="bg-[radial-gradient(ellipse_at_50%_60%,#0F1D33,#0B1220_70%)] py-24">
        <div className="wrap text-center">
          <Pill>The problem</Pill>
          <h2 className="h2 mt-4">Where customers <em>slip away</em></h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {problems.map(([t, d, icon], i) => (
              <div key={t} className={`rv ${i === 1 ? "md:translate-y-6" : ""}`} style={{ transitionDelay: `${i * 120}ms` }}>
                <div className={`glass h-full px-6 py-10 ${i === 0 ? "tilt-l" : i === 2 ? "tilt-r" : ""}`}>
                  <svg viewBox="0 0 64 64" className="ico mx-auto h-20 w-20 text-[#BFDBFE]" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">{icon}</svg>
                  <h3 className="mt-6 text-2xl font-medium">{t}</h3>
                  <p className="mt-3 text-white/65">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* workflow animation, below the hero */}
      <section className="bg-ink py-24">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div className="rv">
            <Pill>How automation works</Pill>
            <h2 className="h2 mt-4">From first message to <em>business result</em></h2>
            <p className="mt-4 max-w-md text-lg text-white/70">Every enquiry is captured, answered by AI, saved to your lead list and followed up automatically — so no customer waits and no lead is lost.</p>
            <div className="mt-6"><Link href="/pricing" className="btn btn-cta">Book a Free Consultation <Arrow /></Link></div>
          </div>
          <div className="rv mx-auto w-full max-w-md"><WorkflowFlow /></div>
        </div>
      </section>

      {/* 3 · overview: floating hex cubes, words light up */}
      <section data-p className="relative grid min-h-[90vh] place-items-center overflow-hidden bg-[linear-gradient(180deg,#0B1220,#10203A_35%,#10203A_65%,#0B1220)] py-28">
        <Hex size={340} className="-left-28 top-10 opacity-60" />
        <Hex size={150} className="right-[4%] bottom-16 opacity-80" delay={-3} />
        <Hex size={70} className="right-[24%] top-14" delay={-6} />
        <div className="wrap relative text-center">
          <Pill>What we are</Pill>
          <p className="big mx-auto mt-6 max-w-4xl font-medium">
            <Words text="AutoJukti" em /><Words text="is an AI automation agency. We build automation systems that" /><Words text="answer customers, capture leads, and follow up automatically" em /><Words text="— so a business keeps working even while the owner sleeps." />
          </p>
          <ul className="rv mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-3">
            {[[<Counter key="s" to={5} />, "services"], [<Counter key="t" to={5} />, "co-founders"], ["24/7", "automation"]].map(([n, l], i) => (
              <li key={i} className="glass px-2 py-5"><b className="block font-serif text-4xl font-normal italic sm:text-5xl">{n}</b><span className="text-sm text-white/60">{l}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 · star */}
      <section data-p className="relative flex min-h-[90vh] items-end overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#14243A,#0B1220_68%)] pb-20 pt-24">
        <div className="absolute inset-0 grid place-items-center"><Star /></div>
        <div className="wrap rv relative">
          <h2 className="h2 max-w-xl [text-shadow:0_2px_24px_#0B1220,0_0_8px_#0B1220]">Smart Automation<br />for <em>Smart Business</em></h2>
          <p className="mt-4 max-w-md text-white/80 [text-shadow:0_1px_12px_#0B1220,0_0_6px_#0B1220]">Built for businesses that sell and support through Facebook, Messenger, websites and email — in Bangladesh and worldwide.</p>
        </div>
      </section>

      {/* 5 · live demo rising over light streaks */}
      <section data-scene className="relative overflow-hidden py-24">
        <Fx scene="warp" />
        <div className="wrap relative">
          <h2 className="h2 rv">Every message,<br /><em>answered.</em></h2>
          <p className="rv mt-4 max-w-md text-white/70">Watch a keyword comment become a DM, a short form and a saved lead. This is a demonstration animation, not real customer data.</p>
          <div data-p className="mt-12">
            <div className="rise glass grid gap-8 p-4 sm:p-8 md:grid-cols-[1fr_1.1fr] md:items-center">
              <ol className="space-y-3">
                {["Keyword comment on your post", "Automatic DM in Messenger", "Short form: name and number", "Lead saved and team notified"].map((s, i) => (
                  <li key={s} className="rv flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4" style={{ transitionDelay: `${i * 100}ms` }}>
                    <span className="font-serif text-3xl italic text-cyan">{i + 1}</span>{s}
                  </li>
                ))}
              </ol>
              <div className="flex justify-center"><ChatDemo /></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 · services */}
      <section className="bg-ink py-24">
        <div className="wrap">
          <div className="text-center">
            <Pill>Services</Pill>
            <h2 className="h2 mt-4">Five systems, <em>one goal</em></h2>
          </div>
          <div className="mt-12"><ServiceCards list={services} /></div>
        </div>
      </section>

      {/* 7 · how it works over the isometric cube field */}
      <section data-scene className="relative overflow-hidden py-24">
        <Fx scene="grid" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0B1220,transparent_22%,transparent_60%,#0B1220)]" />
        <div className="wrap relative">
          <div className="text-center"><h2 className="h2 [text-shadow:0_2px_24px_#0B1220]">How it <em>works</em></h2></div>
          <ol className="mt-56 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="glass rv !bg-ink/75 p-6" style={{ transitionDelay: `${i * 110}ms` }}>
                <span className="font-serif text-4xl italic text-cyan">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-white/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8 · why us over the mosaic */}
      <section data-scene className="relative flex min-h-[90vh] items-end overflow-hidden bg-[#0E1B30] pt-64 pb-16">
        <Fx scene="mosaic" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0B1220,transparent_25%,#0E1B30d9_70%,#0B1220)]" />
        <div className="wrap relative grid gap-10 md:grid-cols-2 md:items-end">
          <h2 className="h2 rv">Why <em>AutoJukti</em></h2>
          <ul className="space-y-4">
            {[["Bangla-speaking team", "Explain your problem in your own language."], ["Built for Bangladeshi businesses", "Designed around comments, inboxes and phones."], ["Honest pricing", "Quoted after a free consultation, no hidden charges."], ["Support in Bangla", "Help you can understand after launch."]].map(([t, d], i) => (
              <li key={t} className="rv border-b border-white/15 pb-4" style={{ transitionDelay: `${i * 90}ms` }}><h3 className="text-xl font-semibold">{t}</h3><p className="text-white/70">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9 · work preview */}
      <section className="bg-ink py-24">
        <div className="wrap">
          <Pill>Our work</Pill>
          <h2 className="h2 mt-4">Something you can <em>open and try</em></h2>
          <div className="card rv mt-10 grid gap-8 md:grid-cols-2 md:items-center md:p-10">
            <div>
              <h3 className="text-3xl font-semibold">Student Tools</h3>
              <p className="mt-3 text-white/70">A free platform for Bangladeshi students: CGPA/GPA calculator, CV maker, scholarships, jobs, exam preparation, leaderboard and book shop. Built and run by AutoJukti.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={site.studentTools} target="_blank" rel="noopener" className="btn btn-light">Visit live project <Arrow /></a>
                <Link href="/work" className="btn btn-ghost">See the project</Link>
              </div>
            </div>
            <Shot src="/work/student-tools-home.jpg" alt="Student Tools home page with CGPA calculator, jobs and scholarships" />
          </div>
          <p className="rv mt-5 text-white/60">More projects coming. We will add them only when they are real and finished.</p>
        </div>
      </section>

      {/* 10 · blog + faq on light */}
      <section className="light py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="h2">From the <em>blog</em></h2>
            <Link href="/blog" className="inline-flex min-h-11 items-center font-semibold text-violet">All posts&nbsp;<Arrow /></Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          <div className="mt-24 text-center"><Pill>FAQ</Pill><h2 className="h2 mt-4 mb-10">Honest <em>answers</em></h2></div>
          <FaqList items={homeFaq} />
        </div>
      </section>

      {/* 11 · tagline wall */}
      <section data-scene className="relative grid min-h-[70vh] place-items-center overflow-hidden bg-[#12263F] px-5 py-24 text-center">
        <Fx scene="mosaic" className="opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0E1B30e6_30%,transparent_75%)]" />
        <div className="rv relative">
          <p className="big max-w-3xl font-medium"><em>Smart Automation</em> for Smart Business</p>
          <p lang="bn" className="bn mt-3 text-lg text-cyan">আপনি ঘুমান, সিস্টেম কাজ করুক।</p>
          <div className="mt-6"><DmButton label="Message Us" /></div>
        </div>
      </section>

      <CtaOrb />
    </>
  );
}
