"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { ArrowIcon } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { EASE, INTRO_DELAY } from "@/lib/motion";

const primaryLinks = [
  { href: "#objects", label: "Objects" },
  { href: "#studio", label: "Studio" },
  { href: "#editions", label: "Editions" },
] as const;

const secondaryLinks = [
  { href: "#story", label: "Story" },
  { href: "#spaces", label: "Spaces" },
] as const;

const allLinks = [...primaryLinks, ...secondaryLinks];

/** Section ids watched for the active-link highlight (stable reference). */
const SECTION_IDS = allLinks.map((link) => link.href.slice(1));

/** Height of the bar; the hero photograph ends this far above the fold. */
const BAR_HEIGHT = 80;

/** Scroll distance after which scrolling down tucks the bar away. */
const HIDE_AFTER = 160;

/** Elements made inert while the full-screen menu is open. */
const BACKGROUND_IDS = ["main", "footer"];

export function Navigation() {
  /** Past the hero: switch from transparent-on-photo to a solid ivory bar. */
  const [solid, setSolid] = useState(false);
  /** Tucked away while scrolling down, returned on the way back up. */
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const activeSection = useActiveSection(SECTION_IDS);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    const heroEnd = window.innerHeight - BAR_HEIGHT;
    setSolid(y > heroEnd);
    if (Math.abs(y - previous) > 4) {
      setHidden(y > previous && y > HIDE_AFTER);
    }
  });

  // Reflect the scroll position the page was restored to on load.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setSolid(window.scrollY > window.innerHeight - BAR_HEIGHT);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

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

  const onLight = solid && !menuOpen;

  const navLinkClass = (href: string) => {
    const id = href.slice(1);
    const active = activeSection === id;
    return cn(
      "eyebrow link-underline transition-opacity duration-500 ease-luxe",
      active ? "opacity-100" : "opacity-70 hover:opacity-100",
    );
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-700 ease-luxe",
          onLight ? "text-graphite" : "text-ivory",
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{
          opacity: { duration: 1.2, ease: EASE, delay: INTRO_DELAY },
          y: { duration: 0.7, ease: EASE },
        }}
      >
        {/* Bar background, faded in once the hero has scrolled past. */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 -z-10 border-b border-graphite/10 bg-ivory/85 backdrop-blur-md transition-opacity duration-700 ease-luxe",
            onLight ? "opacity-100" : "opacity-0",
          )}
        />

        <div className="container-page relative z-10 grid h-20 grid-cols-[1fr_auto_1fr] items-center">
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={navLinkClass(link.href)}
                    aria-current={
                      activeSection === link.href.slice(1)
                        ? "location"
                        : undefined
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/#top"
            aria-label="ARVEN — home"
            className="col-start-2 justify-self-center"
            onClick={() => setMenuOpen(false)}
          >
            <Wordmark className="text-[1.25rem] sm:text-[1.5rem] lg:text-2xl" />
          </Link>

          <div className="col-start-3 flex items-center justify-end gap-10">
            <nav aria-label="Secondary" className="hidden lg:block">
              <ul className="flex items-center gap-10">
                {secondaryLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={navLinkClass(link.href)}
                      aria-current={
                        activeSection === link.href.slice(1)
                          ? "location"
                          : undefined
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href="#newsletter"
              className={cn(
                "eyebrow hidden px-5 py-3 ring-1 ring-inset transition-colors duration-500 ease-luxe lg:inline-block",
                onLight
                  ? "ring-graphite/30 hover:bg-graphite hover:text-ivory"
                  : "ring-ivory/40 hover:bg-ivory hover:text-graphite",
              )}
            >
              Join the list
            </a>

            <button
              type="button"
              className="-mr-2 flex size-11 items-center justify-center lg:hidden"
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
            className="fixed inset-0 z-40 flex h-dvh flex-col bg-graphite text-ivory lg:hidden"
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
                {allLinks.map((link, index) => {
                  const active = activeSection === link.href.slice(1);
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
              <a
                href="#newsletter"
                className="eyebrow flex items-center gap-3"
                onClick={() => setMenuOpen(false)}
              >
                Join the list
                <ArrowIcon />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
