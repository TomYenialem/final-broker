
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import ConditionalHeader from "@/components/ConditionalHeader";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import ReactQueryProvider from "./providers/ReactQueryProvider";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // Add font-display swap for better performance
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quarter - Real Estate HTML Template",
  description: "Real Estate HTML Template",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/img/favicon.png" type="image/x-icon" />

        {/* Preload critical fonts to prevent icon loading delay */}
        <link
          rel="preload"
          href="/fonts/flaticon.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/icomoon.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* Load Font Awesome from CDN (fixes missing webfonts) */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
        />

        {/* Load critical CSS files - using standard loading for reliability */}
        <link rel="stylesheet" href="/css/font-icons.css" />
        <link rel="stylesheet" href="/css/plugins.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="stylesheet" href="/css/custom.css" />

        {/* Inline critical CSS to prevent FOUC for carousel */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Prevent vertical stacking before carousel initializes */
              .ltn__image-slider-5-active {
                position: relative;
                overflow: hidden;
              }
              .ltn__image-slider-5-active > .col-lg-12 {
                display: none;
              }
              .ltn__image-slider-5-active > .col-lg-12:first-child {
                display: block;
              }
              .ltn__image-slider-5-active.slick-initialized > .col-lg-12 {
                display: block;
              }
              /* Prevent icon font flash */
              [class^="flaticon-"]:before,
              [class*=" flaticon-"]:before,
              [class^="icon-"]:before,
              [class*=" icon-"]:before {
                font-family: "Flaticon", "Icomoon", sans-serif !important;
                font-style: normal;
                font-weight: normal;
                font-variant: normal;
                text-transform: none;
                line-height: 1;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
              }
              /* Smooth loading state */
              .body-wrapper {
                opacity: 0;
                animation: fadeIn 0.3s ease-in forwards;
              }
              @keyframes fadeIn {
                to { opacity: 1; }
              }
            `,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
      {/* <body> */}
        {/* Load jQuery and plugins before React hydration */}
        <Script src="/js/plugins.js" strategy="beforeInteractive" />
        <Script src="/js/jquery.   js" strategy="beforeInteractive" />
        <Script src="/js/popper.min.js" strategy="beforeInteractive" />
        <Script src="/js/bootstrap.min.js" strategy="beforeInteractive" />
        <Script src="/js/main.js" strategy="beforeInteractive" />

        <ReactQueryProvider>
          <ConditionalHeader />
          <Header/>
          <main>{children}</main>
          <Footer />

          {/* Load main.js after interactive to initialize components */}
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
