import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";

import ClientLayoutHelper from "../components/ClientLayoutHelper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PC Infotech - HP & Canon Service & Support in Surat",
  description: "Surat's premier IT diagnostics & engineering center. Specialized HP and Canon printer repairs, laptop motherboard fixing, CCTV setups, and IT AMC services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-slate-50 dark:bg-[#0b0f17] text-slate-900 dark:text-slate-100 transition-colors duration-300"
        suppressHydrationWarning
      >
        <Navbar />
        <ClientLayoutHelper>{children}</ClientLayoutHelper>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
