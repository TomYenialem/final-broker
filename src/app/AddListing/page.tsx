"use client";

import AddListingForm from "@/components/AddListingForm";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AddListing() {
  return (
    <ProtectedRoute>
      <div>
        <AddListingForm />
      </div>
    </ProtectedRoute>
  );
}
