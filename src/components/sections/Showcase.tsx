"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  useEffect,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { Colors } from "@/components/sections/Colors";
import type { CameraRigHandle } from "@/components/three/CameraRig";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { getCatalogSlugForShowcaseId } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/images";
import { EASE } from "@/lib/motion";
import {
  colorways,
  getColorway,
  getProduct,
  products,
  type ProductId,
} from "@/lib/products";
import { showcase, useShowcase } from "@/lib/showcase-store";

const SHOWCASE_IDS = new Set<string>(products.map((product) => product.id));

function StageMessage({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <p className="eyebrow animate-pulse text-ivory/50">{children}</p>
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
      <p className="max-w-sm text-sm text-ivory/70">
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
      className="flex h-11 w-12 items-center justify-center text-ivory ring-1 ring-inset ring-ivory/25 transition-colors duration-500 ease-luxe hover:bg-ivory hover:text-graphite"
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

  // Honor ?product= from catalog "View in 3D" deep links after a full navigation.
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("product");
    if (value && SHOWCASE_IDS.has(value)) {
      showcase.setProduct(value as ProductId);
    }
  }, []);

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
    <SectionShell id="studio" tone="studio" bridge="from-light" className="overflow-hidden">
      <div className="container-page relative z-[1] grid gap-8 pb-10 pt-20 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-12 lg:pt-28">
        {/* Controls — stage leads on mobile; copy follows. */}
        <div className="order-2 lg:order-1 lg:col-span-4">
          <Reveal>
            <p className="eyebrow text-champagne">The studio — Interactive</p>
          </Reveal>
          <h2 className="type-display-sm mt-5 lg:mt-6">
            <SplitText text="Turn it over." />{" "}
            <SplitText text="Take your time." delay={0.15} className="italic" />
          </h2>
          <Reveal delay={0.1}>
            <p className="type-body mt-5 max-w-md text-ivory/70 lg:mt-6">
              The three prototypes, modelled as a set. Drag to look around,
              choose an object to move closer, and try the leather in each
              colourway we are considering.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 lg:mt-10">
            <h3 className="eyebrow text-ivory/55">Object</h3>
            <ul className="mt-3 border-t border-ivory/15">
              {products.map((item) => {
                const selected = item.id === productId;
                const catalogSlug = getCatalogSlugForShowcaseId(item.id);
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-2 border-b border-ivory/15"
                  >
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => showcase.setProduct(item.id)}
                      className={cn(
                        "group flex min-w-0 flex-1 items-baseline gap-5 py-4 text-left transition-colors duration-500 ease-luxe",
                        selected
                          ? "text-ivory"
                          : "text-ivory/45 hover:text-ivory",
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
                    {catalogSlug ? (
                      <WishlistButton
                        slug={catalogSlug}
                        size="sm"
                        className="mr-1 shrink-0"
                      />
                    ) : null}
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
                <p className="eyebrow text-champagne">{product.material}</p>
                <p className="type-body mt-3 max-w-md text-[0.9375rem] text-ivory/70">
                  {product.detail}
                </p>
                <ul className="type-caption mt-4 flex flex-wrap gap-x-5 gap-y-1 text-ivory/55">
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

        </div>

        {/* Stage + colors as one surface — swatches docked to the canvas. */}
        <div className="order-1 lg:order-2 lg:col-span-8">
          <div
            ref={stage}
            role="group"
            tabIndex={0}
            aria-label={`Interactive 3D view of the ARVEN collection, showing ${product.name} in ${colorway.name}. Use the arrow keys to rotate.`}
            onKeyDown={onStageKeyDown}
            data-cursor="Explore"
            className="relative -mx-[clamp(1.25rem,4.5vw,4.5rem)] aspect-[5/4] sm:aspect-[4/3] lg:mx-0 lg:aspect-[5/4] xl:aspect-[3/2]"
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

            {/* Colors docked to the model — no gap between animation and swatches. */}
            <div
              id="colors"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 scroll-mt-24 bg-gradient-to-t from-espresso/95 via-espresso/70 to-transparent px-3 pb-2.5 pt-10 sm:px-4 sm:pb-3"
            >
              <div className="pointer-events-auto">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-baseline gap-3">
                    <h3 id="colourway-label" className="eyebrow text-champagne">
                      Colors
                    </h3>
                    <p className="truncate font-serif text-base italic text-ivory/85 sm:text-lg">
                      {colorway.name}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <RotateButton
                      direction="left"
                      onClick={() =>
                        controls.current?.nudge(-ROTATE_STEP * 1.5, 0)
                      }
                    />
                    <RotateButton
                      direction="right"
                      onClick={() =>
                        controls.current?.nudge(ROTATE_STEP * 1.5, 0)
                      }
                    />
                  </div>
                </div>
                <div
                  role="radiogroup"
                  aria-labelledby="colourway-label"
                  className="mt-2 grid grid-cols-5 gap-1 sm:gap-1.5"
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
                        aria-label={`${item.name}${selected ? ", selected" : ""}. Draft colour study.`}
                        title={`${item.name} — draft study`}
                        data-colorway={item.id}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => showcase.setColorway(item.id)}
                        data-cursor="Select"
                        className={cn(
                          "flex flex-col items-center gap-1 rounded-sm px-0.5 py-1 ring-1 ring-inset transition duration-500 ease-luxe",
                          selected
                            ? "bg-ivory/10 text-ivory ring-ivory/45"
                            : "text-ivory/45 ring-transparent hover:bg-ivory/5 hover:text-ivory/80",
                        )}
                      >
                        <span
                          className={cn(
                            "size-7 rounded-full shadow-[inset_0_0_0_1px_rgba(224,213,197,0.22)] ring-1 ring-inset transition duration-500 ease-luxe sm:size-8",
                            selected ? "scale-110 ring-ivory" : "ring-ivory/25",
                          )}
                          style={{ backgroundColor: item.swatch }}
                        />
                        <span className="eyebrow text-center text-[0.5rem] leading-tight tracking-[0.12em] sm:text-[0.575rem]">
                          {item.name.replace("Leather ", "")}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="type-caption mt-1.5 text-ivory/40">
                  Draft studies · live on the model · not confirmed SKUs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Colors sit in the same studio surface — pick a tone, see it live above. */}
      <Colors />
    </SectionShell>
  );
}
