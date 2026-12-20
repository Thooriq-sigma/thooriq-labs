import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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
  title: "THOORIQ LABS",
  description: "Eksperimen, proyek, dan catatan belajar Thooriq.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-bg text-fg font-sans antialiased">
        <div
          aria-hidden
          className="bg-grid pointer-events-none fixed inset-0 -z-10"
        />
        {children}
      </body>
    </html>
  );
}