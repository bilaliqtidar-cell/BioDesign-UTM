import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://biodesignutm.ca";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BioDesign UTM | Biology, Design & Communication",
  description:
    "BioDesign UTM is a student organization at the University of Toronto Mississauga exploring biomedical design, scientific visualization, medical illustration, medical imaging, and healthcare communication through workshops, projects, and community.",
  keywords: [
    "BioDesign UTM",
    "University of Toronto Mississauga",
    "biomedical design",
    "medical illustration",
    "scientific visualization",
    "healthcare communication",
    "UTM student organization",
  ],
  openGraph: {
    title: "BioDesign UTM | Biology, Design & Communication",
    description:
      "Where Biology, Design & Communication Meet. A student organization at UTM exploring biomedical design, scientific visualization, and healthcare communication.",
    url: siteUrl,
    siteName: "BioDesign UTM",
    images: ["/brand/logo-512.png"],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "BioDesign UTM | Biology, Design & Communication",
    description: "Where Biology, Design & Communication Meet.",
    images: ["/brand/logo-512.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#163a35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
