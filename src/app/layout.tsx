import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hummingbird Cleaning Service - Professional Cleaning Services",
  description: "Professional cleaning services for residential and commercial properties. Sparkling clean, every time. Serving all property types with comprehensive cleaning solutions.",
  keywords: ["Hummingbird Cleaning", "cleaning service", "residential cleaning", "commercial cleaning", "professional cleaning", "maid service"],
  authors: [{ name: "Hummingbird Cleaning Team" }],
  openGraph: {
    title: "Hummingbird Cleaning Service",
    description: "Professional cleaning services for residential and commercial properties",
    url: "https://hummingbirdcleaning.com",
    siteName: "Hummingbird Cleaning",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hummingbird Cleaning Service",
    description: "Professional cleaning services - Sparkling clean, every time",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
