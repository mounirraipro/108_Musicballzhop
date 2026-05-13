import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdSenseLoader from './components/AdSenseLoader';
import CookieConsentBanner from './components/CookieConsentBanner';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Music Ballz Hop – Free Online Browser Game",
    template: "%s | Music Ballz Hop",
  },
  description:
    "Play Music Ballz Hop online free — Play Music Ballz Hop free online — no download, no account needed. No download, no account needed.",
  keywords: [
    "Music Ballz Hop",
    "Music Ballz Hop online",
    "Music Ballz Hop free",
    "free online game",
    "browser game",
    "casual game",
  ],
  authors: [{ name: "Music Ballz Hop Team" }],
  creator: "Music Ballz Hop",
  publisher: "Music Ballz Hop",
  metadataBase: new URL("https://musicballzhop.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Music Ballz Hop",
    title: "Music Ballz Hop – Free Online Browser Game",
    description:
      "Play Music Ballz Hop free in your browser — Play Music Ballz Hop free online — no download, no account needed.",
    url: "https://musicballzhop.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Music Ballz Hop – Free Online Browser Game",
    description:
      "Play Music Ballz Hop free online — no download, no account needed. Play free online!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function getPublisherId() {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
  if (!raw) return '';
  return raw.startsWith('ca-pub-') ? raw : `ca-pub-${raw}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = getPublisherId();

  return (
    <html lang="en">
        <head>
        <AdSenseLoader publisherId={publisherId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Music Ballz Hop",
              url: "https://musicballzhop.com",
              description:
                "Play Music Ballz Hop free online — no download, no account needed.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://musicballzhop.com/blog?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Music Ballz Hop",
              url: "https://musicballzhop.com",
              logo: {
                "@type": "ImageObject",
                url: "https://musicballzhop.com/og-image.png",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://musicballzhop.com/contact",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
