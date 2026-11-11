import "./globals.css"; // IMPORTANT: loads Tailwind + global styles
import type { Metadata } from "next";
import Script from "next/script";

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
      <body>
        {children}
        {/* X conversion tracking base code */}
        <Script id="x-pixel-base" strategy="afterInteractive">
          {`!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','po4ea');`}
        </Script>
        {/* End X conversion tracking base code */}
      </body>
    </html>
  );
}