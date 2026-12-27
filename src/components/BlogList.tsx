"use client";
import { useState } from "react";
import { PostCard, type Card } from "./PostCard";

export default function BlogList({ posts, categories }: { posts: (Card & { featured: boolean })[]; categories: string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const filtering = q.trim() !== "" || cat !== "All";
  const list = posts.filter((p) => (cat === "All" || p.category === cat) && `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(q.trim().toLowerCase()));
  const featured = !filtering ? list.find((p) => p.featured) : undefined;
  return (
    <>
      <label className="block max-w-md"><span className="sr-only">Search posts</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts…" className="min-h-12 w-full rounded-full border border-deep/25 px-5 text-base" />
      </label>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {["All", ...categories].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-11 rounded-full border px-4 text-sm ${cat === c ? "border-deep bg-deep text-white" : "border-deep/25"}`}>{c}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{list.length} posts</p>
      {featured && <div className="mt-8"><PostCard post={featured} as="h2" wide /></div>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* key includes the filter so results never stay hidden by the scroll reveal */}
        {list.filter((p) => p !== featured).map((p) => (
          <div key={p.slug} className="grid [&>.post]:!translate-y-0 [&>.post]:!opacity-100"><PostCard post={p} as="h2" /></div>
        ))}
      </div>
      {!list.length && <p className="mt-10">No posts found. Try another word or category.</p>}
    </>
  );
}
