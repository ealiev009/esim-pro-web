import { Compatibility } from "@/components/compatibility";
import { Destinations } from "@/components/destinations";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Partners } from "@/components/partners";

export function HomePage() {
  return (
    <>
      <Hero />
      <Destinations />
      <Compatibility />
      <HowItWorks />
      <Partners />
    </>
  );
}
