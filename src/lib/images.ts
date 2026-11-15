import type { StaticImageData } from "next/image";

import editionBlack from "@/assets/images/edition-black.jpg";
import editionBrown from "@/assets/images/edition-brown.jpg";
import editionForest from "@/assets/images/edition-forest.jpg";
import editionIvory from "@/assets/images/edition-ivory.jpg";
import editionTaupe from "@/assets/images/edition-taupe.jpg";
import heroDeskLamp from "@/assets/images/hero-desk-lamp.jpg";
import lifeInterior from "@/assets/images/life-interior.jpg";
import lifeLampLight from "@/assets/images/life-lamp-light.jpg";
import lifeLeatherTray from "@/assets/images/life-leather-tray.jpg";
import lifeMorningDesk from "@/assets/images/life-morning-desk.jpg";
import lifeScandiDesk from "@/assets/images/life-scandi-desk.jpg";
import lifeWalnutTable from "@/assets/images/life-walnut-table.jpg";
import productCableOrganizer from "@/assets/images/product-cable-organizer.jpg";
import productDeskMat from "@/assets/images/product-desk-mat.jpg";
import productPenHolder from "@/assets/images/product-pen-holder.jpg";
import storyPattern from "@/assets/images/story-pattern.jpg";
import storyTools from "@/assets/images/story-tools.jpg";
import storyWalnut from "@/assets/images/story-walnut.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Photographer handle, studio credit, or render attribution. */
  credit: string;
  /** Source URL when the asset is licensed stock; empty for ARVEN renders. */
  source: string;
};

const unsplash = (slug: string) => `https://unsplash.com/photos/${slug}`;

/**
 * Lifestyle and story photography is Unsplash stock (Unsplash License) standing
 * in for a future ARVEN shoot. Product card images are branded stills rendered
 * from the Collection 01 3D prototypes.
 */
export const photos = {
  hero: {
    src: heroDeskLamp,
    alt: "A wooden desk in a dark room, lit by a single desk lamp",
    credit: "@bthstvn",
    source: unsplash("okUB5th8QtQ"),
  },
  productDeskMat: {
    src: productDeskMat,
    alt: "ARVEN leather desk mat with stitched border and stamped wordmark, shown with the Collection 01 set",
    credit: "ARVEN studio render",
    source: "",
  },
  productPenHolder: {
    src: productPenHolder,
    alt: "ARVEN walnut pen holder with engraved wordmark and brass inlay on the leather desk mat",
    credit: "ARVEN studio render",
    source: "",
  },
  productCableOrganizer: {
    src: productCableOrganizer,
    alt: "ARVEN leather cable organizer with brass stud and stamped wordmark on the desk mat",
    credit: "ARVEN studio render",
    source: "",
  },
  editionBrown: {
    src: editionBrown,
    alt: "Close-up of pebbled brown leather with a line of stitching",
    credit: "@kovalskihelga",
    source: unsplash("5_GUH12XnNc"),
  },
  editionBlack: {
    src: editionBlack,
    alt: "Close-up of matte black leather falling in soft folds",
    credit: "@purafrescura",
    source: unsplash("AKAD3wiIVrY"),
  },
  editionForest: {
    src: editionForest,
    alt: "A forest green notebook and brass pen on a wooden table",
    credit: "@prophsee",
    source: unsplash("KAnmK-kavKM"),
  },
  editionTaupe: {
    src: editionTaupe,
    alt: "A small lamp on a walnut sideboard against a warm neutral wall",
    credit: "@mk__s",
    source: unsplash("Ftrwmi5Li8c"),
  },
  editionIvory: {
    src: editionIvory,
    alt: "An ivory ceramic lamp beside stacked books",
    credit: "@kaboompics",
    source: unsplash("ulh3-dLSXjI"),
  },
  storyPattern: {
    src: storyPattern,
    alt: "Hands tracing a paper pattern onto a piece of leather",
    credit: "@cohenberg",
    source: unsplash("GPdWubhjq-Q"),
  },
  storyTools: {
    src: storyTools,
    alt: "Leatherworking tools and cut leather pieces on a dark workbench",
    credit: "@alexanderdaniel",
    source: unsplash("eM-gOy8AiQk"),
  },
  storyWalnut: {
    src: storyWalnut,
    alt: "Warm light across the grain of walnut boards",
    credit: "@backwego",
    source: unsplash("1BD1VplRR64"),
  },
  lifeScandiDesk: {
    src: lifeScandiDesk,
    alt: "A wooden desk and chair in a bright, minimal room",
    credit: "@denysstriyeshyn",
    source: unsplash("wJ7yGwz2-00"),
  },
  lifeLampLight: {
    src: lifeLampLight,
    alt: "A desk lamp on a table striped with afternoon light",
    credit: "@siamorg",
    source: unsplash("FXX7FDlaiNk"),
  },
  lifeWalnutTable: {
    src: lifeWalnutTable,
    alt: "A vase of dried flowers on a walnut table",
    credit: "@veronikafitart",
    source: unsplash("7cfSOLZiRpo"),
  },
  lifeLeatherTray: {
    src: lifeLeatherTray,
    alt: "A leather tray holding a watch and a coiled cable on an oak shelf",
    credit: "@ohmycamera",
    source: unsplash("saS5QL6mPqE"),
  },
  lifeMorningDesk: {
    src: lifeMorningDesk,
    alt: "Morning light falling across a desk with a lamp and a desk mat",
    credit: "@dagny_2020",
    source: unsplash("sTo3IYhYC_c"),
  },
  lifeInterior: {
    src: lifeInterior,
    alt: "A minimalist interior with a slatted walnut desk and a pendant light",
    credit: "@maverickframe",
    source: unsplash("VRoK8MxTlHY"),
  },
} satisfies Record<string, Photo>;
