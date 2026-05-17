import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["400","500","600","700","800","900"], display: "swap" });

export const metadata: Metadata = {
  title: "SpineAlign Chiropractic | Brisbane QLD | AHPRA Registered Chiropractors",
  description: "Expert chiropractic care in Brisbane CBD. Back pain, neck pain, sports injuries, posture correction. AHPRA registered. Same-day appointments. HCF, Medibank, BUPA accepted.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
