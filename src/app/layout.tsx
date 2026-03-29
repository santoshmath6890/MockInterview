import type { Metadata } from "next";
import "../styles/globals.css";
import Navigation from "@/components/Navigation/Navigation";
import AICareerCoach from "@/components/AI/AICareerCoach";

export const metadata: Metadata = {
// ...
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
          <AICareerCoach />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
