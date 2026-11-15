import { Editions } from "@/components/sections/Editions";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Newsletter } from "@/components/sections/Newsletter";
import { Showcase } from "@/components/sections/Showcase";
import { Spaces } from "@/components/sections/Spaces";
import { Story } from "@/components/sections/Story";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <FeaturedProducts />
      <Showcase />
      <Editions />
      <Story />
      <Spaces />
      <Newsletter />
    </>
  );
}
