import { useMutation } from "@tanstack/react-query";
import authApiClient from "@/lib/authApiClient";
import { CommonListingFormData } from "@/types/listings/common";
import { HouseFormData } from "@/types/listings/house";
import toast from "react-hot-toast";

interface HousePayload {
  commonFormData: CommonListingFormData;
  houseFormData: HouseFormData;
}

export const useAddHouse = () => {
  const mutation = useMutation({
    mutationFn: async (data: HousePayload): Promise<any> => {
      const formData = new FormData();

      // ✅ Append shared/common listing fields
      formData.append("title", data.commonFormData.title);
      formData.append("description", data.commonFormData.description);
      formData.append("price", String(data.commonFormData.price));
      formData.append("currency", data.commonFormData.currency);

      if (data.commonFormData.province) {
        formData.append("province", data.commonFormData.province);
      }
      if (data.commonFormData.municipality) {
        formData.append("municipality", data.commonFormData.municipality);
      }
      if (data.commonFormData.neighborhood) {
        formData.append("neighborhood", data.commonFormData.neighborhood);
      }

      // ✅ Append uploaded images (backend expects "files")
      if (
        data.commonFormData.imageFiles &&
        data.commonFormData.imageFiles.length > 0
      ) {
        data.commonFormData.imageFiles.forEach((file) => {
          formData.append("files", file);
        });
      }
      if (
        data.commonFormData.videoFiles &&
        data.commonFormData.videoFiles.length > 0
      ) {
        data.commonFormData.videoFiles.forEach((files) => {
          formData.append("files", files);
        });
      }

      // ✅ Build the houseDetails object
      const houseDetails = {
        houseType: data.houseFormData.houseType,
        livingArea: parseFloat(data.houseFormData.livingArea),
        bedrooms: parseInt(data.houseFormData.bedrooms),
        bathrooms: parseInt(data.houseFormData.bathrooms),
        constructionQuality: data.houseFormData.constructionQuality,

        ...(data.houseFormData.plotSize && {
          plotSize: parseFloat(data.houseFormData.plotSize),
        }),

        // Utilities
        ...(data.houseFormData.waterSource && {
          waterSource: data.houseFormData.waterSource,
        }),
        hasWaterTank: data.houseFormData.hasWaterTank,
        hasGenerator: data.houseFormData.hasGenerator,
        hasInverter: data.houseFormData.hasInverter,

        // Features
        securityFeatures: data.houseFormData.securityFeatures,
        interiorFeatures: data.houseFormData.interiorFeatures,
        exteriorFeatures: data.houseFormData.exteriorFeatures,

        // Custom features (from "Additional Custom Features" input)
        ...(data.houseFormData.features &&
          data.houseFormData.features.length > 0 && {
            customFeatures: data.houseFormData.features,
          }),

        // Additional information (from "Reason for Selling" field)
        ...(data.houseFormData.reasonForSelling && {
          additionalInformation: data.houseFormData.reasonForSelling,
        }),

        // Distances (optional numbers)
        ...(data.houseFormData.distanceToCityCenter && {
          distanceToCityCenter: parseFloat(
            data.houseFormData.distanceToCityCenter
          ),
        }),
        ...(data.houseFormData.distanceToSchools && {
          distanceToSchools: parseFloat(data.houseFormData.distanceToSchools),
        }),
        ...(data.houseFormData.distanceToHospitals && {
          distanceToHospitals: parseFloat(
            data.houseFormData.distanceToHospitals
          ),
        }),
        ...(data.houseFormData.distanceToSupermarkets && {
          distanceToSupermarkets: parseFloat(
            data.houseFormData.distanceToSupermarkets
          ),
        }),
      };

      // ✅ Append JSON-encoded houseDetails
      formData.append("houseDetails", JSON.stringify(houseDetails));

      // ✅ Send to backend
      const res = await authApiClient.post("/house-listings", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    },

    // ✅ Handle success
    onSuccess: (data) => {
      console.log("House added successfully!", data);
      // toast.success("House added successfully!");
      // Optional: queryClient.invalidateQueries({ queryKey: ["houses"] });
    },

    // ✅ Handle errors
    onError: (error: any) => {
      console.error("Error adding house:", error);
      console.log(error);
    },
  });

  return {
    ...mutation,
    isLoading: mutation.isPending,
  };
};
