import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// 
import Script from "next/script";
// import '@fortawesome/fontawesome-free/css/all.min.css'; // Import FontAwesome CSS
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
          <main>{children}</main> {/* Use lowercase main and wrap children */}
          {/* <Footer /> */}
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
