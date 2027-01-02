import type { Metadata } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import { SITE_NAME, SITE_URL, STORE_ADDRESS } from "@/lib/site-config";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const martian = Martian_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-martian",
  display: "swap",
});

const isPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gun Store in Auburn, WA | Rainier Arms HQ",
    template: "%s | Rainier Arms Auburn",
  },
  description:
    "Visit Rainier Arms HQ in Auburn, WA — Washington Headquarters, Est. 2005. Shop the showroom, ask about FFL transfers, and get directions at 2504 Auburn Way N.",
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: "Gun Store in Auburn, WA | Rainier Arms HQ",
    description:
      "Visit Rainier Arms HQ in Auburn, WA — Washington Headquarters, Est. 2005. Shop the showroom, ask about FFL transfers, and get directions at 2504 Auburn Way N.",
    images: [{ url: "/images/showroom/auburn-storefront-exterior.jpg", width: 1920, height: 1440 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rainier Arms Auburn",
    description: `Washington Headquarters gun store at ${STORE_ADDRESS.full}.`,
    images: ["/images/showroom/auburn-storefront-exterior.jpg"],
  },
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${martian.variable} h-full`}>
      <body className="min-h-full bg-graphite font-sans text-bone antialiased">{children}</body>
    </html>
  );
}
