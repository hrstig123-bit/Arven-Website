import { photos, type Photo } from "@/lib/images";
import { colorways, type ProductId } from "@/lib/products";

/**
 * Commercial catalog — separate from the Collection 01 3D prototypes in
 * `products.ts`. Unknown fields stay unset; never invent specifications.
 */

export type AvailabilityStatus = "draft" | "coming-soon" | "available";

/** How an image may be presented — never claim unverified supplier photography. */
export type CatalogImageKind = "studio-render" | "colour-study" | "placeholder";

export type CatalogImage = {
  photo: Photo;
  kind: CatalogImageKind;
  /**
   * Optional link to a colour variant for gallery sync.
   * Selecting a draft swatch may show a related colour study — it does not
   * claim the physical product exists in that colour.
   */
  variantId?: string;
};

/** Short UI badge — never implies verified supplier photography. */
export function imageKindLabel(kind: CatalogImageKind): string {
  switch (kind) {
    case "studio-render":
      return "Studio render";
    case "colour-study":
      return "Colour study";
    case "placeholder":
      return "Forthcoming";
  }
}

export function imageKindCaption(kind: CatalogImageKind): string {
  switch (kind) {
    case "studio-render":
      return "Studio visualisation of a Collection 01 prototype — not supplier product photography.";
    case "colour-study":
      return "Material colour study for a draft variant under consideration — not a photograph of this product in that colour.";
    case "placeholder":
      return "Imagery forthcoming.";
  }
}

export type CatalogColorVariant = {
  id: string;
  name: string;
  /** Hex swatch when known; omit until confirmed. */
  swatch?: string;
  /** Variants under consideration are draft until supplier SKUs exist. */
  status: "draft" | "confirmed";
};

export type CatalogProduct = {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  /** Leave unset until a sellable price is confirmed. */
  price?: number;
  currency?: "DKK" | "EUR" | "USD";
  images: CatalogImage[];
  colorVariants: CatalogColorVariant[];
  /** Leave unset until the material is confirmed. */
  material?: string;
  /** Leave unset until dimensions are confirmed. */
  dimensions?: string;
  availability: AvailabilityStatus;
  featured: boolean;
  /**
   * Explicit purchase gate. Default false until supplier SKUs, prices and
   * fulfilment are confirmed. Never imply real orders while this is false.
   */
  purchasable: boolean;
  /**
   * Optional bridge into the interactive 3D studio prototype.
   * Absent when no matching prototype exists.
   */
  showcaseId?: ProductId;
};

/**
 * Colour studies already shown on the site — attached to the desk mat as
 * draft variants only (not confirmed supplier SKUs).
 */
const deskMatDraftColors: CatalogColorVariant[] = colorways.map((colorway) => ({
  id: colorway.id,
  name: colorway.name,
  swatch: colorway.swatch,
  status: "draft",
}));

/**
 * Collection catalog. Prices, unconfirmed materials and dimensions are omitted.
 * Studio stills are labelled as renders, not supplier photography.
 */
export const catalogProducts: CatalogProduct[] = [
  {
    slug: "desk-mat",
    name: "Desk Mat",
    shortDescription:
      "A generous desk surface in PU synthetic leather / leather-look.",
    fullDescription:
      "The Desk Mat defines where the work happens. It is specified in PU synthetic leather / leather-look, with multiple colour variants planned. Final dimensions, finish details and pricing are still being confirmed with suppliers.",
    material: "PU synthetic leather / leather-look",
    // price, dimensions: unset until confirmed
    images: [
      {
        photo: {
          ...photos.productDeskMat,
          alt: "ARVEN Desk Mat — studio visualisation of the Collection 01 prototype (not supplier product photography)",
        },
        kind: "studio-render",
      },
      {
        photo: {
          ...photos.editionBrown,
          alt: "Leather colour study — brown surface reference for a draft Desk Mat variant",
        },
        kind: "colour-study",
        variantId: "brown",
      },
      {
        photo: {
          ...photos.editionBlack,
          alt: "Leather colour study — black surface reference for a draft Desk Mat variant",
        },
        kind: "colour-study",
        variantId: "black",
      },
      {
        photo: {
          ...photos.editionForest,
          alt: "Leather colour study — forest green surface reference for a draft Desk Mat variant",
        },
        kind: "colour-study",
        variantId: "forest",
      },
      {
        photo: {
          ...photos.editionTaupe,
          alt: "Leather colour study — taupe surface reference for a draft Desk Mat variant",
        },
        kind: "colour-study",
        variantId: "taupe",
      },
      {
        photo: {
          ...photos.editionIvory,
          alt: "Leather colour study — ivory surface reference for a draft Desk Mat variant",
        },
        kind: "colour-study",
        variantId: "ivory",
      },
    ],
    colorVariants: deskMatDraftColors,
    availability: "draft",
    featured: true,
    purchasable: false,
    showcaseId: "desk-mat",
  },
  {
    slug: "cable-manager",
    name: "Cable Manager",
    shortDescription:
      "A desk cable manager for Collection 01. Material and details are still being confirmed.",
    fullDescription:
      "The Cable Manager is part of Collection 01. Product details, material, dimensions and pricing have not been confirmed yet. The image below, where shown, is a studio visualisation of an earlier prototype study — not verified supplier photography.",
    // material, dimensions, price: unset
    images: [
      {
        photo: {
          ...photos.productCableOrganizer,
          alt: "ARVEN Cable Manager — studio visualisation of a Collection 01 prototype study (not supplier product photography)",
        },
        kind: "studio-render",
      },
    ],
    colorVariants: [],
    availability: "draft",
    featured: true,
    purchasable: false,
    showcaseId: "cable-organizer",
  },
  {
    slug: "desk-organizer",
    name: "Desk Organizer",
    shortDescription:
      "A desk organizer for Collection 01. Material and details are still being confirmed.",
    fullDescription:
      "The Desk Organizer is part of Collection 01. Product details, material, dimensions, imagery and pricing have not been confirmed yet. No supplier photography is available at this stage.",
    images: [],
    colorVariants: [],
    availability: "draft",
    featured: true,
    purchasable: false,
    // no showcaseId — no matching 3D prototype
  },
  {
    slug: "pen-holder",
    name: "Pen Holder",
    shortDescription:
      "A pen holder for Collection 01. Material and details are still being confirmed.",
    fullDescription:
      "The Pen Holder is part of Collection 01. Product details, material, dimensions and pricing have not been confirmed yet. The image below, where shown, is a studio visualisation of an earlier prototype study — not verified supplier photography.",
    images: [
      {
        photo: {
          ...photos.productPenHolder,
          alt: "ARVEN Pen Holder — studio visualisation of a Collection 01 prototype study (not supplier product photography)",
        },
        kind: "studio-render",
      },
    ],
    colorVariants: [],
    availability: "draft",
    featured: true,
    purchasable: false,
    showcaseId: "pen-holder",
  },
];

export function getCatalogProduct(slug: string): CatalogProduct | undefined {
  return catalogProducts.find((product) => product.slug === slug);
}

/** Map a 3D showcase prototype id to its commercial catalog slug, if any. */
export function getCatalogSlugForShowcaseId(
  showcaseId: ProductId,
): string | undefined {
  return catalogProducts.find((product) => product.showcaseId === showcaseId)
    ?.slug;
}

export function getCatalogProductSlugs(): string[] {
  return catalogProducts.map((product) => product.slug);
}

/** Live catalog search — name, descriptions, material, availability only. */
export function searchCatalogProducts(query: string): CatalogProduct[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return catalogProducts.filter((product) => {
    const haystack = [
      product.name,
      product.shortDescription,
      product.fullDescription,
      product.material ?? "",
      product.slug.replace(/-/g, " "),
      availabilityLabel(product.availability),
      ...product.colorVariants.map((variant) => variant.name),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export type CatalogSort = "name-asc" | "name-desc" | "imagery-first";

/** Sort helpers for the small Collection 01 grid — no invented attributes. */
export function sortCatalogProducts(
  products: CatalogProduct[],
  sort: CatalogSort,
): CatalogProduct[] {
  const next = [...products];
  switch (sort) {
    case "name-asc":
      return next.sort((a, b) => a.name.localeCompare(b.name, "en"));
    case "name-desc":
      return next.sort((a, b) => b.name.localeCompare(a.name, "en"));
    case "imagery-first":
      return next.sort((a, b) => {
        const ai = a.images.length > 0 ? 0 : 1;
        const bi = b.images.length > 0 ? 0 : 1;
        if (ai !== bi) return ai - bi;
        return a.name.localeCompare(b.name, "en");
      });
    default:
      return next;
  }
}

/** Filter by imagery presence when meaningful for discovery. */
export function filterCatalogByImagery(
  products: CatalogProduct[],
  mode: "all" | "with-imagery" | "forthcoming",
): CatalogProduct[] {
  if (mode === "with-imagery") {
    return products.filter((product) => product.images.length > 0);
  }
  if (mode === "forthcoming") {
    return products.filter((product) => product.images.length === 0);
  }
  return products;
}

export function availabilityLabel(status: AvailabilityStatus): string {
  switch (status) {
    case "available":
      return "Available";
    case "coming-soon":
      return "Coming soon";
    case "draft":
      return "Draft — details forthcoming";
  }
}
