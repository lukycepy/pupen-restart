import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin-ext"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "Pupen",
    template: "%s | Pupen",
  },
  description:
    "Moderní, rychlý a responzivní web Studentského spolku Pupen, z.s. na FAPPZ ČZU v Praze na Suchdole.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
