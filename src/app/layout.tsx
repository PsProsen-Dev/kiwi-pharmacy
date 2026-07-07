import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora, Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "block",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "block",
});

export const metadata: Metadata = {
  title: "Kiwi Pharmacy – Dermatologist-Backed Skincare & Pharmacy | Siliguri",
  description:
    "Kiwi Pharmacy is Siliguri's modern clinic-attached pharmacy, partnered with Dr Amit Kumar Agarwal's dermatology practice. Expert skincare routines, prescription support, and NanoDesk AI tools for better skin health.",
  keywords:
    "Kiwi Pharmacy, pharmacy Siliguri, dermatologist Siliguri, Dr Amit Kumar Agarwal, skincare Siliguri, acne treatment, prescription pharmacy, Sevoke Road pharmacy",
  openGraph: {
    title: "Kiwi Pharmacy – Dermatologist-Backed Skincare & Pharmacy | Siliguri",
    description:
      "Your neighbourhood pharmacy, upgraded. Clinic-attached, dermatologist-backed, and built for better skin health in Siliguri.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(plusJakarta.variable, lora.variable, "font-sans", geist.variable)} suppressHydrationWarning>
      <body className="font-jakarta antialiased bg-white text-gray-900 overflow-x-hidden" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
