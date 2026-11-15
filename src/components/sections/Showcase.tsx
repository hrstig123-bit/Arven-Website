"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import type { CameraRigHandle } from "@/components/three/CameraRig";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/images";
import { EASE } from "@/lib/motion";
import { colorways, getColorway, getProduct, products } from "@/lib/products";
import { showcase, useShowcase } from "@/lib/showcase-store";

function StageMessage({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <p className="eyebrow animate-pulse text-graphite/50">{children}</p>
    </div>
  );
}

// three.js and the scene are fetched only when the studio is about to be seen.
const ShowcaseCanvas = dynamic(
  () => import("@/components/three/ShowcaseCanvas"),
  {
    ssr: false,
    loading: () => <StageMessage>Preparing the studio</StageMessage>,
  },
);

/** Shown instead of the 3D stage when WebGL is unavailable or fails. */
function StageFallback() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="relative aspect-[4/3] w-full max-w-lg overflow-hidden">
        <Image
          src={photos.productDeskMat.src}
          alt={photos.productDeskMat.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 90vw"
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <p className="max-w-sm text-sm text-graphite/70">
        The interactive 3D view could not start on this device. The collection
        is shown in photographs above.
      </p>
    </div>
  );
}

class StageBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <StageFallback /> : this.props.children;
  }
}

const ROTATE_STEP = 0.35;

function RotateButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`Rotate ${direction}`}
      onClick={onClick}
      className="flex h-11 w-12 items-center justify-center text-graphite ring-1 ring-inset ring-graphite/25 transition-colors duration-500 ease-luxe hover:bg-graphite hover:text-ivory"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className={cn("h-2.5 w-5", direction === "left" && "rotate-180")}
      >
        <path d="M0 5h22.5M18.5 1l4 4-4 4" />
      </svg>
    </button>
  );
}

export function Showcase() {
  const stage = useRef<HTMLDivElement>(null);
  const controls = useRef<CameraRigHandle>(null);
  const reducedMotion = useReducedMotion() ?? false;

  // Mount the canvas shortly before it scrolls in; render only while visible.
  const near = useInView(stage, { once: true, margin: "700px 0px" });
  const visible = useInView(stage, { margin: "80px 0px" });

  const { product: productId, colorway: colorwayId } = useShowcase();
  const product = getProduct(productId);
  const colorway = getColorway(colorwayId);

  const onStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-ROTATE_STEP, 0],
      ArrowRight: [ROTATE_STEP, 0],
      ArrowUp: [0, -0.15],
      ArrowDown: [0, 0.15],
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    controls.current?.nudge(...move);
  };

  /** Arrow keys move through the colourways, as in a native radio group. */
  const onSwatchKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (step === 0) return;
    event.preventDefault();

    const index = colorways.findIndex((c) => c.id === colorwayId);
    const next = colorways[(index + step + colorways.length) % colorways.length];
    showcase.setColorway(next.id);
    event.currentTarget
      .querySelector<HTMLElement>(`[data-colorway="${next.id}"]`)
      ?.focus();
  };

  return (
    <SectionShell id="studio" tone="studio" bridge="from-sand" className="overflow-hidden">
      <div className="container-page relative z-[1] grid gap-8 py-20 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-36">
        {/* Controls — stage leads on mobile; copy follows. */}
        <div className="order-2 lg:order-1 lg:col-span-4">
          <Reveal>
            <p className="eyebrow text-leather">The studio — Interactive</p>
          </Reveal>
          <h2 className="type-display-sm mt-5 lg:mt-6">
            <SplitText text="Turn it over." />{" "}
            <SplitText text="Take your time." delay={0.15} className="italic" />
          </h2>
          <Reveal delay={0.1}>
            <p className="type-body mt-5 max-w-md text-graphite/75 lg:mt-6">
              The three prototypes, modelled as a set. Drag to look around,
              choose an object to move closer, and try the leather in each
              colourway we are considering.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 lg:mt-10">
            <h3 className="eyebrow text-graphite/55">Object</h3>
            <ul className="mt-3 border-t border-graphite/15">
              {products.map((item) => {
                const selected = item.id === productId;
                return (
                  <li key={item.id} className="border-b border-graphite/15">
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => showcase.setProduct(item.id)}
                      className={cn(
                        "group flex w-full items-baseline gap-5 py-4 text-left transition-colors duration-500 ease-luxe",
                        selected
                          ? "text-graphite"
                          : "text-graphite/45 hover:text-graphite",
                      )}
                    >
                      <span className="eyebrow w-6">{item.index}</span>
                      <span className="font-serif text-[1.65rem] leading-none tracking-[-0.01em] lg:text-[1.85rem]">
                        {item.name}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "ml-auto h-px self-center bg-current transition-all duration-700 ease-luxe",
                          selected ? "w-10 opacity-100" : "w-0 opacity-0",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <div className="mt-6 min-h-[9.5rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <p className="eyebrow text-leather">{product.material}</p>
                <p className="type-body mt-3 max-w-md text-[0.9375rem] text-graphite/75">
                  {product.detail}
                </p>
                <ul className="type-caption mt-4 flex flex-wrap gap-x-5 gap-y-1 text-graphite/60">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="size-1 rotate-45 bg-leather/60"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <Reveal className="mt-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 id="colourway-label" className="eyebrow text-graphite/55">
                Leather
              </h3>
              <p className="font-serif text-lg italic text-graphite/80">
                {colorway.name}
              </p>
            </div>
            <div
              role="radiogroup"
              aria-labelledby="colourway-label"
              className="mt-4 flex flex-wrap gap-3"
              onKeyDown={onSwatchKeyDown}
            >
              {colorways.map((item) => {
                const selected = item.id === colorwayId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={item.name}
                    title={item.name}
                    data-colorway={item.id}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => showcase.setColorway(item.id)}
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full ring-1 ring-inset transition duration-500 ease-luxe",
                      selected
                        ? "ring-graphite"
                        : "ring-transparent hover:ring-graphite/35",
                    )}
                  >
                    <span
                      className="size-7 rounded-full shadow-[inset_0_0_0_1px_rgba(48,52,50,0.18)]"
                      style={{ backgroundColor: item.swatch }}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Stage */}
        <div className="order-1 lg:order-2 lg:col-span-8">
          <div
            ref={stage}
            role="group"
            tabIndex={0}
            aria-label={`Interactive 3D view of the ARVEN collection, showing ${product.name} in ${colorway.name}. Use the arrow keys to rotate.`}
            onKeyDown={onStageKeyDown}
            className="relative -mx-[clamp(1.25rem,4.5vw,4.5rem)] aspect-[5/4] sm:aspect-[4/3] lg:mx-0 lg:aspect-[6/5] xl:aspect-[4/3]"
          >
            {/* The fade sits on an inner layer so the focus ring is not masked. */}
            <div className="stage-fade absolute inset-0">
              <StageBoundary>
                {near && (
                  <ShowcaseCanvas
                    active={visible}
                    still={reducedMotion}
                    controls={controls}
                  />
                )}
              </StageBoundary>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-4 lg:mt-2 lg:gap-6 lg:px-6">
            <p className="eyebrow flex items-center gap-3 text-graphite/55">
              <span aria-hidden className="hidden h-px w-8 bg-current sm:block" />
              <span className="sm:hidden">Drag · Select</span>
              <span className="hidden sm:inline">
                Drag to rotate · Select an object
              </span>
            </p>
            <div className="flex gap-1.5">
              <RotateButton
                direction="left"
                onClick={() => controls.current?.nudge(-ROTATE_STEP * 1.5, 0)}
              />
              <RotateButton
                direction="right"
                onClick={() => controls.current?.nudge(ROTATE_STEP * 1.5, 0)}
              />
            </div>
          </div>

          <p className="type-caption mt-4 text-graphite/50 lg:mt-6 lg:px-6">
            Digital prototypes for visualisation. Final materials, proportions
            and colours may change.
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
