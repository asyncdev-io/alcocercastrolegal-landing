import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Packages } from "@/components/sections/Packages";
import { Payments } from "@/components/sections/Payments";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { Services } from "@/components/sections/Services";
import { SpecialtyMarquee } from "@/components/sections/SpecialtyMarquee";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyUs } from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SpecialtyMarquee />
        <About />
        <Stats />
        <Services />
        <Pricing />
        <Packages />
        <QuoteCalculator />
        <WhyUs />
        <Process />
        <Testimonials />
        <Faq />
        <Blog />
        <Payments />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
