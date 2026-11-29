import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { socialsConfirmed } from "@/content/site";
import { getContent } from "@/lib/content";
import { ContentProvider } from "@/components/ContentProvider";
import SourceTracker from "@/components/SourceTracker";
import Cursor from "@/components/Cursor";
import SiteAnalytics from "@/components/SiteAnalytics";
import SmoothScroll from "@/components/SmoothScroll";

// Fonts are self-hosted (src/fonts) so builds never depend on reaching Google Fonts.
const figtree = localFont({ src: "../fonts/figtree-latin-wght-normal.woff2", variable: "--font-figtree", weight: "300 900", display: "swap", fallback: ["system-ui", "sans-serif"], adjustFontFallback: false });
const newsreader = localFont({
  src: [
    { path: "../fonts/newsreader-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: false,
});
const spaceMono = localFont({
  src: [
    { path: "../fonts/space-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/space-mono-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-space-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
  adjustFontFallback: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = (await getContent()).profile;
  return {
    title: { default: `${profile.name} — ${profile.role}`, template: `%s · ${profile.name}` },
    description: profile.shortBio,
    openGraph: { title: `${profile.name} — ${profile.tagline}`, description: profile.shortBio, type: "profile" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffef8" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0a" },
  ],
};

// Sets the saved theme before paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  const { profile, socials } = content.profile;
  // Identity claims (rel="me", sameAs) only once handles are confirmed.
  const live = socialsConfirmed ? socials.filter((s) => s.url) : [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.shortBio,
    sameAs: live.map((s) => s.url),
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {live.map((s) => (
          <link key={s.id} rel="me" href={s.url} />
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${figtree.variable} ${newsreader.variable} ${spaceMono.variable}`}><SourceTracker /><SmoothScroll /><Cursor /><ContentProvider value={{ copy: content.copy, profile: content.profile, hero: content.hero }}>{children}</ContentProvider><SiteAnalytics /></body>
    </html>
  );
}
