import type { Metadata } from "next";
import "@fontsource/arsenal/latin-400.css";
import "@fontsource/arsenal/latin-400-italic.css";
import "@fontsource/arsenal/latin-700.css";
import "@fontsource/arsenal/latin-700-italic.css";
import localFont from "next/font/local";
import "./globals.css";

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
    <html lang="es" className={impactStrive.variable}>
      <body>{children}</body>
    </html>
  );
}
