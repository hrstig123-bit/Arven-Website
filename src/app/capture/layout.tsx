import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Capture — ARVEN",
  robots: {
    index: false,
    follow: false,
  },
};

/** Minimal chrome for the internal still-capture tool. */
export default function CaptureLayout({ children }: { children: ReactNode }) {
  return children;
}
