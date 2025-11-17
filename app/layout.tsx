import type { Metadata } from "next";
import { Handjet } from "next/font/google";
import "./globals.css";

const handjetItalic = Handjet({
  variable: "--font-handjet-sans-italic",
  subsets: ["latin"],
  style: ["normal"],
});

const handjetRegular = Handjet({
  variable: "--font-handjet-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TheBeyondLabs",
  description: "Building the beyond!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${handjetRegular.variable}  antialiased bg-white`}>
        {children}
      </body>
    </html>
  );
}
