"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

export default function ConditionalHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Define routes where header & footer should be hidden
  const hideLayout =
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/addLisitng");

  if (hideLayout) {
    // Return only the page content, no header/footer
    return <>{children}</>;
  }

  // Default: show both Header & Footer
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}





