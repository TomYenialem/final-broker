"use client";

import HouseListingForm from "@/components/CatagoryForms/HouseListingForm";
import { useListingsStore } from "@/store/listingsStore";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function House() {
  const commonFormData = useListingsStore((state) => state.commonFormData);

  return (
    <ProtectedRoute>
      <HouseListingForm commonFormData={commonFormData} />
    </ProtectedRoute>
  );
}
