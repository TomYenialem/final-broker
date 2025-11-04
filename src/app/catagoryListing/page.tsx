"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CatagoryDetail from "@/components/pages/CatagoryDetail/CatagoryDetail";

// 👇 Move the hook into a separate client subcomponent
function CatagoryListingContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "All";

  return <CatagoryDetail selectedCategory={category} />;
}

// 👇 Wrap it in Suspense to satisfy Next.js build requirements
export default function CatagoryListingPage() {
  return (
    <Suspense
      fallback={<div className="text-center py-5">Loading category...</div>}
    >
      <CatagoryListingContent />
    </Suspense>
  );
}
