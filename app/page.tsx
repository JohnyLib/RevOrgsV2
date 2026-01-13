import Hero from "@/components/sections/Hero";
import Results from "@/components/sections/Results";
import WhoWeAre from "@/components/sections/WhoWeAre";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import OurTeam from "@/components/sections/OurTeam";
import PriceCalculator from "@/components/sections/PriceCalculator";
import Blog from "@/components/sections/Blog";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Results />
      <WhoWeAre />
      <Services />
      <Portfolio />
      <Testimonials />
      <OurTeam />
      <PriceCalculator />
      <Blog />
      <FAQ />
      <Contact />
    </>
  );
}
