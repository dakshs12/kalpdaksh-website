import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "Kalpdaksh Commotrade Pvt Ltd · Cotton Brokerage, Indore";
const description =
  "Kalpdaksh Commotrade Pvt Ltd is a cotton brokerage and commission house in Indore, Madhya Pradesh, sourcing cotton for India's leading mills and serving trade partners overseas.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.kalpdaksh.com/#organization",
  name: "Kalpdaksh Commotrade Pvt Ltd",
  legalName: "Kalpdaksh Commotrade Private Limited",
  alternateName: "Kalpdaksh Commotrade",
  url: "https://www.kalpdaksh.com/",
  logo: "https://www.kalpdaksh.com/assets/full-logo.png",
  image: "https://www.kalpdaksh.com/og-image.jpg",
  description:
    "Cotton brokerage and commission house in Indore, Madhya Pradesh, sourcing cotton for India's leading spinning mills and serving trade partners overseas. A family business since 1970, incorporated in 2020.",
  foundingDate: "2020",
  telephone: "+91-92038-25265",
  address: {
    "@type": "PostalAddress",
    streetAddress: "103, Silver Sanchora Castle, RNT Marg",
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    postalCode: "452001",
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
  sameAs: ["https://www.linkedin.com/company/kalpdaksh-commotrade-pvt-ltd/home/"],
  identifier: [
    { "@type": "PropertyValue", propertyID: "CIN", value: "U51909MP2020PTC053371" },
    { "@type": "PropertyValue", propertyID: "GSTIN", value: "23AAICK3895N1ZW" },
    { "@type": "PropertyValue", propertyID: "IEC", value: "AAICK3895N" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-92038-25265",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kalpdaksh.com"),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Kalpdaksh Commotrade Pvt Ltd",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kalpdaksh Commotrade Pvt Ltd logo over cotton bales at a ginning yard at sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-[#3a4356]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Script
          id="google-tag-src"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PWXTLZCV"
          strategy="beforeInteractive"
        />
        <Script id="google-tag-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </body>
    </html>
  );
}
