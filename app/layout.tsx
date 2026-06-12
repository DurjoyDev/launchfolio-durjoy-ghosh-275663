import type { Metadata } from "next";
import { Black_Ops_One } from "next/font/google";
import "./globals.css";

const font = Black_Ops_One({ subsets: ["latin"], weight: ["400"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Durjoy Ghosh | Photographer",
  description: "I am a passionate photographer dedicated to capturing authentic moments, genuine emotions, and meaningful stories through my lens. With a keen eye for deta",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.className}>
      <body>{children}</body>
    </html>
  );
}
