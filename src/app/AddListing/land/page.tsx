"use client";

import LandListingForm from "@/components/CatagoryForms/LandLisitngForm";
import { useListingsStore } from "@/store/listingsStore";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Land() {
  const commonFormData = useListingsStore((state) => state.commonFormData);

  return (
    <ProtectedRoute>
      <LandListingForm commonFormData={commonFormData} />
    </ProtectedRoute>
  );
}
