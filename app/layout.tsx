import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { LocaleProvider } from "@/lib/i18n";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "ALSAQR | Construction",
    template: "%s | ALSAQR Construction",
  },
  description:
    "From concept to completion, we combine technical expertise, reliable execution, and rigorous quality control to create lasting value for our clients.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0d0a08] text-[#F2EFE9]">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
