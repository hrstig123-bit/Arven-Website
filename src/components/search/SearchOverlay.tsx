"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import {
  availabilityLabel,
  imageKindLabel,
  searchCatalogProducts,
} from "@/lib/catalog";
import { experience, useExperience } from "@/lib/experience-store";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function SearchOverlay() {
  const { searchOpen } = useExperience();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => searchCatalogProducts(query), [query]);

  useEffect(() => {
    if (!searchOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => inputRef.current?.focus());

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setQuery("");
        setActiveIndex(0);
        experience.closeSearch();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.documentElement.style.overflow = previous;
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen]);

  const closeSearch = () => {
    setQuery("");
    setActiveIndex(0);
    experience.closeSearch();
  };

  const openResult = (slug: string) => {
    closeSearch();
    router.push(`/products/${slug}`);
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length === 0) return;
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length === 0) return;
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = results[activeIndex];
      if (selected) openResult(selected.slug);
    }
  };

  return (
    <AnimatePresence>
      {searchOpen ? (
        <div className="fixed inset-0 z-[80]" key="search">
          <motion.button
            type="button"
            aria-label="Close search"
            className="absolute inset-0 bg-espresso/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={closeSearch}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="absolute inset-x-0 top-0 border-b border-ivory/12 bg-[linear-gradient(180deg,var(--color-walnut)_0%,var(--color-espresso)_100%)] text-ivory shadow-[0_40px_80px_-40px_rgba(0,0,0,0.65)]"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="container-page py-6 sm:py-8">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-champagne">Search</p>
                <button
                  type="button"
                  className="eyebrow text-ivory/50 transition-colors duration-500 ease-luxe hover:text-ivory"
                  onClick={closeSearch}
                >
                  Close
                </button>
              </div>

              <label className="sr-only" htmlFor="arven-search-input">
                Search the collection
              </label>
              <div className="mt-5 flex items-center gap-4 border-b border-ivory/25 focus-within:border-ivory">
                <input
                  id="arven-search-input"
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={onInputKeyDown}
                  placeholder="Search Desk Mat, materials…"
                  autoComplete="off"
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={
                    results[activeIndex]
                      ? `${listId}-${results[activeIndex].slug}`
                      : undefined
                  }
                  className="min-w-0 flex-1 bg-transparent py-4 font-serif text-2xl text-ivory outline-none placeholder:text-ivory/35 sm:text-3xl"
                />
                {query ? (
                  <button
                    type="button"
                    className="eyebrow shrink-0 text-ivory/50 hover:text-ivory"
                    onClick={() => {
                      setQuery("");
                      setActiveIndex(0);
                    }}
                  >
                    Clear
                  </button>
                ) : null}
              </div>

              <div className="mt-6 min-h-[12rem]">
                {!query.trim() ? (
                  <p className="type-caption text-ivory/50">
                    Start typing to search Collection 01. Results use the
                    commercial catalog only.
                  </p>
                ) : results.length === 0 ? (
                  <div>
                    <p className="font-serif text-2xl text-ivory">
                      No matches.
                    </p>
                    <p className="type-caption mt-3 max-w-md text-ivory/50">
                      Nothing in the catalog matches “{query.trim()}”. Try a
                      product name or material term.
                    </p>
                  </div>
                ) : (
                  <ul id={listId} role="listbox" className="space-y-1">
                    {results.map((product, index) => {
                      const hero = product.images[0];
                      const active = index === activeIndex;
                      return (
                        <li key={product.slug} role="option" aria-selected={active}>
                          <button
                            type="button"
                            id={`${listId}-${product.slug}`}
                            className={cn(
                              "flex w-full items-center gap-4 px-3 py-3 text-left transition-colors duration-400 ease-luxe",
                              active
                                ? "bg-ivory/10"
                                : "hover:bg-ivory/5",
                            )}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => openResult(product.slug)}
                          >
                            <span className="relative aspect-[4/3] w-16 shrink-0 overflow-hidden bg-navy ring-1 ring-inset ring-ivory/15 sm:w-20">
                              {hero ? (
                                <Image
                                  src={hero.photo.src}
                                  alt=""
                                  fill
                                  sizes="80px"
                                  className="object-cover"
                                  placeholder="blur"
                                />
                              ) : (
                                <span className="flex size-full items-end p-2">
                                  <span className="eyebrow text-[0.5rem] text-champagne">
                                    Forthcoming
                                  </span>
                                </span>
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-serif text-xl text-ivory sm:text-2xl">
                                {product.name}
                              </span>
                              <span className="type-caption mt-1 block truncate text-ivory/50">
                                {availabilityLabel(product.availability)}
                                {hero
                                  ? ` · ${imageKindLabel(hero.kind)}`
                                  : " · Imagery forthcoming"}
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <p className="type-caption mt-6 text-ivory/35">
                ↑↓ to move · Enter to open · Esc to close
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
