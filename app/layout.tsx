import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const bodyFont = Archivo({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin", "latin-ext"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AK RENT | Expediční obytný vůz 4×4",
    template: "%s | AK RENT",
  },
  description:
    "Pronájem VW Grand California 680 4MOTION s neomezenými kilometry, plným pojištěním a asistencí.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="cs"
      className={`${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
