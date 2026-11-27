import type { Metadata } from "next";

import { CartPageNotice } from "@/components/cart/CartPageNotice";
import { CartSummary } from "@/components/cart/CartSummary";
import { AtmosphereShell } from "@/components/ui/AtmosphereShell";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Cart",
  description:
    "ARVEN cart — Collection 01 previews. Checkout and payments are not available yet.",
  alternates: {
    canonical: "/cart",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartPage() {
  return (
    <AtmosphereShell photo={photos.lifeLeatherTray} intensity="medium">
      <div className="container-page pb-20 pt-28 sm:pb-28 sm:pt-32 lg:pb-36 lg:pt-36">
        <header className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-champagne">Cart</p>
          </Reveal>
          <h1 className="type-display-sm mt-4 text-ivory sm:mt-5">
            Your selection.
          </h1>
          <Reveal delay={0.08}>
            <p className="type-body mt-5 max-w-xl text-ivory/70">
              A local preview cart for Collection 01. Products are not available
              for purchase, and no payment or order flow is connected.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-5">
            <CartPageNotice />
          </Reveal>
        </header>

        <Reveal delay={0.12} className="mt-12 max-w-2xl sm:mt-14">
          <div className="panel-editorial p-5 sm:p-8 lg:p-9">
            <CartSummary variant="page" />
          </div>
        </Reveal>
      </div>
    </AtmosphereShell>
  );
}
