"use client";

import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function ContactPageContent() {
  return (
    <main className="flex min-h-screen flex-col bg-[#0d0a08] text-[#F2EFE9]">
      <Header />
      <ContactSection variant="page" />
      <Footer />
    </main>
  );
}
