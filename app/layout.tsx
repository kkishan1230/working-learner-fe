import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Working Learner | CyberSec & Tech",
  description: "Empowering professionals in cybersecurity, tech jobs, and courses.",
  openGraph: {
    title: "Working Learner | CyberSec & Tech",
    description: "Empowering professionals in cybersecurity, tech jobs, and courses.",
    url: "https://working-learner.com",
    siteName: "Working Learner",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Working Learner | CyberSec & Tech",
    description: "Empowering professionals in cybersecurity, tech jobs, and courses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistMono.variable} font-mono antialiased bg-background text-foreground selection:bg-primary/30 selection:text-primary min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
