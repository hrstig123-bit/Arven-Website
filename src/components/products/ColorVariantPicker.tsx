"use client";

import type { CatalogColorVariant } from "@/lib/catalog";
import { cn } from "@/lib/cn";

type ColorVariantPickerProps = {
  variants: CatalogColorVariant[];
  value: string | null;
  onChange: (id: string | null) => void;
};

/**
 * Accessible colour swatches. Draft variants are labelled as such and never
 * implied as purchasable SKUs.
 */
export function ColorVariantPicker({
  variants,
  value,
  onChange,
}: ColorVariantPickerProps) {
  if (variants.length === 0) return null;

  const active = variants.find((variant) => variant.id === value) ?? null;
  const allDraft = variants.every((variant) => variant.status === "draft");
  const confirmedCount = variants.filter((v) => v.status === "confirmed").length;

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h2 className="eyebrow text-ivory/50">Colour</h2>
        {active ? (
          <p className="font-serif text-lg italic text-ivory/90">
            {active.name}
            {active.status === "draft" ? (
              <span className="eyebrow ml-3 align-middle not-italic text-[0.6rem] tracking-[0.22em] text-champagne">
                Draft
              </span>
            ) : null}
          </p>
        ) : (
          <p className="type-caption text-ivory/45">Select a study</p>
        )}
      </div>

      <p className="type-caption mt-3 max-w-md text-ivory/55">
        {allDraft
          ? "Draft colour studies only — not available to purchase. A selected swatch previews a related material study, not a finished product SKU."
          : confirmedCount > 0
            ? "Confirmed colours can be selected. Draft options remain marked and are not for sale."
            : "Colour options from product data."}
      </p>

      <ul
        className="mt-7 flex flex-wrap gap-3.5 sm:gap-4"
        role="listbox"
        aria-label="Colour variants"
      >
        {variants.map((variant) => {
          const selected = value === variant.id;
          const isDraft = variant.status === "draft";
          return (
            <li key={variant.id}>
              <button
                type="button"
                role="option"
                aria-selected={selected}
                aria-label={`${variant.name}${isDraft ? ", draft — not for purchase" : ""}`}
                title={
                  isDraft
                    ? `${variant.name} — draft, not for purchase`
                    : variant.name
                }
                onClick={() => onChange(selected ? null : variant.id)}
                className={cn(
                  "flex size-12 items-center justify-center rounded-full ring-1 ring-inset transition duration-500 ease-luxe sm:size-[2.75rem]",
                  selected
                    ? "scale-105 ring-ivory"
                    : "ring-transparent hover:scale-105 hover:ring-ivory/40",
                )}
                data-cursor={isDraft ? "Study" : "Select"}
              >
                <span
                  className={cn(
                    "relative size-7 rounded-full shadow-[inset_0_0_0_1px_rgba(224,213,197,0.22)] transition-transform duration-500 ease-luxe",
                    selected && "scale-110",
                    isDraft &&
                      "after:absolute after:inset-[-3px] after:rounded-full after:border after:border-dashed after:border-champagne/50",
                  )}
                  style={{
                    backgroundColor: variant.swatch ?? "#b09a80",
                  }}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
