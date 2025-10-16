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

      // Append all common fields
      Object.entries(commonFormData).forEach(([key, value]) => {
        formData.append(key, value as string);
      });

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
