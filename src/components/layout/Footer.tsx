import { Reveal, RevealRule } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { Wordmark } from "@/components/ui/Wordmark";
import { products } from "@/lib/products";

const explore = [
  { href: "#objects", label: "Objects" },
  { href: "#studio", label: "Studio" },
  { href: "#editions", label: "Editions" },
  { href: "#story", label: "Story" },
  { href: "#spaces", label: "Spaces" },
];

export function Footer() {
  return (
    <SectionShell
      as="footer"
      id="footer"
      tone="navy"
      bridge="from-leather"
    >
      <div className="container-page relative z-[1] pb-10 pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="type-pull max-w-sm sm:text-[2.15rem]">
              A better space <em className="font-light">to work.</em>
            </p>
            <p className="type-body mt-6 max-w-sm text-[0.9375rem] text-ivory/65">
              ARVEN designs workspace objects in leather, walnut and brass —
              made to bring calm and order to the place you think.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2 lg:col-start-7">
            <h2 className="eyebrow text-soft-grey">Explore</h2>
            <ul className="type-body mt-6 space-y-3 text-[0.9375rem]">
              {explore.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.18} className="lg:col-span-2">
            <h2 className="eyebrow text-soft-grey">Collection 01</h2>
            <ul className="type-body mt-6 space-y-3 text-[0.9375rem]">
              {products.map((product) => (
                <li key={product.id}>
                  <a href="#objects" className="link-underline">
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.26} className="lg:col-span-2">
            <h2 className="eyebrow text-soft-grey">Stay close</h2>
            <ul className="type-body mt-6 space-y-3 text-[0.9375rem]">
              <li>
                <a href="#newsletter" className="link-underline">
                  Join the list
                </a>
              </li>
              <li>
                <a href="#top" className="link-underline">
                  Back to top
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Oversized wordmark: the closing gesture of the page. */}
        <div
          aria-hidden
          className="mt-20 select-none overflow-hidden text-center lg:mt-28"
        >
          <Reveal y={60}>
            <Wordmark className="text-[clamp(3rem,16vw,19rem)] font-normal tracking-[0.14em] text-ivory/95 [margin-right:-0.14em] sm:tracking-[0.18em] sm:[margin-right:-0.18em] lg:tracking-[0.2em] lg:[margin-right:-0.2em]" />
          </Reveal>
        </div>

        <RevealRule className="mt-10 text-ivory/20 lg:mt-14" />

        <div className="type-caption mt-7 flex flex-col gap-3 text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 ARVEN. All rights reserved.</p>
          <p className="max-w-xl md:text-right">
            Collection 01 is in prototype. The objects shown are design studies
            and are not yet available to purchase.
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
