import { Compatibility } from "@/components/compatibility";
import { Destinations } from "@/components/destinations";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { InstallHelp } from "@/components/install-help";
import { Partners } from "@/components/partners";

export function HomePage() {
  return (
    <>
      <Hero />
      <Destinations />
      <Compatibility />
      <HowItWorks />
      <InstallHelp />
      <Faq />
      <Partners />
    </>
  );
}
