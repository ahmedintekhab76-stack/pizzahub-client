import { Hero } from "@/components/home/hero";
import { Featured } from "@/components/home/featured";
import { Categories, FinalCta, HowItWorks, Marquee, WhyChoose } from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Featured />
      <Categories />
      <WhyChoose />
      <HowItWorks />
      <FinalCta />
    </>
  );
}
