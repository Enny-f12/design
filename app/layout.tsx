import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, DM_Mono, Instrument_Serif } from "next/font/google";
import Providers from "@/components/Provider";
import Navbar from "@/components/Navbar";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const dmMono = DM_Mono({ variable: "--font-dm-mono", subsets: ["latin"], weight: ["400", "500"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Esther Alayande | UI Designer",
  description: "UI designer crafting clean, thoughtful interfaces.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${dmMono.variable} ${instrument.variable}`}
    >
      <body className="font-sans antialiased">
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}