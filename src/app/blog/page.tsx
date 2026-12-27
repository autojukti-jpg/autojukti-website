import BlogList from "@/components/BlogList";
import { CtaOrb, PageHero } from "@/components/Ui";
import { categories, getPosts } from "@/lib/blog";
import { meta } from "@/lib/meta";

export const metadata = meta("Blog — AI Automation Guides | AutoJukti", "Simple guides on AI automation, Messenger, Facebook, lead generation and email for Bangladeshi businesses.", "/blog");

export default function Blog() {
  const posts = getPosts().map(({ html, toc, author, ...p }) => p);
  return (
    <>
      <PageHero crumbs={[["Blog", "/blog"]]} eyebrow="Blog" a="Automation," b="explained simply." />
      <section className="light py-16"><div className="wrap"><BlogList posts={posts} categories={categories} /></div></section>
      <CtaOrb />
    </>
  );
}
