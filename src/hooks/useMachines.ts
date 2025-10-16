import { useMutation } from "@tanstack/react-query";
import authApiClient from "@/lib/authApiClient";
import toast from "react-hot-toast";
import { CommonListingFormData } from "@/types/listings/common";
import { MachineFormData } from "@/types/listings/machine";

interface MachinePayload {
  commonFormData: CommonListingFormData;
  machineFormData: MachineFormData;
}

/**
 * useAddMachine - React hook to add a new machine listing.
 * Uses multipart/form-data to support file uploads and nested data.
 */
export const useAddMachine = () => {
  return useMutation({
    mutationFn: async ({ commonFormData, machineFormData }: MachinePayload) => {
      const formData = new FormData();

      // ✅ Append common listing data
      Object.entries(commonFormData).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          // Handle arrays (like images or tags)
          value.forEach((item) => formData.append(key, item as any));
        } else if (value !== undefined && value !== null) {
          formData.append(key, value as any);
        }
      });

      // ✅ Append machine details as JSON string
      formData.append("machineDetails", JSON.stringify(machineFormData));

      // ✅ Make POST request to backend
      const response = await authApiClient.post("/machine-listings", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return response.data;
    },

    // ✅ Success handler
    onSuccess: () => {
      toast.success("✅ Machine listing added successfully!");
    },

    // ❌ Error handler
    onError: (error: any) => {
      console.error("❌ Error adding machine:", error);
      toast.error("Failed to add machine listing");
      console.log(error)
    },
  });
};
