import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "4S Fashion — Timeless Silk & Designer Sarees",
  description:
    "Handloom Kanjeevaram, Banarasi and bridal silk sarees, woven directly with master artisans across India.",
};

// Root layout stays minimal on purpose: the admin dashboard (app/admin) and
// the public storefront (app/(store)) each render their own chrome
// (sidebar vs. navbar/footer) via their own nested layout.tsx.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
