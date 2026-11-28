import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { siteUrl } from "@/lib/data";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bitwise Ventures Group | School, Software, Media and Data",
    template: "%s | Bitwise Ventures Group"
  },
  description:
    "Bitwise Ventures Group runs four companies: Bitwise School, Bitwise Media & Marketing Services, Bitwise Software Solutions and AI Consultancy Services, and Bitwise Data Analysis and Business Support Services.",
  keywords: [
    "Bitwise Ventures Group",
    "Bitwise School",
    "coding courses",
    "software development",
    "website development",
    "social media marketing",
    "data analysis",
    "Power BI dashboards"
  ],
  authors: [{ name: "Bitwise Ventures Group" }],
  creator: "Bitwise Ventures Group",
  publisher: "Bitwise Ventures Group",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Bitwise Ventures Group",
    title: "Bitwise Ventures Group",
    description: "One Vision. Four Powers. Endless Possibilities.",
    images: [
      {
        url: "/images/bitwise-company-banner.png",
        width: 1983,
        height: 793,
        alt: "Bitwise Ventures Group banner"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Bitwise Ventures Group",
    description: "Innovate. Transform. Grow Together.",
    images: ["/images/bitwise-company-banner.png"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
