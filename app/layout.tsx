import type { Metadata, Viewport } from "next";
import { Syne, Manrope, JetBrains_Mono } from "next/font/google";
import { NAME, ROLE, DESCRIPTION } from "@/lib/site";
import "./globals.css";

const display = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: `${NAME}, ${ROLE}`,
  description: DESCRIPTION,
  openGraph: { title: `${NAME}, ${ROLE}`, description: DESCRIPTION, type: "website" },
};

export const viewport: Viewport = { themeColor: "#07080C" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{`#loader{display:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
