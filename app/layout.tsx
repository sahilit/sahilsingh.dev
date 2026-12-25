import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteDescription, siteTitle, siteUrl } from "./constants/site";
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
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  icons: { icon: "/sahil-profile.png" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Sahil Singh",
    title: siteTitle,
    description: siteDescription,
    url: "/",
    images: [{ url: "/sahil-profile.png", width: 600, height: 549, alt: "Sahil Singh" }],
  },
  twitter: { card: "summary", title: siteTitle, description: siteDescription, images: ["/sahil-profile.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
