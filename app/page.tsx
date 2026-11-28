import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import About from "@/components/sections/About";
import BrandBanner from "@/components/sections/BrandBanner";
import Companies from "@/components/sections/Companies";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Industries from "@/components/sections/Industries";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import ServicesMarquee from "@/components/sections/ServicesMarquee";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ServicesMarquee />
        <About />
        <Companies />
        <Services />
        <BrandBanner />
        <WhyChooseUs />
        <Industries />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
