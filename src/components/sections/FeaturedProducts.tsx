import { ProductCard } from "@/components/sections/ProductCard";
import { Button } from "@/components/ui/Button";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { getFeaturedCatalogProducts } from "@/lib/catalog";

export function FeaturedProducts() {
  const featured = getFeaturedCatalogProducts();
  const deskMat = featured.find((p) => p.slug === "desk-mat");
  const penHolder = featured.find((p) => p.slug === "pen-holder");
  const cableManager = featured.find((p) => p.slug === "cable-manager");
  const deskOrganizer = featured.find((p) => p.slug === "desk-organizer");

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
              <p className="mt-5 font-serif text-5xl font-light leading-none text-leather/30 lg:text-6xl">
                02
              </p>
            </Reveal>
            <h2 className="type-display mt-6">
              <SplitText text="Four objects," />{" "}
              <SplitText
                text="one quiet desk."
                delay={0.15}
                className="italic text-leather"
              />
            </h2>
          </div>
          <Reveal delay={0.15} className="panel-editorial-light p-6 lg:col-span-4 lg:col-start-9 lg:p-7">
            <p className="type-body max-w-md text-graphite/75">
              Our first collection is four desk objects in development. Confirmed
              details appear on each product page; everything else stays clearly
              marked as draft.
            </p>
          </Reveal>
        </header>

        <div className="mt-16 grid gap-x-8 gap-y-20 lg:mt-24 lg:grid-cols-12 lg:gap-y-0">
          {deskMat ? (
            <ProductCard
              product={deskMat}
              className="lg:col-span-7"
              frameClassName="aspect-[4/3]"
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
          ) : null}

          {penHolder ? (
            <ProductCard
              product={penHolder}
              className="lg:col-span-4 lg:col-start-9 lg:mt-40"
              frameClassName="aspect-square"
              imageClassName="object-[48%_50%]"
              sizes="(min-width: 1024px) 32vw, 100vw"
            />
          ) : null}

          {cableManager ? (
            <ProductCard
              product={cableManager}
              className="lg:col-span-4 lg:col-start-2 lg:mt-28"
              frameClassName="aspect-[4/5]"
              sizes="(min-width: 1024px) 32vw, 100vw"
            />
          ) : null}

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
            <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-4">
              <Button href="/#studio" variant="outline-dark">
                Explore the set in 3D
              </Button>
              <Button href="/products" variant="outline-dark">
                All products
              </Button>
            </Reveal>
          </div>

          {deskOrganizer ? (
            <ProductCard
              product={deskOrganizer}
              className="lg:col-span-5 lg:col-start-2 lg:mt-16"
              frameClassName="aspect-[5/4]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          ) : null}
        </div>
      </div>
    </SectionShell>
  );
}
