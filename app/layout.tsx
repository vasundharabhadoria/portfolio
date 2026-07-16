import type { Metadata, Viewport } from "next";
import { fontDisplay, fontSans } from "@/lib/fonts";
import { siteConfig } from "@/data/site";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { SiteNav } from "@/components/layout/site-nav";
import { SkipLink } from "@/components/layout/skip-link";
import { NeuralNetworkLoader } from "@/components/background/neural-network-loader";
import "./globals.css";

const title = `${siteConfig.name} — ${siteConfig.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ["software engineer", "full-stack developer", "portfolio", siteConfig.name],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    // Add a real 1200x630 image at public/og.png before deploying — see README "SEO".
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

// Matches --bg from styles/theme.css — keeps the browser chrome (mobile
// address bar, etc.) the same warm charcoal as the page itself.
export const viewport: Viewport = {
  themeColor: "#0b0d0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontSans.variable}`}>
      <body>
        <SkipLink />
        <SmoothScrollProvider>
          <NeuralNetworkLoader />
          <SiteNav />
          {/* z-10 keeps all real content above the fixed z-0 background canvas */}
          <div className="relative z-10">{children}</div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
