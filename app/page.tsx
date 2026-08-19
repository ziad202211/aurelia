import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RoomsSection from "@/components/RoomsSection";
import VideoSection from "@/components/VideoSection";
import BrochuresSection from "@/components/BrochuresSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <Header />
      <Hero />
      <RoomsSection />
      <VideoSection />
      <BrochuresSection />
      <TestimonialsSection />
      <Footer />
      
    </main>
  );
}
