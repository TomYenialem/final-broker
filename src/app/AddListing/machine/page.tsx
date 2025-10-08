"use client";

import MachineListingForm from "@/components/CatagoryForms/MachineListingForm";
import { useListingsStore } from "@/store/listingsStore";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Machine() {
  const commonFormData = useListingsStore((state) => state.commonFormData);

  return (
    <ProtectedRoute>
      <MachineListingForm commonFormData={commonFormData} />
    </ProtectedRoute>
  );
}
