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
      <Showcase />
      <Story />
      <Spaces />
      <Newsletter />
    </>
  );
}
