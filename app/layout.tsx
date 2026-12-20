import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "THOORIQ LABS", template: "%s | THOORIQ LABS" },
  description: "Thooriq's experiments, projects, and learning notes.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-fg antialiased">
  <div
    aria-hidden
    className="bg-grid pointer-events-none fixed inset-0 -z-10"
  />
  <Navbar />
  <div className="flex-1">{children}</div>
  <Footer />
</body>
    </html>
  );
}