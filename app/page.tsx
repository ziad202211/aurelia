import Header from "@/components/Header";
import IntroVideo from "@/components/IntroVideo";
import Hero from "@/components/Hero";
import FeaturedProjectsSection from "@/components/FeaturedProjectsSection";
import ServicesCarouselSection from "@/components/ServicesCarouselSection";
import QualityControlSection from "@/components/QualityControlSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#0d0a08]">
      <IntroVideo />
      <Header />
      <Hero />
      <FeaturedProjectsSection />
      <ServicesCarouselSection />
      <QualityControlSection />
      <ContactSection variant="home" />
      <Footer />
    </main>
  );
}
