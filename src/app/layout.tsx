import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Source_Serif_4 } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Current Pulse | Your Daily Dose of News and Knowledge",
  description:
    "Current Pulse is a modern digital news and current affairs portal with daily updates, GK questions, and interactive quizzes.",
  keywords: ["news", "current affairs", "gk", "quiz", "exam preparation", "daily news"],
  openGraph: {
    title: "Current Pulse",
    description: "Your Daily Dose of News and Knowledge.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} font-[var(--font-sans)]`}>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
