import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { content } from "@/content";
import "./globals.css";

const body = Nunito({ subsets: ["vietnamese", "latin"], variable: "--font-body", display: "swap" });
const title = Baloo_2({ subsets: ["vietnamese", "latin"], weight: ["600", "800"], variable: "--font-title", display: "swap" });

const { site, media } = content;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;
const og = media[site.ogImage];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website", locale: "vi_VN", siteName: site.name, title: site.title, description: site.description,
    images: [{ url: og.src, width: og.width, height: og.height, alt: og.alt }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [og.src] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f2a900", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.lang} className={`${body.variable} ${title.variable}`}>
      <body>{children}</body>
    </html>
  );
}
