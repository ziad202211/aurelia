import type { Metadata } from "next";
import ProjectsPageContent from "@/components/ProjectsPageContent";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Al-Saqr Contracting's portfolio across construction, contracting, real estate development, and ready-mix concrete supply.",
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
