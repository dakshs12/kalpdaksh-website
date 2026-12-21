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
