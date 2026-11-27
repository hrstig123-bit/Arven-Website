import type { Metadata } from "next";

import { WishlistView } from "@/components/wishlist/WishlistView";
import { AtmosphereShell } from "@/components/ui/AtmosphereShell";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Wishlist",
  description:
    "Saved Collection 01 studies from ARVEN. Local wishlist only — nothing is synced or purchased.",
  alternates: {
    canonical: "/wishlist",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function WishlistPage() {
  return (
    <AtmosphereShell photo={photos.lifeLeatherTray} intensity="soft">
      <div className="container-page pb-20 pt-28 sm:pb-28 sm:pt-32 lg:pb-36 lg:pt-36">
        <header className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-champagne">Wishlist</p>
          </Reveal>
          <h1 className="type-display-sm mt-4 text-ivory sm:mt-5">
            Saved studies.
          </h1>
          <Reveal delay={0.08}>
            <p className="type-body mt-5 max-w-xl text-ivory/70">
              A local list of Collection 01 products you want to revisit.
              Nothing is synced to an account, and nothing here is available to
              purchase yet.
            </p>
          </Reveal>
        </header>

        <div className="mt-12 sm:mt-14">
          <WishlistView />
        </div>
      </div>
    </AtmosphereShell>
  );
}
