import Link from "next/link";

export type Card = { slug: string; title: string; description: string; category: string; date: string; minutes: number; cover: string };

const hues: Record<string, string> = { "AI Automation": "#2563EB", "Facebook & Messenger": "#3B82F6", "Lead Generation": "#0f8fa8", "Business Tips": "#14243A", Tutorials: "#2563EB" };

export function Cover({ post, className = "h-44" }: { post: Pick<Card, "category" | "cover" | "title">; className?: string }) {
  if (post.cover) return <img src={post.cover} alt={post.title} loading="lazy" className={`w-full object-cover ${className}`} />;
  return (
    <div className={`cover ${className}`} style={{ "--hue": hues[post.category] ?? "#14243A" } as React.CSSProperties} aria-hidden="true">
      <i /><i /><i />
    </div>
  );
}

export function PostCard({ post, as: H = "h3", wide = false }: { post: Card; as?: "h2" | "h3"; wide?: boolean }) {
  const date = new Date(post.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return (
    <Link href={`/blog/${post.slug}`} className={`post rv group ${wide ? "block md:grid md:grid-cols-2" : "flex flex-col"}`}>
      <Cover post={post} className={wide ? "h-52 md:h-full md:min-h-72" : "h-44"} />
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <p className="text-xs font-semibold text-violet">{wide && "Featured · "}{post.category}</p>
        <H className={`mt-2 font-semibold leading-snug ${wide ? "text-2xl sm:text-3xl" : "text-xl"}`}>{post.title}</H>
        <p className="mt-2 flex-1 text-[#475569]">{post.description}</p>
        <p className="mt-4 text-sm text-[#64748B]">{date} · {post.minutes} min read</p>
      </div>
    </Link>
  );
}
