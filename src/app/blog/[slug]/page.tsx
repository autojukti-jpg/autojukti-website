import { notFound } from "next/navigation";
import { Cover, PostCard } from "@/components/PostCard";
import Share from "@/components/Share";
import { Crumbs, DmButton, JsonLd } from "@/components/Ui";
import { fmtDate, getPosts } from "@/lib/blog";
import { meta } from "@/lib/meta";
import { site, team } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug)!;
  return meta(`${p.title} — AutoJukti`, p.description, `/blog/${p.slug}`);
}

export default async function PostPage({ params }: P) {
  const all = getPosts();
  const { slug } = await params;
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  const url = `${site.url}/blog/${p.slug}`;
  const role = team.find((t) => t[0] === p.author)?.[1];
  const related = [...all.filter((x) => x !== p)].sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 3);
  return (
    <>
      <header className="page-hero pt-28 pb-12 sm:pt-36">
        <div className="wrap !max-w-3xl">
          <Crumbs items={[["Blog", "/blog"], [p.title, `/blog/${p.slug}`]]} />
          <p className="text-sm text-cyan">{p.category}</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-5 text-white/70">By {p.author}{role && `, ${role}`} · <time dateTime={p.date}>{fmtDate(p.date)}</time> · {p.minutes} min read</p>
        </div>
      </header>
      <article className="light py-10">
        <div className="wrap !max-w-3xl">
          <Cover post={p} className="h-52 rounded-3xl sm:h-80" />
          {p.toc.length > 0 && (
            <nav aria-label="Table of contents" className="my-8 rounded-2xl bg-deep/5 p-5">
              <b>In this article</b>
              <ol className="mt-2 list-decimal pl-5">{p.toc.map((t) => <li key={t.id}><a className="inline-flex min-h-11 items-center hover:text-violet" href={`#${t.id}`}>{t.text}</a></li>)}</ol>
            </nav>
          )}
          <div className="prose-post" dangerouslySetInnerHTML={{ __html: p.html }} />
          <div className="my-8"><Share url={url} title={p.title} /></div>
          <aside className="rounded-3xl bg-gradient-to-br from-deep to-[#0B1220] p-7 text-center text-white">
            <p className="text-2xl font-semibold">Want this working for your business?</p>
            <p lang="bn" className="bn mt-2 text-cyan">মেসেজ দিন, আমরা বাংলায় বুঝিয়ে বলবো।</p>
            <div className="mt-5"><DmButton /></div>
            <p className="mt-3 break-all text-sm text-white/70">{site.email}</p>
          </aside>
        </div>
        <div className="wrap mt-16">
          <h2 className="h2 mb-8">Related <em>posts</em></h2>
          <div className="grid gap-5 md:grid-cols-3">{related.map((r) => <PostCard key={r.slug} post={r} />)}</div>
        </div>
      </article>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, mainEntityOfPage: url, image: `${site.url}${p.cover || "/og.png"}`, articleSection: p.category, author: { "@type": "Person", name: p.author }, publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/icon-square.png` } } }} />
    </>
  );
}
