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
  title: "Working Learner | Education Intelligence for Professionals",
  description: "A trusted education intelligence blog for working professionals — helping them choose the right courses and university programs.",
  openGraph: {
    title: "Working Learner | Education Intelligence for Professionals",
    description: "A trusted education intelligence blog for working professionals.",
    url: "https://working-learner.com",
    siteName: "Working Learner",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Working Learner | Education Intelligence for Professionals",
    description: "A trusted education intelligence blog for working professionals.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground selection:bg-primary/20 selection:text-primary-foreground min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
