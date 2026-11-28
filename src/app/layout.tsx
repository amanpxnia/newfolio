import type { Metadata, Viewport } from "next";
import { Figtree, Newsreader, Space_Mono } from "next/font/google";
import "./globals.css";
import { socialsConfirmed } from "@/content/site";
import { getContent } from "@/lib/content";
import { ContentProvider } from "@/components/ContentProvider";
import SourceTracker from "@/components/SourceTracker";
import Cursor from "@/components/Cursor";

const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", style: ["normal", "italic"], weight: ["400", "500"] });
const mono = Space_Mono({ subsets: ["latin"], variable: "--font-space-mono", weight: ["400", "700"] });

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
      <body className={`${sans.variable} ${serif.variable} ${mono.variable}`}><SourceTracker /><Cursor /><ContentProvider value={{ copy: content.copy, profile: content.profile, hero: content.hero }}>{children}</ContentProvider></body>
    </html>
  );
}
