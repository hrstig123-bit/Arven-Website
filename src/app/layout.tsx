import type { Metadata, Viewport } from "next";

import { CartRoot } from "@/components/cart/CartRoot";
import { ExperienceRoot } from "@/components/experience/ExperienceRoot";
import { Footer } from "@/components/layout/Footer";
import { IntroCurtain } from "@/components/layout/IntroCurtain";
import { Navigation } from "@/components/layout/Navigation";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { sans, serif } from "@/lib/fonts";
import { getSiteUrl } from "@/lib/site";

import "./globals.css";

const siteUrl = getSiteUrl();

const title = "ARVEN — A better space to work.";
const description =
  "ARVEN designs premium workspace objects in leather, walnut and brass. Warm, quiet and made to last — a better space to work.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — ARVEN",
  },
  description,
  applicationName: "ARVEN",
  authors: [{ name: "ARVEN" }],
  creator: "ARVEN",
  publisher: "ARVEN",
  keywords: [
    "ARVEN",
    "workspace accessories",
    "desk mat",
    "pen holder",
    "cable organizer",
    "leather",
    "walnut",
    "brass",
    "Scandinavian design",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    siteName: "ARVEN",
    locale: "en_GB",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#29231f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      id="top"
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable} antialiased`}
    >
      <body className="min-h-dvh bg-espresso text-ivory">
        {/* Without JavaScript nothing can scroll-reveal, so show everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>

        <a
          href="#main"
          className="eyebrow fixed left-4 top-4 z-[110] -translate-y-24 bg-navy px-5 py-3 text-ivory transition-transform focus-visible:translate-y-0"
        >
          Skip to content
        </a>

        <IntroCurtain />

        <MotionProvider>
          <Navigation />
          <main id="main">{children}</main>
          <Footer />
          <CartRoot />
          <ExperienceRoot />
        </MotionProvider>

        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
