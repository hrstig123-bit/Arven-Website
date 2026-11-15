import { cn } from "@/lib/cn";

/**
 * The ARVEN wordmark: set in the display serif, uppercase and widely tracked.
 * Tracking tightens on small screens so the mark stays optically balanced and
 * does not spill the viewport; the negative right margin cancels the tracking
 * after the final letter so the mark stays centred and aligned.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-block font-serif font-medium uppercase leading-none tracking-[0.28em] [margin-right:-0.28em] sm:tracking-[0.36em] sm:[margin-right:-0.36em] lg:tracking-[0.42em] lg:[margin-right:-0.42em]",
        className,
      )}
    >
      Arven
    </span>
  );
}
