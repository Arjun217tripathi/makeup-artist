import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "AURELIA | Luxury Makeup Artist & Creative Director",
  description: "High-end editorial and bridal makeup artistry by Aurelia. Discover award-winning beauty campaigns, magazine covers, and celebrity transformations.",
  keywords: ["luxury makeup artist", "bridal makeup", "vogue editorial makeup", "celebrity makeup artist", "high fashion beauty", "Aurelia artistry"],
  authors: [{ name: "Aurelia Artistry" }],
};

import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import NoiseOverlay from "@/components/NoiseOverlay";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F6] text-[#222222] selection:bg-[#222222] selection:text-[#FAF8F6]">
        <CustomCursor />
        <NoiseOverlay />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
