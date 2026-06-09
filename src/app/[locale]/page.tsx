import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Formula from "@/components/Formula";
import Concept from "@/components/Concept";
import Pain from "@/components/Pain";
import Offer from "@/components/Offer";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Approach from "@/components/Approach";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Stats />
      <Formula />
      <Concept />
      <Approach />
      <Pain />
      <Offer />
      <Process />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
