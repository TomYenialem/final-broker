import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import ReactQueryProvider from "./providers/ReactQueryProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BrokerApp Angola | Cars, Houses, Land & Machinery",
  description:
    "BrokerApp Angola is your trusted marketplace for verified cars, houses, land, and industrial machinery across Angola and Africa.",
  keywords:
    "Angola real estate, Angola property, cars for sale Angola, land for sale Angola, industrial machines Angola, buy house Angola",
  authors: [{ name: "BrokerApp Angola", url: "https://brokerapp.ao" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "BrokerApp Angola | Cars, Houses, Land & Machinery",
    description:
      "Discover verified listings for cars, houses, land, and heavy machinery across Angola and Africa.",
    url: "https://brokerapp.ao",
    siteName: "BrokerApp Angola",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/img/favicon.png" type="image/x-icon" />
        <link rel="stylesheet" href="/css/font-icons.css" />
        <link rel="stylesheet" href="/css/plugins.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="stylesheet" href="/css/custom.css" />
        <link rel="stylesheet" href="/font" />
       
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ReactQueryProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <Script src="/js/plugins.js" strategy="afterInteractive" />
          <Script src="/js/main.js" strategy="afterInteractive" />
          <Toaster
            position="bottom-right"
            reverseOrder={false}
            toastOptions={{
              duration: 5000,
              style: {
                background: "#333",
                color: "#fff",
                fontSize: "14px",
              },
            }}
          />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
