"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CartNavButton } from "@/components/cart/CartNavButton";
import { SearchNavButton } from "@/components/search/SearchNavButton";
import { ArrowIcon } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { WishlistNavButton } from "@/components/wishlist/WishlistNavButton";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { experience } from "@/lib/experience-store";
import { EASE, INTRO_DELAY } from "@/lib/motion";

const primaryLinks = [
  { href: "/#studio", id: "studio", label: "Studio" },
  { href: "/#colors", id: "colors", label: "Colors" },
] as const;

const secondaryLinks = [
  { href: "/products", id: null, label: "Products" },
  { href: "/#story", id: "story", label: "Story" },
  { href: "/#spaces", id: "spaces", label: "Spaces" },
] as const;

/** Section ids watched for the active-link highlight (stable reference). */
const SECTION_IDS = ["studio", "colors", "story", "spaces"] as const;

/** Height of the bar; the hero photograph ends this far above the fold. */
const BAR_HEIGHT = 80;

/** Scroll distance after which scrolling down tucks the bar away. */
const HIDE_AFTER = 160;

/** Elements made inert while the full-screen menu is open. */
const BACKGROUND_IDS = ["main", "footer"];

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const onProducts = pathname === "/products" || pathname.startsWith("/products/");

  /** Past the hero: switch from transparent-on-photo to a solid ivory bar. */
  const [solid, setSolid] = useState(!isHome);
  /** Tucked away while scrolling down, returned on the way back up. */
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const activeSection = useActiveSection(isHome ? [...SECTION_IDS] : []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (!isHome) {
      setSolid(true);
    } else {
      const heroEnd = window.innerHeight - BAR_HEIGHT;
      setSolid(y > heroEnd);
    }
    if (Math.abs(y - previous) > 4) {
      setHidden(y > previous && y > HIDE_AFTER);
    }
  });

  // Reflect the scroll position the page was restored to on load.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!isHome) {
        setSolid(true);
        return;
      }
      setSolid(window.scrollY > window.innerHeight - BAR_HEIGHT);
    });
    return () => cancelAnimationFrame(frame);
  }, [isHome]);

  // While the menu is open: lock scrolling, take the page behind it out of
  // the tab order, and close on Escape or when the layout turns desktop.
  useEffect(() => {
    if (!menuOpen) return;

    const root = document.documentElement;
    const background = BACKGROUND_IDS.map((id) =>
      document.getElementById(id),
    ).filter((element) => element !== null);
    const desktop = window.matchMedia("(min-width: 1024px)");

    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    root.style.overflow = "hidden";
    background.forEach((element) => element.setAttribute("inert", ""));
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);

    return () => {
      root.style.overflow = "";
      background.forEach((element) => element.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const showBar = (solid || !isHome) && !menuOpen;

  const isActive = (link: { href: string; id: string | null }) => {
    if (link.href === "/products") return onProducts;
    if (!isHome || !link.id) return false;
    return activeSection === link.id;
  };

  const navLinkClass = (active: boolean) =>
    cn(
      "eyebrow link-underline transition-opacity duration-500 ease-luxe",
      active ? "opacity-100" : "opacity-65 hover:opacity-100",
    );

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 text-ivory transition-colors duration-700 ease-luxe"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{
          opacity: { duration: 1.2, ease: EASE, delay: INTRO_DELAY },
          y: { duration: 0.7, ease: EASE },
        }}
      >
        {/* Espresso bar — refined dark chrome once past the hero / off-home. */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 -z-10 border-b border-ivory/10 bg-graphite/90 backdrop-blur-md transition-opacity duration-700 ease-luxe",
            showBar ? "opacity-100" : "opacity-0",
          )}
        />

        <div className="container-page relative z-10 grid h-20 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-3 sm:gap-x-4 lg:gap-x-6 xl:gap-x-8">
          <nav aria-label="Primary" className="hidden min-w-0 lg:block">
            <ul className="flex items-center gap-5 xl:gap-8">
              {primaryLinks.map((link) => {
                const active = isActive(link);
                return (
                  <li key={link.href} className="shrink-0">
                    <a
                      href={link.href}
                      className={navLinkClass(active)}
                      aria-current={active ? "location" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/#top"
            aria-label="ARVEN — home"
            className="col-start-2 justify-self-center px-1"
            onClick={() => setMenuOpen(false)}
          >
            <Wordmark className="text-[1.25rem] sm:text-[1.5rem] lg:text-[1.65rem] xl:text-2xl" />
          </Link>

          <div className="col-start-3 flex min-w-0 items-center justify-end gap-4 xl:gap-6">
            <nav aria-label="Secondary" className="hidden min-w-0 lg:block">
              <ul className="flex items-center gap-5 xl:gap-8">
                {secondaryLinks.map((link) => {
                  const active = isActive(link);
                  return (
                    <li key={link.href} className="shrink-0">
                      <a
                        href={link.href}
                        className={navLinkClass(active)}
                        aria-current={active ? "location" : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <Link
              href="/#newsletter"
              className="eyebrow hidden shrink-0 px-4 py-2.5 ring-1 ring-inset ring-ivory/30 transition-all duration-500 ease-luxe hover:bg-ivory hover:text-graphite hover:ring-ivory xl:inline-block"
            >
              Join the list
            </Link>

            <SearchNavButton className="shrink-0" />
            <WishlistNavButton className="shrink-0" />
            <CartNavButton className="-mr-1 shrink-0 lg:mr-0" />

            <button
              type="button"
              className="-mr-2 flex size-11 shrink-0 items-center justify-center lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden className="relative block h-2.5 w-7">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-luxe",
                    menuOpen && "translate-y-[5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ease-luxe",
                    menuOpen && "-translate-y-[4px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Rendered beside the header, not inside it: the header is transformed,
          which would otherwise become the containing block for this overlay. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex h-dvh flex-col bg-navy text-ivory lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <nav
              aria-label="Menu"
              className="container-page flex flex-1 flex-col justify-center pt-20"
            >
              <ul className="space-y-1">
                {[...primaryLinks, ...secondaryLinks].map((link, index) => {
                  const active = isActive(link);
                  return (
                    <li key={link.href} className="overflow-hidden">
                      <motion.a
                        href={link.href}
                        aria-current={active ? "location" : undefined}
                        className={cn(
                          "type-display-sm flex items-baseline gap-5 py-2 text-[clamp(2.5rem,11vw,4rem)] transition-opacity duration-500 ease-luxe",
                          active ? "opacity-100" : "opacity-55",
                        )}
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "110%", transition: { duration: 0.3 } }}
                        transition={{
                          duration: 0.9,
                          ease: EASE,
                          delay: 0.25 + index * 0.06,
                        }}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span
                          className={cn(
                            "eyebrow w-6",
                            active ? "text-ivory/80" : "text-ivory/40",
                          )}
                        >
                          0{index + 1}
                        </span>
                        {link.label}
                      </motion.a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              className="container-page flex items-end justify-between gap-6 border-t border-ivory/15 py-7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="font-serif text-lg italic text-ivory/70">
                A better space to work.
              </p>
              <div className="flex flex-col items-end gap-4">
                <button
                  type="button"
                  className="eyebrow flex items-center gap-3"
                  onClick={() => {
                    setMenuOpen(false);
                    experience.openSearch();
                  }}
                >
                  Search
                  <ArrowIcon />
                </button>
                <Link
                  href="/wishlist"
                  className="eyebrow flex items-center gap-3"
                  onClick={() => setMenuOpen(false)}
                >
                  Wishlist
                  <ArrowIcon />
                </Link>
                <Link
                  href="/cart"
                  className="eyebrow flex items-center gap-3"
                  onClick={() => setMenuOpen(false)}
                >
                  Cart
                  <ArrowIcon />
                </Link>
                <Link
                  href="/#newsletter"
                  className="eyebrow flex items-center gap-3"
                  onClick={() => setMenuOpen(false)}
                >
                  Join the list
                  <ArrowIcon />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
