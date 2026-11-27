import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "STRATUM BUILDWORKS | Construction & Civil Engineering — Sri Lanka",
    template: "%s | STRATUM BUILDWORKS",
  },
  description:
    "STRATUM BUILDWORKS — Built on Precision. Designed to Last. Fictional portfolio demonstration of a Sri Lankan residential, commercial, and civil engineering corporation by Falconix Technologies.",
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: "STRATUM BUILDWORKS",
    title: "STRATUM BUILDWORKS | Construction & Civil Engineering",
    description:
      "Built on Precision. Designed to Last. Residential, commercial, civil engineering, and restoration portfolio demonstration.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${manrope.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#090B0F] selection:bg-[#1D4ED8] selection:text-white">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
