import type { Metadata } from "next";
import { Arsenal } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const arsenal = Arsenal({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-arsenal",
});

const impactStrive = localFont({
  src: "../public/fonts/impact-strive.otf",
  weight: "400 900",
  style: "normal",
  display: "swap",
  variable: "--font-impact-strive",
});

export const metadata: Metadata = {
  title: "Guilty Gear Strive Slideshow",
  description: "Interactive web presentation about Guilty Gear Strive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${arsenal.variable} ${impactStrive.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
