import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Darshanam KingsVille Phase 2 | 146 Imperial 3 & 4 BHK Villas, Vadodara",
  description:
    "Splendora by Darshanam & MSK Ventures LLP presents 146 Imperial 3 & 4 BHK Villas with private front & back gardens near Makarpura Airforce Station, Vadodara.",
  keywords: [
    "Darshanam KingsVille Phase 2",
    "Splendora Vadodara",
    "3 BHK Villa Vadodara",
    "4 BHK Villa Makarpura",
    "MSK Ventures LLP",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFCFA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#FFFCFA] text-[#1B1917] antialiased selection:bg-[#B66E43]/15 selection:text-[#1B1917]">
        {children}
      </body>
    </html>
  );
}
