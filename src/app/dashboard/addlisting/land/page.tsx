"use client";


import { useListingsStore } from "@/store/listingsStore";
import ProtectedRoute from "@/components/ProtectedRoute";
import LandListingForm from "@/components/CatagoryForms/LandListingForm";

export default function Land() {
  const commonFormData = useListingsStore((state) => state.commonFormData);

  return (
    <ProtectedRoute>
      <LandListingForm/>
    </ProtectedRoute>
  );
}
