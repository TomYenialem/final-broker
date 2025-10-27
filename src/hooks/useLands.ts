import { useMutation } from "@tanstack/react-query";
import authApiClient from "@/lib/authApiClient";
import toast from "react-hot-toast";
import { CommonListingFormData } from "@/types/listings/common";
import { LandFormData } from "@/types/listings/land";

interface LandPayload {
  commonFormData: CommonListingFormData;
  landFormData: LandFormData;
}

export const useAddLand = () => {
  const mutation = useMutation({
    mutationFn: async ({ commonFormData, landFormData }: LandPayload) => {
      const formData = new FormData();

      // Append root-level fields from common data (skip imageFiles array)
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

      // Append files with key 'files' (backend expects this key)
      if (commonFormData.imageFiles && commonFormData.imageFiles.length > 0) {
        commonFormData.imageFiles.forEach((file) => {
          formData.append("files", file);
        });
      }

      // Convert land details to JSON
      formData.append("landDetails", JSON.stringify(landFormData));

      const response = await authApiClient.post("/land-listings", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return response.data;
    },
    onSuccess: () => {
      toast.success("✅ Land listing added successfully!");
    },
    onError: (error: any) => {
      console.error("❌ Error adding land:", error);
      toast.error("Failed to add land listing");
      console.log(error);
    },
  });

  return {
    ...mutation,
    isLoading: mutation.isPending,
  };
};
