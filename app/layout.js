import { Outfit, Cormorant_Garamond, Instrument_Serif } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  title: "Trusted Network | India's Verified Business Social Network",
  description: "Connect with GST-verified business owners, startups, and professionals through trusted referrals and recommendations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${cormorant.variable} ${instrument.variable}`}>
        {children}
      </body>
    </html>
  );
}
