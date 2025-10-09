"use client";

import CarListingForm from "@/components/CatagoryForms/CarListingFom";
import { useListingsStore } from "@/store/listingsStore";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Car() {
  const commonFormData = useListingsStore((state) => state.commonFormData);

  return (
    <ProtectedRoute>
      <CarListingForm commonFormData={commonFormData} />
    </ProtectedRoute>
  );
}
