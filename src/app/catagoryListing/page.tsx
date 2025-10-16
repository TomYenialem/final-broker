"use client";

import { useSearchParams } from "next/navigation";
import CatagoryDetail from "@/components/pages/CatagoryDetail/CatagoryDetail";

export default function CatagoryListingPage() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "All";

  return (
   
      <CatagoryDetail selectedCategory={category} />
    
  );
}
