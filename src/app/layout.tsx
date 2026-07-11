import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { ConditionalIntro, PageTransition } from "@/components/providers/RouteChrome";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eupho Connects — Creative & Marketing Studio",
  description:
    "Eupho Connects is a creative & marketing studio. We build brands, shoot campaigns, and craft immersive websites that make audiences feel something.",
  openGraph: {
    title: "Eupho Connects — Creative & Marketing Studio",
    description:
      "Branding, photography, and web experiences for brands that want to be felt.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full grain">
        <SmoothScroll>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </SmoothScroll>
        <ConditionalIntro />
        <CustomCursor />
      </body>
    </html>
  );
}
