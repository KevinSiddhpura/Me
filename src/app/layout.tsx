import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Kevin Siddhpura | Mission Control",
  description: "Welcome to the mission control center of Kevin Siddhpura's portfolio terminal. Explore projects, skills, and contact information through an interactive command-line interface. Type 'help' for available commands.",
  keywords: ["portfolio", "developer", "kevin siddhpura", "terminal", "nextjs", "react"],
  openGraph: {
    title: "Kevin Siddhpura | Mission Control",
    description: "Welcome to the mission control center of Kevin Siddhpura's portfolio terminal. Explore projects, skills, and contact information through an interactive command-line interface. Type 'help' for available commands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
