import {
  forwardRef,
  type ElementType,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";

const tones = {
  ivory: "bg-ivory text-graphite",
  "ivory-light": "bg-ivory-light text-graphite",
  "ivory-deep": "bg-ivory-deep text-graphite",
  sand: "bg-sand text-graphite",
  studio:
    "bg-[radial-gradient(125%_95%_at_72%_38%,var(--color-ivory-light)_0%,var(--color-ivory)_38%,var(--color-sand)_72%,var(--color-sand-warm)_100%)] text-graphite",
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
    "bg-[linear-gradient(to_bottom,rgba(21,17,13,0.22)_0%,rgba(21,17,13,0.08)_45%,transparent_100%)]",
  "from-graphite":
    "bg-[linear-gradient(to_bottom,rgba(48,52,50,0.28)_0%,rgba(48,52,50,0.1)_40%,transparent_100%)]",
  "from-leather":
    "bg-[linear-gradient(to_bottom,rgba(96,71,53,0.22)_0%,rgba(96,71,53,0.08)_45%,transparent_100%)]",
  "from-light":
    "bg-[linear-gradient(to_bottom,rgba(234,230,221,0.55)_0%,rgba(234,230,221,0.18)_50%,transparent_100%)]",
  "from-sand":
    "bg-[linear-gradient(to_bottom,rgba(212,203,184,0.45)_0%,rgba(212,203,184,0.12)_50%,transparent_100%)]",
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
