import type { Metadata } from "next";
import Link from "next/link";

import { CheckoutView } from "@/components/checkout/CheckoutView";
import { AtmosphereShell } from "@/components/ui/AtmosphereShell";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "ARVEN checkout preparation — Collection 01. No orders or payments can be placed yet.",
  alternates: {
    canonical: "/checkout",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return (
    <AtmosphereShell photo={photos.lifeWalnutTable} intensity="medium">
      <div className="container-page pb-24 pt-28 sm:pb-28 sm:pt-32 lg:pb-36 lg:pt-36">
        <header className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-champagne">
              <Link href="/cart" className="link-underline">
                Cart
              </Link>
              <span className="mx-3 text-ivory/25">/</span>
              Checkout
            </p>
          </Reveal>
          <h1 className="type-display-sm mt-4 text-ivory sm:mt-5">
            Checkout.
          </h1>
          <Reveal delay={0.08}>
            <p className="type-body mt-5 max-w-lg text-ivory/70">
              Being prepared — review a future contact and delivery form here.
              Nothing is submitted, and no payment can be completed.
            </p>
          </Reveal>
        </header>

        <div className="mt-12 sm:mt-14">
          <CheckoutView />
        </div>
      </div>
    </AtmosphereShell>
  );
}
