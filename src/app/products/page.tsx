import type { Metadata } from "next";

import { ProductDiscovery } from "@/components/products/ProductDiscovery";
import { AtmosphereShell } from "@/components/ui/AtmosphereShell";
import { Reveal, RevealRule } from "@/components/ui/Reveal";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Collection 01 from ARVEN — desk objects in development. Details marked as draft until confirmed with suppliers.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Products — ARVEN",
    description: "Collection 01 from ARVEN — desk objects in development.",
    url: "/products",
    type: "website",
  },
};

export default function ProductsIndexPage() {
  return (
    <AtmosphereShell photo={photos.lifeMorningDesk} intensity="soft">
      <div className="container-page pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-32 lg:pt-36">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-champagne">Collection 01</p>
            </Reveal>
            <h1 className="type-display-sm mt-4 text-balance text-ivory sm:mt-5">
              The objects.
            </h1>
          </div>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="type-body max-w-md text-[0.9375rem] text-ivory/70 sm:text-base">
              Four desk products in development. Sort and filter only by real
              catalog fields — unconfirmed details stay hidden.
            </p>
          </Reveal>
        </header>

        <RevealRule className="mt-8 text-ivory/15 sm:mt-10" />

        <div className="mt-8 sm:mt-10">
          <ProductDiscovery />
        </div>
      </div>
    </AtmosphereShell>
  );
}
