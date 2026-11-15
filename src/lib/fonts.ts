import { Cormorant_Garamond, Jost } from "next/font/google";

/** Editorial serif: the ARVEN wordmark and all display typography. */
export const serif = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Geometric sans: body copy, labels and interface text. */
export const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});
