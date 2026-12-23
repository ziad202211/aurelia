import type { Metadata } from "next";
import AboutPageContent from "@/components/AboutPageContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Al-Saqr for Contracting and Supplies — a leading company specializing in building, construction, and infrastructure projects since 2014.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
