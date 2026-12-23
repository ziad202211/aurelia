import type { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Al-Saqr Contracting in Nasr City, Cairo. Let's build your next construction or ready-mix concrete project together.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
