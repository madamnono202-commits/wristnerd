import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "WristNerd | Smart Watch Reviews, Comparisons & Best Deals",
  description: "Your AI-powered smartwatch guide. Expert reviews, side-by-side comparisons, and curated deals on the best smartwatches. Find your perfect watch with WristNerd.",
  keywords: "smartwatch reviews, smart watch comparison, best smartwatch deals, wearable technology, fitness tracker reviews, AI watch recommendations",
  openGraph: {
    title: "WristNerd | Smart Watch Reviews, Comparisons & Best Deals",
    description: "Your AI-powered smartwatch guide. Expert reviews, comparisons, and curated deals on the best smartwatches.",
    siteName: "WristNerd",
    type: "website",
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
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}
