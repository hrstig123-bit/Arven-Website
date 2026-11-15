"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal, RevealRule } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { photos } from "@/lib/images";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const manifesto =
  "ARVEN began with a simple observation: the desk is the most used and least considered surface in the home. We are a young studio, and our first collection is still in prototype. We are taking the time to get it right — the weight of the leather, the turn of the walnut, the line of a single stitch.";

const principles = [
  {
    index: "01",
    title: "Material first",
    body: "Full-grain leather, solid walnut and brass. Honest materials, chosen because they wear in rather than wear out.",
  },
  {
    index: "02",
    title: "Quiet form",
    body: "Soft radii, clean edges and no ornament. Scandinavian restraint, warmed by colour and touch.",
  },
  {
    index: "03",
    title: "Made to remain",
    body: "Objects intended to be kept: to be re-oiled, repaired and handed on, not replaced each season.",
  },
];

export function Story() {
  const text = useRef<HTMLParagraphElement>(null);

  // The manifesto "inks in" word by word as it is scrolled through. Without
  // JavaScript, or with reduced motion, it is simply fully legible.
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.5 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: text.current,
              start: "top 82%",
              end: "bottom 48%",
              scrub: 0.6,
            },
          },
        );
      });
    },
    { scope: text },
  );

  return (
    <SectionShell id="story" tone="ivory" bridge="from-graphite">
      <div className="container-page relative z-[1] py-24 lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow text-leather">The story</p>
          </Reveal>
          <div className="lg:col-span-9">
            <h2 className="sr-only">The ARVEN story</h2>
            <p
              ref={text}
              className="type-lede"
            >
              {manifesto.split(" ").map((word, index) => (
                <span key={index} data-word>
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <ParallaxImage
              photo={photos.storyTools}
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="aspect-[3/2]"
            />
            <figcaption className="eyebrow mt-4 text-graphite/55">
              Tools of the trade
            </figcaption>
          </figure>

          <figure className="lg:col-span-4 lg:col-start-9 lg:mt-36">
            <ParallaxImage
              photo={photos.storyPattern}
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="aspect-[4/5]"
            />
            <figcaption className="eyebrow mt-4 text-graphite/55">
              From paper pattern to leather
            </figcaption>
          </figure>
        </div>

        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12 lg:items-end lg:gap-8">
          <figure className="lg:col-span-5">
            <ParallaxImage
              photo={photos.storyWalnut}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[2/1]"
              strength={5}
            />
            <figcaption className="eyebrow mt-4 text-graphite/55">
              Walnut, in the raw
            </figcaption>
          </figure>

          <Reveal className="lg:col-span-6 lg:col-start-7">
            <p className="type-pull max-w-xl">
              We would rather make three objects well than thirty quickly.
              <em className="text-leather"> That is the whole idea.</em>
            </p>
          </Reveal>
        </div>

        <RevealRule className="mt-20 text-graphite/20 lg:mt-28" />

        <ol className="grid gap-12 pt-12 md:grid-cols-3 md:gap-8 lg:pt-16">
          {principles.map((principle, index) => (
            <li key={principle.index}>
              <Reveal delay={index * 0.1}>
                <p className="font-serif text-5xl font-light text-leather/80">
                  {principle.index}
                </p>
                <h3 className="mt-5 font-serif text-[1.85rem] tracking-[-0.01em] lg:text-[2.1rem]">
                  {principle.title}
                </h3>
                <p className="type-body mt-4 max-w-sm text-[0.9375rem] text-graphite/70">
                  {principle.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}
