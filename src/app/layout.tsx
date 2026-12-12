import "@fontsource-variable/vazirmatn";
import type { Metadata, Viewport } from "next";
import { SITE, SITE_IMAGES, SITE_URL } from "@/data/site";
import { buildLocalBusinessSchema, buildWebsiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { FloatingContact } from "@/components/FloatingContact";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#142618",
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.defaultTitle,
    template: `%s | ${SITE.brandFa}`,
  },
  description: SITE.defaultDescription,
  keywords: [
    "ماساژ شرق تهران",
    "ماساژ تهرانپارس",
    "بهترین مرکز ماساژ شرق تهران",
    "مرکز ماساژ تهرانپارس",
    "ماساژ بانوان شرق تهران",
    "ماساژ آقایان شرق تهران",
    "فیشیال شرق تهران",
    "فیشیال تهرانپارس",
    "ماساژ سوئدی شرق تهران",
    "ماساژ دیپ تیشو تهرانپارس",
    "تاکسن تراپی تهران",
    "ماساژ سنگ داغ شرق تهران",
    "انرژی ماساژ",
  ],
  authors: [{ name: SITE.brandFullFa, url: SITE_URL }],
  creator: SITE.brandFullFa,
  publisher: SITE.brandFullFa,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    siteName: SITE.brandFullFa,
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    images: [
      {
        url: SITE_IMAGES.salonReal,
        width: 960,
        height: 1442,
        alt: "فضای واقعی و آرام مرکز تخصصی انرژی ماساژ در شرق تهران (تهرانپارس)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    images: [SITE_IMAGES.salonReal],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen overflow-x-clip bg-[#F8F6F1] text-[#162419] antialiased">
        <JsonLd data={[buildLocalBusinessSchema(), buildWebsiteSchema()]} />
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
