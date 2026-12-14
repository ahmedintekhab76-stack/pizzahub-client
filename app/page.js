import { Hero } from "@/components/home/hero";
import { Featured } from "@/components/home/featured";
import { Categories, WhyChoose, HowItWorks } from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Featured />
      <Categories />
      <WhyChoose />
      <HowItWorks />
    </>
  );
}
