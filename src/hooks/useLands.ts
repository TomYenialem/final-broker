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
    mutationFn: async (data: LandPayload): Promise<any> => {
      const formData = new FormData();

      // Append shared/common listing fields
      formData.append("title", data.commonFormData.title || "");
      formData.append("description", data.commonFormData.description || "");
      formData.append("price", String(data.commonFormData.price || 0));
      formData.append("currency", data.commonFormData.currency || "ETB");

      if (data.commonFormData.province)
        formData.append("province", data.commonFormData.province);
      if (data.commonFormData.municipality)
        formData.append("municipality", data.commonFormData.municipality);
      if (data.commonFormData.neighborhood)
        formData.append("neighborhood", data.commonFormData.neighborhood);

      // Append images
      if (data.commonFormData.imageFiles?.length) {
        data.commonFormData.imageFiles.forEach((file) =>
          formData.append("files", file)
        );
      }

      // Append videos
      if (data.commonFormData.videoFiles?.length) {
        data.commonFormData.videoFiles.forEach((file) =>
          formData.append("files", file)
        );
      }

      // Build landDetails object according to Prisma schema
      const landDetails = {
        landPurpose: data.landFormData.landPurpose || "",
        totalArea: parseFloat(data.landFormData.totalArea || "0"),
        areaUnit: data.landFormData.areaUnit || "SQUARE_METERS",
        soilType: data.landFormData.soilType || null,
        topography: data.landFormData.topography || null,
        previousUse: data.landFormData.previousUse || null,
        documentType: data.landFormData.documentType || null,
        distanceFromMainRoad: parseFloat(
          data.landFormData.distanceFromMainRoad || "0"
        ),

        hasIrrigationSystem: !!data.landFormData.hasIrrigationSystem,
        isDemarcated: !!data.landFormData.isDemarcated,
        soilTested: !!data.landFormData.soilTested,
        climateInfo: data.landFormData.climateInfo || null,
        waterSource: data.landFormData.waterSource || null,
        agriculturalSupport: data.landFormData.agriculturalSupport || null,

        // Residential/Commercial optional fields
        zoningType: data.landFormData.zoningType || null,
        electricityAccess: data.landFormData.electricityAccess || null,
        waterAccess: data.landFormData.waterAccess || null,
        sanitationAccess: data.landFormData.sanitationAccess || null,
        securityInfo: data.landFormData.securityInfo || null,

      
        additionalInformation: data.landFormData.additionalInformation || "",
        customFeatures: data.landFormData.customFeatures || null,
      };

      formData.append("landDetails", JSON.stringify(landDetails));

      // Send to backend
      const res = await authApiClient.post("/land-listings", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    },

    // Success handler
    onSuccess: (data) => {
      console.log("✅ Land added successfully:", data);
     
    },

    // Error handler
    onError: (error: any) => {
      console.error("❌ Error adding land:", error);
      const backendMessage =
        error?.response?.data?.message ||
        "Failed to add land. Please try again.";
   
    },
  });

  return {
    ...mutation,
    isLoading: mutation.isPending,
  };
};
