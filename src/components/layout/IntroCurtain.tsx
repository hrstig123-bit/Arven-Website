import { Wordmark } from "@/components/ui/Wordmark";

/**
 * Page-load transition: a graphite curtain carrying the wordmark that lifts to
 * reveal the hero. Animated entirely in CSS (see `.intro-curtain` in
 * globals.css) so it clears itself without waiting for JavaScript, and it is
 * skipped altogether when reduced motion is requested.
 */
export function IntroCurtain() {
  return (
    <div aria-hidden className="intro-curtain">
      <div className="intro-curtain__mark">
        <Wordmark className="text-[1.75rem] sm:text-3xl lg:text-4xl" />
        <span className="intro-curtain__rule" />
      </div>
    </div>
  );
}
