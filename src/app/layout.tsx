import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aftab-portfolio.vercel.app"),
  title: {
    default: "Muhammad Aftab | Full Stack Developer",
    template: "%s | Muhammad Aftab",
  },
  description:
    "Premium developer portfolio for Muhammad Aftab, focused on scalable full-stack systems, Next.js engineering, and AI-powered product delivery.",
  keywords: [
    "Muhammad Aftab",
    "Full Stack Developer",
    "MERN",
    "Next.js",
    "Software Engineer",
    "AI Systems",
  ],
  openGraph: {
    title: "Muhammad Aftab | Full Stack Developer",
    description:
      "Building scalable, intelligent systems that solve real-world problems.",
    type: "website",
    url: "https://aftab-portfolio.vercel.app",
    siteName: "Muhammad Aftab Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Aftab | Full Stack Developer",
    description:
      "Building scalable, intelligent systems that solve real-world problems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-950 text-zinc-100">{children}</body>
    </html>
  );
}
