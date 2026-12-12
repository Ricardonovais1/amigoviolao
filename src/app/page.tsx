import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AudienceStrip from "@/components/AudienceStrip";
import WhyLearn from "@/components/WhyLearn";
import Testimonials from "@/components/Testimonials";
import HowItWorks from "@/components/HowItWorks";
import VideoTestimonials from "@/components/VideoTestimonials";
import Courses from "@/components/Courses";
import ComparaOfertas from "@/components/sales/ComparaOfertas";
import About from "@/components/About";
import Footer from "@/components/Footer";

// Title e description vêm do layout raiz; aqui só a canonical, para que
// "/?utm_source=..." não conte como outra página.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 zoom-images">
        <Hero />
        <AudienceStrip />
        <WhyLearn />
        <Testimonials />
        <HowItWorks />
        <VideoTestimonials aspect="video" />
        <ComparaOfertas heading="Duas ofertas, cinco portas de entrada" />
        <Courses />
        <About />
      </main>
      <Footer />
    </>
  );
}
