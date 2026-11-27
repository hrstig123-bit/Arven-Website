import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { photos } from "@/lib/images";

export function Spaces() {
  return (
    <SectionShell
      id="spaces"
      tone="graphite"
      bridge="from-light"
      className="surface-espresso-glow overflow-hidden"
    >
      <div className="container-page relative z-[1] py-24 lg:py-40">
        <header className="max-w-3xl">
          <Reveal>
            <p className="eyebrow text-champagne">Spaces — The life around it</p>
          </Reveal>
          <h2 className="type-display mt-6 text-ivory">
            <SplitText text="Rooms that make" />{" "}
            <SplitText
              text="room for thought."
              delay={0.15}
              className="italic text-cream"
            />
          </h2>
          <Reveal delay={0.15}>
            <p className="type-body mt-8 max-w-md text-ivory/70">
              Morning light, a cleared surface, one good lamp. The interiors
              that shape how we think about ARVEN, and where its objects are
              meant to live.
            </p>
          </Reveal>
        </header>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <figure className="lg:col-span-7">
            <ParallaxImage
              photo={photos.lifeScandiDesk}
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="aspect-[4/5] ring-1 ring-inset ring-ivory/12 lg:aspect-[5/4]"
            />
            <figcaption className="eyebrow mt-4 text-ivory/50">
              A cleared surface
            </figcaption>
          </figure>

          <figure className="lg:col-span-5 lg:mt-32">
            <ParallaxImage
              photo={photos.lifeLampLight}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[3/4] ring-1 ring-inset ring-ivory/12"
              strength={5}
            />
            <figcaption className="eyebrow mt-4 text-ivory/50">
              Late light
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Full-bleed chapter — lamp-lit close. */}
      <div className="relative isolate z-[1] flex min-h-[82svh] items-end overflow-hidden text-ivory lg:min-h-[94svh]">
        <ParallaxImage
          photo={photos.lifeInterior}
          sizes="100vw"
          className="!absolute inset-0 -z-10"
          strength={9}
          reveal={false}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_20%,rgba(201,187,167,0.18)_0%,transparent_55%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(31,26,23,0.9)_0%,rgba(41,35,31,0.45)_48%,rgba(41,35,31,0.2)_100%)]"
        />
        <div className="container-page pb-16 pt-40 lg:pb-28">
          <Reveal>
            <p className="eyebrow text-champagne">A better space to work.</p>
          </Reveal>
          <p className="type-display mt-6 max-w-4xl text-[clamp(2.35rem,5.4vw,5.35rem)]">
            <SplitText text="Calm is not the absence of things." />{" "}
            <SplitText
              text="It is the presence of order."
              delay={0.3}
              className="italic"
            />
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
