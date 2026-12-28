import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/600.css";
import "./globals.css";
import { Footer, Navbar, Rail } from "@/components/Chrome";
import { ScrollEffects } from "@/components/Motion";
import ChatBot from "@/components/ChatBot";
import { JsonLd } from "@/components/Ui";
import { site, socials } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(site.url), title: "AutoJukti", other: { "google-adsense-account": "ca-pub-1321115196335980" } };
export const viewport: Viewport = { themeColor: "#0B1220" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-3 focus:text-ink">Skip to content</a>
        <Navbar />
        <Rail />
        <main id="main">{children}</main>
        <Footer />
        <ScrollEffects />
        <ChatBot />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url, logo: `${site.url}/brand/icon-square.png`, email: site.email, slogan: site.tagline, sameAs: socials.filter((s) => s.url).map((s) => s.url) },
          { "@type": "WebSite", name: site.name, url: site.url, publisher: { "@id": `${site.url}/#org` } },
        ] }} />
      </body>
    </html>
  );
}
