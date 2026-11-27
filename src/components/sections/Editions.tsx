"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { ArrowIcon } from "@/components/ui/Button";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { colorways } from "@/lib/products";
import { showcase } from "@/lib/showcase-store";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The five colourways as a horizontal gallery.
 *
 * On large screens (and when motion is welcome) the section pins and vertical
 * scrolling drives the gallery sideways, with GSAP ScrollTrigger. Everywhere
 * else it is an ordinary swipeable, snap-scrolling row, which is also what
 * renders before JavaScript runs.
 */
export function Editions() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const root = section.current;
          const frame = viewport.current;
          const row = track.current;
          if (!root || !frame || !row || !pin.current) return;

          // Switches the row from native scrolling to transform-driven.
          root.dataset.pinned = "true";
          frame.scrollLeft = 0;

          const distance = () => Math.max(0, row.scrollWidth - frame.clientWidth);

          const slide = gsap.to(row, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin.current,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          gsap.fromTo(
            progress.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: pin.current,
                start: "top top",
                end: () => `+=${distance()}`,
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            },
          );

          // Each photograph drifts inside its frame as its panel crosses.
          gsap.utils
            .toArray<HTMLElement>("[data-edition-image]", row)
            .forEach((image) => {
              gsap.fromTo(
                image,
                { xPercent: -7 },
                {
                  xPercent: 7,
                  ease: "none",
                  scrollTrigger: {
                    trigger: image.parentElement,
                    containerAnimation: slide,
                    start: "left right",
                    end: "right left",
                    scrub: true,
                  },
                },
              );
            });

          // Keyboard users: bring the panel holding the focused link into
          // view by scrolling the page to the matching point of the pin.
          const onFocusIn = (event: FocusEvent) => {
            frame.scrollLeft = 0;
            const target = event.target as HTMLElement;
            const trigger = slide.scrollTrigger;
            const panel = target.closest("li");
            if (!trigger || !panel || !target.matches(":focus-visible")) return;

            const total = distance();
            const ratio = total > 0 ? Math.min(panel.offsetLeft, total) / total : 0;
            window.scrollTo({
              top: trigger.start + ratio * (trigger.end - trigger.start),
              behavior: "instant",
            });
          };
          row.addEventListener("focusin", onFocusIn);

          return () => {
            row.removeEventListener("focusin", onFocusIn);
            delete root.dataset.pinned;
          };
        },
      );
    },
    { scope: section },
  );

  return (
    <SectionShell
      id="editions"
      tone="graphite"
      bridge="from-light"
      className="group/editions overflow-hidden"
      ref={section}
    >
      <div
        ref={pin}
        className="relative z-[1] flex flex-col gap-12 pb-24 pl-[clamp(1.25rem,4.5vw,4.5rem)] pt-24 lg:h-svh lg:min-h-[40rem] lg:flex-row lg:gap-16 lg:pb-14 lg:pt-28"
      >
        <header className="flex flex-col pr-[clamp(1.25rem,4.5vw,4.5rem)] lg:w-[27%] lg:shrink-0 lg:pr-0">
          <Reveal>
            <p className="eyebrow text-champagne">Editions — Colour studies</p>
          </Reveal>
          <h2 className="type-display-md mt-6">
            <SplitText text="Five tones." />{" "}
            <SplitText text="One standard." delay={0.15} className="italic" />
          </h2>
          <Reveal delay={0.1}>
            <p className="type-body mt-6 max-w-md text-ivory/70">
              Alongside the signature brown we are exploring four further
              leathers: black, forest green, taupe and warm ivory. Each is
              shown here as a mood, not yet a finished product.
            </p>
          </Reveal>

          <div className="mt-auto hidden pt-10 lg:block">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-ivory/55">01</p>
              <p className="eyebrow text-ivory/55">05</p>
            </div>
            <div className="mt-3 h-px bg-ivory/20">
              <span
                ref={progress}
                className="block h-px origin-left scale-x-0 bg-champagne"
              />
            </div>
            <p className="eyebrow mt-4 text-ivory/55 group-data-[pinned=true]/editions:hidden">
              Scroll sideways to explore
            </p>
            <p className="eyebrow mt-4 hidden text-ivory/55 group-data-[pinned=true]/editions:block">
              Keep scrolling
            </p>
          </div>
        </header>

        <div
          ref={viewport}
          className="scrollbar-none min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto group-data-[pinned=true]/editions:snap-none group-data-[pinned=true]/editions:overflow-hidden"
        >
          <ul
            ref={track}
            className="flex w-max gap-5 pr-[clamp(1.25rem,4.5vw,4.5rem)] lg:h-full lg:gap-8"
          >
            {colorways.map((colorway, index) => (
              <li
                key={colorway.id}
                className="flex w-[76vw] shrink-0 snap-start flex-col sm:w-[46vw] lg:w-[25vw] lg:min-w-[20rem]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-ivory/5 lg:aspect-auto lg:min-h-0 lg:flex-1">
                  <div
                    data-edition-image
                    className="absolute -inset-x-[8%] inset-y-0"
                  >
                    <Image
                      src={colorway.edition.photo.src}
                      alt={colorway.edition.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 54vw, 88vw"
                      placeholder="blur"
                      className="object-cover"
                    />
                  </div>
                  <span className="eyebrow absolute left-4 top-4 text-ivory mix-blend-difference">
                    0{index + 1} / 05
                  </span>
                </div>

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="flex items-center gap-3 font-serif text-[1.85rem] leading-none tracking-[-0.01em] sm:text-[2rem]">
                      <span
                        aria-hidden
                        className="size-3.5 rounded-full ring-1 ring-ivory/40"
                        style={{ backgroundColor: colorway.swatch }}
                      />
                      {colorway.edition.title}
                    </h3>
                    <p className="type-body mt-3 max-w-xs text-[0.9375rem] text-ivory/65">
                      {colorway.edition.note}
                    </p>
                  </div>
                </div>

                <Link
                  href="/#studio"
                  onClick={() => showcase.setColorway(colorway.id)}
                  className="eyebrow group/link mt-5 flex items-center gap-3 self-start py-2 text-champagne"
                >
                  <span className="link-underline group-hover/link:[background-size:100%_1px]">
                    View {colorway.name} in 3D
                  </span>
                  <ArrowIcon className="transition-transform duration-700 ease-luxe group-hover/link:translate-x-1.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}
