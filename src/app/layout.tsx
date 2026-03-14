import type { Metadata } from "next";
import "../styles/globals.css";
import Navigation from "@/components/Navigation/Navigation";

export const metadata: Metadata = {
  title: "InterviewMock.ai | Ace Your Interviews",
  description: "AI-powered mock interview platform for developers, PMs, and designers.",
};

import { Providers } from "@/components/Providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ paddingTop: '72px' }}>
        <Providers>
          <Navigation />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
