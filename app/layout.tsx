import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import "./globals.css";
import ContactFab from "./component/ContactFab";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Vessel — Technology that takes you further",
  description:
    "Your ambition. Our vessel. A new destination. Vessel builds intelligent technology that carries businesses, industries and ambitious ideas further.",
  openGraph: {
    title: "Vessel — Technology that takes you further",
    description:
      "Your ambition. Our vessel. A new destination. Vessel builds intelligent technology that carries businesses, industries and ambitious ideas further.",
    siteName: "Vessel",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vessel — Technology that takes you further",
    description:
      "Your ambition. Our vessel. A new destination. Vessel builds intelligent technology that carries businesses, industries and ambitious ideas further.",
  },
  icons: {
    icon: [
      { url: "/icon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png" },
    ],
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
        className={`${manrope.variable} ${plexMono.variable} ${inter.variable} font-sans antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
        <ContactFab />
      </body>
    </html>
  );
}
