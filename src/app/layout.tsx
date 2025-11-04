import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import ConditionalHeader from "@/components/ConditionalHeader";
import { Toaster } from "react-hot-toast";
import ReactQueryProvider from "./providers/ReactQueryProvider";
import LanguageSelector from "@/components/pages/LanguageSelector";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PALANCA Brookers",
  description: "PALANCA Brookers",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/img/lo.png" type="image/x-icon" />

        {/* Preload critical fonts */}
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

        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
        />

        {/* CSS */}
        <link rel="stylesheet" href="/css/font-icons.css" />
        <link rel="stylesheet" href="/css/plugins.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="stylesheet" href="/css/custom.css" />

        {/* Inline critical CSS for carousel & FOUC */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .ltn__image-slider-5-active { position: relative; overflow: hidden; }
              .ltn__image-slider-5-active > .col-lg-12 { display: none; }
              .ltn__image-slider-5-active > .col-lg-12:first-child { display: block; }
              .ltn__image-slider-5-active.slick-initialized > .col-lg-12 { display: block; }
              [class^="flaticon-"]:before,
              [class*=" flaticon-"]:before,
              [class^="icon-"]:before,
              [class*=" icon-"]:before {
                font-family: "Flaticon", "Icomoon", sans-serif !important;
                font-style: normal; font-weight: normal; font-variant: normal;
                text-transform: none; line-height: 1;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
              }
              .body-wrapper { opacity: 0; animation: fadeIn 0.3s ease-in forwards; }
              @keyframes fadeIn { to { opacity: 1; } }
            `,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ReactQueryProvider>
          {/* Header & Footer (conditionally rendered based on route) */}
          <ConditionalHeader>
            {/* <LanguageSelector/> */}
            {children}

          </ConditionalHeader>

          {/* Toasts */}
          <Toaster
            position="bottom-right"
            reverseOrder={false}
            toastOptions={{
              duration: 5000,
              style: { background: "#333", color: "#fff", fontSize: "14px" },
            }}
          />
        </ReactQueryProvider>

        {/* Scripts loaded after hydration for faster routing */}
        {/* <Script src="/js/jquery.js" strategy="afterInteractive" /> */}
        {/* <Script src="/js/popper.min.js" strategy="afterInteractive" /> */}
        {/* <Script src="/js/bootstrap.min.js" strategy="afterInteractive" />  */}
        <Script src="/js/plugins.js" strategy="afterInteractive" />
        <Script src="/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
