import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Impact from "@/components/sections/Impact";
import Why from "@/components/sections/Why";
import Products from "@/components/sections/Products";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Impact />
      <Why />
      <Products />
      <FaqSection />
      <ContactSection />
    </>
  );
}
