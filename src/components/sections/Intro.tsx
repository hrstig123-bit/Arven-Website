import { Reveal, RevealRule, SplitText } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";

const materials = [
  "Full-grain leather",
  "Solid walnut",
  "Brushed brass",
  "Hand-finished edges",
  "Made to age well",
];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {materials.map((material) => (
        <li key={material} className="flex items-center">
          <span className="px-8 font-serif text-[1.35rem] font-light italic leading-none tracking-[-0.01em] text-graphite/55 sm:px-12 sm:text-[1.85rem]">
            {material}
          </span>
          <span aria-hidden className="size-1.5 rotate-45 bg-leather/45" />
        </li>
      ))}
    </ul>
  );
}

export function Intro() {
  return (
    <SectionShell id="intro" tone="ivory" bridge="from-dark" className="overflow-hidden">
      <div className="container-page relative z-[1] pb-20 pt-24 lg:pb-28 lg:pt-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow text-leather">The idea</p>
          </Reveal>

          <div className="lg:col-span-9">
            <h2 className="type-display-sm lg:text-[clamp(2.35rem,4.8vw,4.65rem)]">
              <SplitText text="The desk is where the day takes shape. We make the few objects that belong on it: warm to the touch, quiet to the eye, and" />{" "}
              <SplitText
                text="built to stay."
                delay={0.9}
                className="italic text-leather"
              />
            </h2>

            <RevealRule className="mt-14 text-graphite/20 lg:mt-20" />

            <Reveal delay={0.15} className="mt-10 max-w-xl">
              <p className="eyebrow text-graphite/55">Material & process</p>
              <p className="type-pull mt-4 text-graphite/85">
                Leather chosen for how it ages. Walnut turned for weight.
                Brass that softens with the hand — nothing finished for show.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative z-[1] border-y border-graphite/10 bg-ivory-deep/35 py-6 sm:py-8">
        <div className="marquee__track opacity-80">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </SectionShell>
  );
}
