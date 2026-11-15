import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/sections/ProductCard";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { getProduct } from "@/lib/products";

export function FeaturedProducts() {
  const deskMat = getProduct("desk-mat");
  const penHolder = getProduct("pen-holder");
  const cableOrganizer = getProduct("cable-organizer");

  return (
    <SectionShell
      id="objects"
      tone="ivory-light"
      className="surface-sand-wash overflow-hidden"
    >
      <div className="container-page relative z-[1] py-24 lg:py-40">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-leather">Collection 01 — The objects</p>
            </Reveal>
            <h2 className="type-display mt-6">
              <SplitText text="Three objects," />{" "}
              <SplitText
                text="one quiet desk."
                delay={0.15}
                className="italic"
              />
            </h2>
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="type-body max-w-md text-graphite/75">
              Our first collection is a set of three: a surface, a vessel and a
              tie. Each is shown here as a prototype while we refine materials,
              proportions and finish.
            </p>
          </Reveal>
        </header>

        <div className="mt-16 grid gap-x-8 gap-y-20 lg:mt-24 lg:grid-cols-12 lg:gap-y-0">
          <ProductCard
            product={deskMat}
            className="lg:col-span-7"
            frameClassName="aspect-[4/3]"
            sizes="(min-width: 1024px) 56vw, 100vw"
          />

          <ProductCard
            product={penHolder}
            className="lg:col-span-4 lg:col-start-9 lg:mt-40"
            frameClassName="aspect-square"
            imageClassName="object-[48%_50%]"
            sizes="(min-width: 1024px) 32vw, 100vw"
          />

          <ProductCard
            product={cableOrganizer}
            className="lg:col-span-4 lg:col-start-2 lg:mt-28"
            frameClassName="aspect-[4/5]"
            sizes="(min-width: 1024px) 32vw, 100vw"
          />

          <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-7 lg:mt-28">
            <Reveal>
              <blockquote className="type-lede">
                <p>
                  “Nothing on the desk that does not earn its place.
                  <em className="text-leather"> Nothing added for effect.</em>”
                </p>
              </blockquote>
              <p className="eyebrow mt-6 text-graphite/60">
                ARVEN design principle N° 1
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10">
              <Button href="#studio" variant="outline-dark">
                Explore the set in 3D
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
