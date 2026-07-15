import Navbar from "@/components/Navbar";
import ScrollFx from "@/components/ScrollFx";
import SmoothScroll from "@/components/SmoothScroll";
import BackedBy from "@/components/sections/BackedBy";
import Difference from "@/components/sections/Difference";
import Faq from "@/components/sections/Faq";
import FooterCta from "@/components/sections/FooterCta";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import People from "@/components/sections/People";
import Thesis from "@/components/sections/Thesis";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ScrollFx />
      <Navbar />
      <main>
        <Hero />
        <Thesis />
        <HowItWorks />
        <Difference />
        <People />
        <BackedBy />
        <Faq />
      </main>
      <FooterCta />
    </>
  );
}
