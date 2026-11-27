import {
  forwardRef,
  type ElementType,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";

const tones = {
  /* Cream islands — breathing room against the espresso base */
  ivory: "bg-ivory text-graphite",
  "ivory-light": "bg-ivory-light text-graphite",
  "ivory-deep": "bg-ivory-deep text-graphite",
  sand: "bg-sand text-graphite",
  /* Dark cozy major stages */
  studio:
    "bg-[radial-gradient(120%_95%_at_70%_35%,var(--color-walnut)_0%,var(--color-espresso)_48%,#1f1a17_100%)] text-ivory",
  graphite: "bg-graphite text-ivory",
  leather: "bg-leather text-ivory",
  navy: "bg-navy text-ivory",
} as const;

export type SectionTone = keyof typeof tones;

/**
 * Soft atmospheric wash that eases the eye from the previous section's
 * surface into this one. Purely decorative — no layout impact.
 */
const bridges = {
  "from-dark":
    "bg-[linear-gradient(to_bottom,rgba(41,35,31,0.55)_0%,rgba(41,35,31,0.18)_45%,transparent_100%)]",
  "from-graphite":
    "bg-[linear-gradient(to_bottom,rgba(41,35,31,0.5)_0%,rgba(41,35,31,0.16)_40%,transparent_100%)]",
  "from-leather":
    "bg-[linear-gradient(to_bottom,rgba(102,81,63,0.4)_0%,rgba(102,81,63,0.12)_45%,transparent_100%)]",
  "from-light":
    "bg-[linear-gradient(to_bottom,rgba(224,213,197,0.45)_0%,rgba(224,213,197,0.12)_50%,transparent_100%)]",
  "from-sand":
    "bg-[linear-gradient(to_bottom,rgba(201,187,167,0.4)_0%,rgba(201,187,167,0.1)_50%,transparent_100%)]",
} as const;

export type SectionBridge = keyof typeof bridges;

type SectionShellProps = {
  as?: ElementType;
  id?: string;
  tone: SectionTone;
  /** Soft fade at the top edge, matching the section above. */
  bridge?: SectionBridge;
  className?: string;
  children: ReactNode;
};

/**
 * Shared section frame: tone surface, optional top bridge, and relative
 * positioning for decorative edges. Keeps section ids and landmark roles intact.
 */
export const SectionShell = forwardRef<HTMLElement, SectionShellProps>(
  function SectionShell(
    { as: Comp = "section", id, tone, bridge, className, children },
    ref,
  ) {
    return (
      <Comp
        id={id}
        ref={ref}
        className={cn("relative scroll-mt-20", tones[tone], className)}
      >
        {bridge && (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 z-[1] h-16 sm:h-20 lg:h-24",
              bridges[bridge],
            )}
          />
        )}
        {children}
      </Comp>
    );
  },
);
