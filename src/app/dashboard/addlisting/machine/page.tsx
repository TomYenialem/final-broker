"use client";

import MachineListingForm from "@/components/CatagoryForms/MachineListingForm";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AddMachineListing() {
  return (
    <ProtectedRoute>
      <div>
        <MachineListingForm />
      </div>
    </ProtectedRoute>
  );
}
