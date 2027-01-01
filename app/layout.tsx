import type { Metadata } from "next";
import { DM_Mono, Gaegu } from "next/font/google";
import "./globals.css";

const gaegu = Gaegu({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-gaegu",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LOGSPACE — Archival VPN gallery",
  description:
    "An archival contact sheet of considered VPN subscriptions. Scale, inspect, flip, and project each specimen.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${gaegu.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
