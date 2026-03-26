import "./globals.css"; // IMPORTANT: loads Tailwind + global styles
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://lunarisesports.com"),
  title: {
    default: "Lunaris Esports | Moroccan Competitive Gaming Team",
    template: "%s | Lunaris Esports",
  },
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
        url: "/opengraph-image.png", // better to include extension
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
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}