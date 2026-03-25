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
  metadataBase: new URL("https://lunarisesports.com"),

  title: "Lunaris Esports | Competitive Gaming Team",
  description:
    "Official website of Lunaris Esports. Discover our teams, matches, creators, and achievements.",

  openGraph: {
    title: "Lunaris Esports",
    description:
      "Official website of Lunaris Esports. Discover our teams, matches, creators, and achievements.",
    url: "https://lunarisesports.com",
    siteName: "Lunaris Esports",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Lunaris Esports",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Lunaris Esports",
    description:
      "Official website of Lunaris Esports. Discover our teams, matches, creators, and achievements.",
    images: ["/opengraph-image"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
