import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "../style/globals.css";
import { MotionProvider } from "@/components/motion/motion-provider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ACEWORKS | From Origin to Opportunity",
    template: "%s | ACEWORKS",
  },
  description:
    "Aceworks is an origin-facing agri-commerce and supply chain orchestration company connecting responsible producers with conscious buyers through sourcing, aggregation, processing, quality assurance, logistics, market access, and embedded finance.",
  keywords: [
    "ACEWORKS",
    "agri-commerce",
    "agricultural supply chain orchestration",
    "origin sourcing",
    "quality assurance",
    "market access",
    "embedded finance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream text-charcoal">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
