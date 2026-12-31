import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://elboni.tech"
  ),
  title: "ElBoni Tech | هندسة WooCommerce وWordPress مخصصة — السعودية ومصر",
  description:
    "نبني متاجر ومواقع WordPress بالكود لا بالقوالب الثقيلة. تكاملات Mada وTabby وTamara وFawry وPaymob وZATCA. سرعة، أمان، ونطاق سعر واضح.",
  keywords: [
    "ElBoni Tech",
    "WordPress development",
    "WooCommerce",
    "Custom PHP",
    "KSA payment integration",
    "Mada",
    "Tabby",
    "Tamara",
    "Fawry",
    "Paymob",
    "ZATCA",
    "Egypt web development",
    "Saudi Arabia e-commerce",
  ],
  authors: [{ name: "ElBoni Tech" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "ElBoni Tech — متجرك بكود مخصص لسوق السعودية ومصر",
    description:
      "هندسة WooCommerce عالية الأداء مع بوابات دفع محلية وفوترة إلكترونية عند الحاجة.",
    siteName: "ElBoni Tech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ElBoni Tech — متجرك بكود مخصص لسوق السعودية ومصر",
    description:
      "هندسة WooCommerce عالية الأداء مع بوابات دفع محلية وفوترة إلكترونية عند الحاجة.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${plex.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
