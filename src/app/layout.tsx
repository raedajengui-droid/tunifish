import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TUNIFISH — The Ultimate Fishing & Outdoor Guide in Tunisia",
    template: "%s | TUNIFISH Tunisia",
  },
  description:
    "Discover. Explore. Fish Responsibly. Tunisia's premier English-language guide to sea fishing, freshwater angling, fish species, equipment, live marine conditions, interactive locations, and verified Tunisian fishing & hunting regulations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#0F1E2E]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
