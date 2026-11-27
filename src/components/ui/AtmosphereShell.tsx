import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/images";

type AtmosphereShellProps = {
  photo: Photo;
  /** How strongly the photograph reads through the wash. */
  intensity?: "soft" | "medium" | "deep";
  className?: string;
  children: ReactNode;
};

const intensityClass = {
  soft: "opacity-[0.28]",
  medium: "opacity-[0.38]",
  deep: "opacity-[0.48]",
} as const;

/**
 * Interior-page atmosphere: lifestyle photograph + lamp-lit espresso wash.
 * Keeps content first while matching the homepage hero mood.
 */
export function AtmosphereShell({
  photo,
  intensity = "medium",
  className,
  children,
}: AtmosphereShellProps) {
  return (
    <div
      className={cn(
        "relative isolate min-h-dvh overflow-hidden bg-espresso text-ivory",
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src={photo.src}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className={cn("object-cover", intensityClass[intensity])}
        />
        {/* Lamp pool — warm light from upper-left, like the hero. */}
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_18%_12%,rgba(201,187,167,0.22)_0%,rgba(102,81,63,0.12)_28%,transparent_62%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(41,35,31,0.55)_0%,rgba(41,35,31,0.78)_42%,rgba(31,26,23,0.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_85%_90%,rgba(64,49,40,0.45)_0%,transparent_55%)]" />
      </div>
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
