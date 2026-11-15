"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which of `sectionIds` currently sits in a band just below the
 * fixed header — the section the reader is most likely looking at.
 */
export function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }

        // Document order: the furthest-down section still in the band wins.
        let next: string | null = null;
        for (const id of sectionIds) {
          if (visible.has(id)) next = id;
        }
        setActiveId(next);
      },
      {
        // Thin horizontal band under the ~80px header.
        rootMargin: "-88px 0px -62% 0px",
        threshold: 0,
      },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
