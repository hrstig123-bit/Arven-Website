import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/images";

type Overlay = "dark" | "walnut" | "soft-dark" | "cream-veil";

const overlays: Record<Overlay, string> = {
  dark: "bg-[linear-gradient(to_bottom,rgba(41,35,31,0.72)_0%,rgba(41,35,31,0.55)_42%,rgba(41,35,31,0.78)_100%)]",
  walnut:
    "bg-[linear-gradient(135deg,rgba(41,35,31,0.78)_0%,rgba(64,49,40,0.55)_48%,rgba(41,35,31,0.82)_100%)]",
  "soft-dark":
    "bg-[linear-gradient(to_bottom,rgba(41,35,31,0.45)_0%,rgba(41,35,31,0.62)_55%,rgba(41,35,31,0.85)_100%)]",
  "cream-veil":
    "bg-[linear-gradient(to_bottom,rgba(224,213,197,0.82)_0%,rgba(224,213,197,0.7)_50%,rgba(224,213,197,0.88)_100%)]",
};

type MediaBackdropProps = {
  photo: Photo;
  overlay?: Overlay;
  /** Responsive sizes for the background image. */
  sizes?: string;
  priority?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * Full-bleed atmospheric photograph with a controlled readability overlay.
 * Uses only verified local assets from `photos`.
 */
export function MediaBackdrop({
  photo,
  overlay = "dark",
  sizes = "100vw",
  priority = false,
  className,
  children,
}: MediaBackdropProps) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      <Image
        src={photo.src}
        alt=""
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        placeholder="blur"
        aria-hidden
      />
      <div aria-hidden className={cn("absolute inset-0", overlays[overlay])} />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
