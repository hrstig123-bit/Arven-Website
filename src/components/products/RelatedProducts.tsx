import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
import {
  catalogProducts,
  imageKindLabel,
  type CatalogProduct,
} from "@/lib/catalog";

type RelatedProductsProps = {
  product: CatalogProduct;
};

export function RelatedProducts({ product }: RelatedProductsProps) {
  const related = catalogProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="mt-16 border-t border-ivory/12 pt-14 sm:mt-20 sm:pt-16">
      <Reveal>
        <p className="eyebrow text-champagne">Collection 01</p>
        <h2 className="mt-4 font-serif text-[1.85rem] tracking-[-0.01em] text-ivory sm:text-[2.15rem]">
          More from the desk.
        </h2>
      </Reveal>

      <ul className="mt-8 grid list-none gap-6 sm:grid-cols-3 lg:gap-8">
        {related.map((item, index) => {
          const hero = item.images[0];
          return (
            <li key={item.slug}>
              <Reveal delay={index * 0.05}>
                <Link
                  href={`/products/${item.slug}`}
                  className="group block"
                  data-cursor="View"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy ring-1 ring-inset ring-ivory/10">
                    {hero ? (
                      <>
                        <Image
                          src={hero.photo.src}
                          alt={hero.photo.alt}
                          fill
                          sizes="(min-width: 640px) 30vw, 100vw"
                          className="object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.04]"
                          placeholder="blur"
                        />
                        <p className="eyebrow absolute bottom-3 left-3 bg-graphite/75 px-2 py-1.5 text-champagne backdrop-blur-sm">
                          {imageKindLabel(hero.kind)}
                        </p>
                      </>
                    ) : (
                      <div className="flex size-full items-end p-5">
                        <p className="eyebrow text-champagne">Forthcoming</p>
                      </div>
                    )}
                  </div>
                  <p className="mt-4 font-serif text-xl text-ivory">
                    {item.name}
                  </p>
                  <p className="type-caption mt-2 line-clamp-2 text-ivory/50">
                    {item.shortDescription}
                  </p>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
