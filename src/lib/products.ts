import { photos, type Photo } from "@/lib/images";

export type ColorwayId = "brown" | "black" | "forest" | "taupe" | "ivory";

export type Colorway = {
  id: ColorwayId;
  name: string;
  /** Swatch colour used in the interface. */
  swatch: string;
  /** Material colours used by the 3D prototypes. */
  leather: string;
  thread: string;
  stamp: string;
  /** 0 = blind deboss, 1 = metallic foil. */
  stampMetalness: number;
  edition: {
    title: string;
    note: string;
    photo: Photo;
  };
};

export const colorways: Colorway[] = [
  {
    id: "brown",
    name: "Leather Brown",
    swatch: "#604735",
    leather: "#6a4a35",
    thread: "#b39270",
    stamp: "#dcc7a4",
    stampMetalness: 0.7,
    edition: {
      title: "Edition Brown",
      note: "The signature. A deep saddle brown that warms with every season of use.",
      photo: photos.editionBrown,
    },
  },
  {
    id: "black",
    name: "Black",
    swatch: "#1f1f1e",
    leather: "#232221",
    thread: "#55514c",
    stamp: "#cfba93",
    stampMetalness: 0.75,
    edition: {
      title: "Edition Black",
      note: "Quiet and exact. A matte black that lets grain and stitching do the talking.",
      photo: photos.editionBlack,
    },
  },
  {
    id: "forest",
    name: "Forest Green",
    swatch: "#2f4034",
    leather: "#30463a",
    thread: "#8a9a86",
    stamp: "#dcc7a4",
    stampMetalness: 0.7,
    edition: {
      title: "Edition Forest",
      note: "A library green, borrowed from old desks and older books.",
      photo: photos.editionForest,
    },
  },
  {
    id: "taupe",
    name: "Taupe",
    swatch: "#8c7b6b",
    leather: "#8e7d6d",
    thread: "#cdbda9",
    stamp: "#f0e6d4",
    stampMetalness: 0.55,
    edition: {
      title: "Edition Taupe",
      note: "Soft, mineral and calm. The neutral that sits between wood and wall.",
      photo: photos.editionTaupe,
    },
  },
  {
    id: "ivory",
    name: "Warm Ivory",
    swatch: "#e3dccd",
    leather: "#dcd3c1",
    thread: "#b8a78e",
    stamp: "#7c5e45",
    stampMetalness: 0.1,
    edition: {
      title: "Edition Ivory",
      note: "Light, open and Nordic. Pale leather for pale rooms and long mornings.",
      photo: photos.editionIvory,
    },
  },
];

export type ProductId = "desk-mat" | "pen-holder" | "cable-organizer";

export type Product = {
  id: ProductId;
  index: string;
  name: string;
  material: string;
  summary: string;
  /** Longer copy shown beside the 3D prototype. */
  detail: string;
  features: string[];
  photo: Photo;
};

/**
 * Collection 01. These are visual prototypes: design studies, not products
 * that are confirmed or available for sale.
 */
export const products: Product[] = [
  {
    id: "desk-mat",
    index: "01",
    name: "The Desk Mat",
    material: "Full-grain leather",
    summary:
      "A single, generous piece of leather that defines where the work happens.",
    detail:
      "A wide leather surface with a stitched border and a foil-stamped wordmark in the corner. It softens the desk, quiets the keyboard and gives everything on it a place to belong.",
    features: ["Stitched perimeter", "Stamped wordmark", "Five colourways"],
    photo: photos.productDeskMat,
  },
  {
    id: "pen-holder",
    index: "02",
    name: "The Pen Holder",
    material: "Solid walnut",
    summary:
      "Turned walnut with a heavy base, so the tools you reach for stay upright.",
    detail:
      "A thick-walled walnut vessel with an engraved wordmark, a brass inlay and a leather foot that matches the rest of the set. Weighted to stay exactly where it is put.",
    features: ["Engraved wordmark", "Brass inlay", "Leather foot"],
    photo: photos.productPenHolder,
  },
  {
    id: "cable-organizer",
    index: "03",
    name: "The Cable Organizer",
    material: "Leather & brass",
    summary:
      "A leather strap and a brass stud. The simplest way to end a tangle.",
    detail:
      "A short leather strap that wraps a coiled cable and closes with a single brass stud. Small enough to travel, considered enough to leave out on the desk.",
    features: ["Brass stud closure", "Stamped wordmark", "Five colourways"],
    photo: photos.productCableOrganizer,
  },
];

export const defaultProduct: ProductId = "desk-mat";
export const defaultColorway: ColorwayId = "brown";

export const getColorway = (id: ColorwayId) =>
  colorways.find((c) => c.id === id) ?? colorways[0];

export const getProduct = (id: ProductId) =>
  products.find((p) => p.id === id) ?? products[0];
