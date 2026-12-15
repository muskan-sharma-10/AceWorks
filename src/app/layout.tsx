import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "../style/globals.css";
import { MotionProvider } from "@/components/motion/motion-provider";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://aceworks.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ACEWORKS | Origin-Facing Agri-Commerce & Supply Chain Orchestration",
    template: "%s | ACEWORKS",
  },
  description:
    "Bridging the missing middle between responsible producers and conscious buyers through origin-facing agri-commerce systems, responsible sourcing, value-chain coordination, and better market realization.",
  keywords: [
    "ACEWORKS",
    "origin-facing agri-commerce",
    "agri-food value chain orchestration",
    "responsible sourcing",
    "FPO enablement",
    "agricultural aggregation and processing",
    "traceable commodities",
    "embedded agri-finance",
  ],
  openGraph: {
    type: "website",
    siteName: "ACEWORKS",
    title: "ACEWORKS | Bridging the Missing Middle in Responsible Agri-Food Systems",
    description:
      "Origin-facing agri-commerce systems for responsible sourcing, value-chain coordination, and better market realization.",
    images: [
      {
        url: "/Website Pics/Copy of Green Fields with Fresh Crops.jpg",
        width: 1200,
        height: 633,
        alt: "ACEWORKS — Origin-facing agri-commerce and supply chain orchestration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ACEWORKS | Bridging the Missing Middle in Responsible Agri-Food Systems",
    description:
      "Connecting responsible producers with conscious buyers through managed B2B agri-commerce systems.",
    images: ["/Website Pics/Copy of Green Fields with Fresh Crops.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream text-charcoal">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
