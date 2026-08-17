import { Suspense } from "react";
import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyCta } from "@/components/layout/StickyCta";
import { NavigationProgress } from "@/components/layout/NavigationProgress";
import { createMetadata } from "@/lib/seo";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = createMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="min-h-screen antialiased">
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <TopBar />
        <Navbar />
        <main className="pb-28 lg:pb-8">{children}</main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}
