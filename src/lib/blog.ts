import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const dir = path.join(process.cwd(), "content/blog");
export const categories = ["AI Automation", "Facebook & Messenger", "Lead Generation", "Business Tips", "Tutorials"];

export type Post = {
  slug: string; title: string; description: string; category: string; date: string;
  author: string; featured: boolean; cover: string; minutes: number; html: string;
  toc: { id: string; text: string }[];
};

const slugify = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

export function getPosts(): Post[] {
  return fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f)).map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    const toc: Post["toc"] = [];
    const html = (marked.parse(content) as string).replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
      const id = slugify(text);
      toc.push({ id, text });
      return `<h2 id="${id}">${inner}</h2>`;
    });
    return {
      slug: f.replace(/\.mdx?$/, ""), title: data.title, description: data.description, category: data.category,
      date: new Date(data.date).toISOString().slice(0, 10), author: data.author, featured: !!data.featured,
      cover: data.cover ?? "", minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)), html, toc,
    };
  }).sort((a, b) => b.date.localeCompare(a.date) || Number(b.featured) - Number(a.featured) || a.slug.localeCompare(b.slug));
}

export const fmtDate = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
