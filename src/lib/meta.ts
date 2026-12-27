import type { Metadata } from "next";
export function meta(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "AutoJukti", type: "website", locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "AutoJukti" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"], site: "@Autojukti" },
  };
}
