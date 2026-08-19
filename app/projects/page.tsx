import Header from "@/components/Header";
import ProjectSlide from "@/components/ProjectSlide";
import VisualHighlights from "@/components/VisualHighlights";
import CallToAction from "@/components/CallToAction";
import { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects | Real Estate",
  description: "View our portfolio of luxury real estate projects.",
};

const projects = [
  {
    id: "boundary-works",
    title: "Boundary Works, Shoreditch",
    subtitle: "306-UNIT OFF-PLAN SALES PROGRAMME AND BLOCK MANAGEMENT INSTRUCTION, SHOREDITCH, LONDON EC2",
    location: "Shoreditch, London EC2",
    duration: "26 Months",
    delivered: "306 Units",
    imageSrc: "/assets/webaliser-_TPTXZd9mOo-unsplash.jpg",
  },
  {
    id: "aurelia-estates",
    title: "Aurelia Estates, Mayfair",
    subtitle: "LUXURY PENTHOUSE DEVELOPMENT AND BESPOKE CONCIERGE SERVICE INSTRUCTION, MAYFAIR, LONDON W1",
    location: "Mayfair, London W1",
    duration: "18 Months",
    delivered: "45 Luxury Units",
    imageSrc: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=2000",
  },
  {
    id: "the-pinnacle",
    title: "The Pinnacle, Canary Wharf",
    subtitle: "PREMIUM COMMERCIAL AND RESIDENTIAL MIXED-USE SKYSCRAPER, CANARY WHARF, LONDON E14",
    location: "Canary Wharf, London E14",
    duration: "36 Months",
    delivered: "520 Units",
    imageSrc: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000",
  }
];

const highlightImages = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=1000"
];

export default function ProjectsPage() {
  return (
    <main className="relative bg-[#0a0a0a]">
      {/* Include the global header, making sure it stays on top of sticky slides */}
      <div className="absolute top-0 left-0 w-full z-50">
        <Header />
      </div>

      {/* Container for projects. The slides are sticky, so they will stack on top of each other when scrolling. */}
      <div className="relative w-full">
        {projects.map((project, index) => (
          <ProjectSlide
            key={project.id}
            {...project}
            zIndex={index + 10} // Ensure later projects stack on top of earlier ones
          />
        ))}
      </div>

      {/* Visual Highlights Section */}
      <VisualHighlights images={highlightImages} />

      {/* Scroll Animated CTA Section */}
      <CallToAction />
      <Footer />
    </main>
  );
}
