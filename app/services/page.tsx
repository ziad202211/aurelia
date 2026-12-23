import type { Metadata } from "next";
import ServicesPageContent from "@/components/ServicesPageContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Integrated contracting, infrastructure, real estate development, ready-mix concrete supply (Al-Saqr Mix), plant equipment, and on-site laboratory testing.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
