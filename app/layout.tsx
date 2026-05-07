import type { Metadata } from "next";
import { Outfit, Cormorant_Garamond, Instrument_Serif } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"], 
  variable: "--font-outfit" 
});

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"], 
  variable: "--font-cormorant" 
});

const instrument = Instrument_Serif({ 
  subsets: ["latin"], 
  weight: ["400"], 
  variable: "--font-instrument" 
});

export const metadata: Metadata = {
  title: "Trusted Network — India's Verified Business Network",
  description: "Trusted Network is India's only GST-verified business social platform — where verified entrepreneurs, startups, and professionals connect.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${cormorant.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
