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

      // ✅ Append root-level fields from common data (skip imageFiles array)
      formData.append("title", commonFormData.title);
      formData.append("description", commonFormData.description);
      formData.append("price", String(commonFormData.price));
      formData.append("currency", commonFormData.currency);

      if (commonFormData.province) {
        formData.append("province", commonFormData.province);
      }
      if (commonFormData.municipality) {
        formData.append("municipality", commonFormData.municipality);
      }
      if (commonFormData.neighborhood) {
        formData.append("neighborhood", commonFormData.neighborhood);
      }
      if (commonFormData.videoUrl) {
        formData.append("videoUrl", commonFormData.videoUrl);
      }

      // ✅ Append files with key 'files' (backend expects this key)
      if (commonFormData.imageFiles && commonFormData.imageFiles.length > 0) {
        commonFormData.imageFiles.forEach((file) => {
          formData.append("files", file);
        });
      }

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
      console.log(error);
    },
  });
};
