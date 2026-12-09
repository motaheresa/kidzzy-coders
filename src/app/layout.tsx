import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "@/shared/config/site";
import { JsonLd } from "@/shared/lib/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/shared/lib/seo/schemas";
import { marhey, readex, handjet } from "./fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.nameAr}` },
  description: site.description,
  applicationName: site.nameAr,
  keywords: [
    "تعليم البرمجة للاطفال",
    "كورسات برمجة للاطفال",
    "برمجة للاطفال اونلاين",
    "سكراتش للاطفال",
    "بايثون للاطفال",
    "MIT App Inventor",
    "p5.js",
    "جافاسكريبت للاطفال",
    "Scratch",
    "Python",
    "كيدزي كودرز",
    "Kidzzy Coders",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.nameAr,
    title: site.title,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "كيدزي كودرز - تعليم البرمجة للاطفال" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#7828e7",
  width: "device-width",
  initialScale: 1,
};

// Adds `js` to <html> before paint so animated elements start hidden only when JS runs.
// Safety net: if hydration never happens, show everything after 3s.
const jsFlag = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__motionReady)document.documentElement.classList.remove('js')},3000);`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${marhey.variable} ${readex.variable} ${handjet.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          اتخطى للمحتوى
        </a>
        {children}
      </body>
    </html>
  );
}
