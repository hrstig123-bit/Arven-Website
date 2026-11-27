"use client";

import { useMemo, useState } from "react";

import { CatalogCard } from "@/components/products/CatalogCard";
import { Reveal } from "@/components/ui/Reveal";
import {
  catalogProducts,
  filterCatalogByImagery,
  sortCatalogProducts,
  type CatalogSort,
} from "@/lib/catalog";
import { cn } from "@/lib/cn";

type ImageryFilter = "all" | "with-imagery" | "forthcoming";

const sorts: { id: CatalogSort; label: string }[] = [
  { id: "name-asc", label: "Name A–Z" },
  { id: "name-desc", label: "Name Z–A" },
  { id: "imagery-first", label: "Imagery first" },
];

const imageryFilters: { id: ImageryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "with-imagery", label: "With imagery" },
  { id: "forthcoming", label: "Forthcoming" },
];

/**
 * Lightweight discovery controls for the small Collection 01 catalog.
 * Only sorts/filters backed by real catalog fields.
 */
export function ProductDiscovery() {
  const [sort, setSort] = useState<CatalogSort>("name-asc");
  const [imagery, setImagery] = useState<ImageryFilter>("all");

  const products = useMemo(() => {
    const filtered = filterCatalogByImagery(catalogProducts, imagery);
    return sortCatalogProducts(filtered, sort);
  }, [sort, imagery]);

  return (
    <div>
      <div className="flex flex-col gap-5 border border-ivory/10 bg-espresso/30 p-4 backdrop-blur-[2px] sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <div>
          <p className="eyebrow text-ivory/50">Sort</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sort products">
            {sorts.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={sort === option.id}
                onClick={() => setSort(option.id)}
                className={cn(
                  "eyebrow px-3 py-2 ring-1 ring-inset transition duration-500 ease-luxe",
                  sort === option.id
                    ? "bg-ivory/10 text-ivory ring-ivory/45"
                    : "text-ivory/50 ring-ivory/15 hover:text-ivory hover:ring-ivory/35",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow text-ivory/50">Imagery</p>
          <div
            className="mt-3 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by imagery"
          >
            {imageryFilters.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={imagery === option.id}
                onClick={() => setImagery(option.id)}
                className={cn(
                  "eyebrow px-3 py-2 ring-1 ring-inset transition duration-500 ease-luxe",
                  imagery === option.id
                    ? "bg-ivory/10 text-ivory ring-ivory/45"
                    : "text-ivory/50 ring-ivory/15 hover:text-ivory hover:ring-ivory/35",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="mt-12 panel-editorial max-w-lg p-7">
          <p className="eyebrow text-champagne">No matches</p>
          <p className="mt-4 font-serif text-2xl text-ivory">
            Nothing fits this view.
          </p>
          <p className="type-caption mt-3 text-ivory/50">
            Try another imagery filter. The catalog is small — only real fields
            are used.
          </p>
          <button
            type="button"
            className="eyebrow mt-6 text-ivory/60 transition-colors hover:text-ivory"
            onClick={() => {
              setImagery("all");
              setSort("name-asc");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid list-none gap-x-8 gap-y-12 sm:mt-10 sm:grid-cols-2 sm:gap-y-14 lg:mt-12 lg:gap-x-12 lg:gap-y-16">
          {products.map((product, index) => (
            <li key={product.slug} className="min-w-0">
              <Reveal delay={Math.min(index, 3) * 0.05} className="h-full">
                <CatalogCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
