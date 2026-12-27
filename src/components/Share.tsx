"use client";
import { useState } from "react";

export default function Share({ url, title }: { url: string; title: string }) {
  const [done, setDone] = useState(false);
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const links = [["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`], ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`], ["X", `https://twitter.com/intent/tweet?url=${u}&text=${t}`], ["WhatsApp", `https://wa.me/?text=${t}%20${u}`]];
  return (
    <div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-sm font-semibold">Share:</span>
      {links.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-full border border-deep/25 px-4 text-sm hover:bg-deep/5">{n}</a>)}
      <button type="button" className="min-h-11 rounded-full border border-deep/25 px-4 text-sm" onClick={() => navigator.clipboard?.writeText(url).then(() => setDone(true))}>{done ? "Link copied" : "Copy link"}</button>
    </div>
  );
}
