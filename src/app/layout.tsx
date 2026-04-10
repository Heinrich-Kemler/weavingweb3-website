import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilmGrain from "@/components/FilmGrain";
import CursorGlow from "@/components/CursorGlow";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Weaving Web 3 — We Tell The Stories That Matter",
  description:
    "Some of the best technology in this space fails — not because it's bad, but because no one told its story.",
  metadataBase: new URL("https://weavingweb3.xyz"),
  openGraph: {
    title: "Weaving Web 3 — We Tell The Stories That Matter",
    description:
      "Some of the best technology in this space fails — not because it's bad, but because no one told its story.",
    url: "https://weavingweb3.xyz",
    siteName: "Weaving Web 3",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Weaving Web 3",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Weaving Web 3 — We Tell The Stories That Matter",
    description:
      "Some of the best technology in this space fails — not because it's bad, but because no one told its story.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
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
      className={`${cormorant.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen bg-background text-text-primary antialiased">
        <FilmGrain />
        <CursorGlow />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
