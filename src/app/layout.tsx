import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/layout/Footer";
import { IntroCurtain } from "@/components/layout/IntroCurtain";
import { Navigation } from "@/components/layout/Navigation";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { sans, serif } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ARVEN — A better space to work.",
    template: "%s — ARVEN",
  },
  description:
    "ARVEN designs premium workspace objects in leather, walnut and brass. Warm, quiet and made to last: a better space to work.",
  applicationName: "ARVEN",
  openGraph: {
    title: "ARVEN — A better space to work.",
    description:
      "Premium workspace objects in leather, walnut and brass. Collection 01 is in prototype.",
    siteName: "ARVEN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#eae6dd",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      id="top"
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable} antialiased`}
    >
      <body className="min-h-dvh bg-ivory text-graphite">
        {/* Without JavaScript nothing can scroll-reveal, so show everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>

        <a
          href="#main"
          className="eyebrow fixed left-4 top-4 z-[110] -translate-y-24 bg-graphite px-5 py-3 text-ivory transition-transform focus-visible:translate-y-0"
        >
          Skip to content
        </a>

        <IntroCurtain />

        <MotionProvider>
          <Navigation />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>

        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
