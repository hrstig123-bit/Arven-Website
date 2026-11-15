/** Shared motion language: slow in, soft landing. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.5,
  base: 0.9,
  slow: 1.3,
} as const;

/**
 * Time the intro curtain takes to clear the page (see `.intro-curtain` in
 * globals.css). Hero entrances wait for it.
 */
export const INTRO_DELAY = 1.35;
